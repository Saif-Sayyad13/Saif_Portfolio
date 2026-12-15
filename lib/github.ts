import { pinned } from '@/data/pinned';

export const GITHUB_USERNAME = 'Saif-Sayyad13';

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  updated_at: string;
  archived: boolean;
  fork: boolean;
  disabled: boolean;
  topics: string[];
  last_commit: {
    sha: string;
    message: string;
    date: string;
    author: string;
  } | null;
}

export interface ContributionDay {
  date: string;
  count: number;
  color: string;
}

export interface GitHubActivityItem {
  type: string;
  created_at: string;
  repo: { name: string; url: string };
  payload: Record<string, unknown>;
}

export interface GitHubData {
  repos: GitHubRepo[];
  contributions: ContributionDay[];
  activity: GitHubActivityItem[];
  synced: string | null;
  source: 'api' | 'fallback';
  error?: string;
}

interface RawRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  updated_at: string;
  archived: boolean;
  fork: boolean;
  disabled: boolean;
  topics: string[];
}

interface RawCommit {
  commit: {
    message: string;
    author: { name: string | null; date: string };
  };
  sha: string;
}

interface RawContributionDay {
  date: string;
  count: number;
  color: string;
}

interface RawContributionWeek {
  contributionDays: RawContributionDay[];
}

interface RawContributionCalendar {
  weeks: RawContributionWeek[];
}

interface RawContributionsCollection {
  contributionCalendar: RawContributionCalendar;
}

interface RawUserData {
  data?: {
    user?: {
      contributionsCollection?: RawContributionsCollection;
    };
  };
}

const GITHUB_API = 'https://api.github.com';
const GRAPHQL_API = 'https://api.github.com/graphql';

function authHeaders(): HeadersInit {
  const h: HeadersInit = { Accept: 'application/vnd.github+json' };
  const token = process.env.GITHUB_TOKEN;
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

async function fetchJson(input: string, init: RequestInit = {}): Promise<unknown> {
  const res = await fetch(input, {
    ...init,
    headers: { ...authHeaders(), ...init.headers },
    cache: 'force-cache',
    next: { revalidate: 1800 },
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  return res.json();
}

function toRepo(raw: RawRepo): GitHubRepo {
  return {
    id: raw.id,
    name: raw.name,
    full_name: raw.full_name,
    description: raw.description,
    html_url: raw.html_url,
    language: raw.language,
    stargazers_count: raw.stargazers_count,
    forks_count: raw.forks_count,
    pushed_at: raw.pushed_at,
    updated_at: raw.updated_at,
    archived: raw.archived,
    fork: raw.fork,
    disabled: raw.disabled,
    topics: raw.topics,
    last_commit: null,
  };
}

export async function fetchRepos(): Promise<GitHubRepo[]> {
  const data = (await fetchJson(
    `${GITHUB_API}/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100&type=owner`
  )) as RawRepo[];

  const repos = data.filter((r) => !r.fork && !r.archived && !r.disabled).map(toRepo);

  const skip = new Set(pinned.skip);
  const order = pinned.order;

  const filtered = repos.filter((r) => !skip.has(r.name));
  const pinnedRepos = order
    .map((name) => filtered.find((r) => r.name === name))
    .filter((r): r is GitHubRepo => r !== undefined);
  const rest = filtered.filter((r) => !order.includes(r.name));

  return [...pinnedRepos, ...rest];
}

export async function fetchLastCommit(owner: string, repo: string): Promise<RawCommit | null> {
  try {
    const data = (await fetchJson(
      `${GITHUB_API}/repos/${owner}/${repo}/commits?per_page=1`
    )) as RawCommit[];
    return data[0] ?? null;
  } catch {
    return null;
  }
}

export async function fetchContributions(): Promise<ContributionDay[]> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return [];

  try {
    const query = `{
      user(login: "${GITHUB_USERNAME}") {
        contributionsCollection {
          contributionCalendar {
            weeks {
              contributionDays {
                date
                count
                color
              }
            }
          }
        }
      }
    }`;

    const res = await fetch(GRAPHQL_API, {
      method: 'POST',
      headers: { ...authHeaders(), 'Content-Type': 'application/json' },
      cache: 'force-cache',
      next: { revalidate: 1800 },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as RawUserData;
    const days: ContributionDay[] = [];
    const weeks =
      json.data?.user?.contributionsCollection?.contributionCalendar?.weeks || [];
    for (const week of weeks) {
      for (const day of week.contributionDays) {
        days.push({ date: day.date, count: day.count, color: day.color });
      }
    }
    return days;
  } catch {
    return [];
  }
}

export async function fetchEvents(): Promise<GitHubActivityItem[]> {
  try {
    const data = (await fetchJson(
      `${GITHUB_API}/users/${GITHUB_USERNAME}/events/public?per_page=50`
    )) as GitHubActivityItem[];
    return data;
  } catch {
    return [];
  }
}

export async function getGitHubData(): Promise<GitHubData> {
  const synced = new Date().toISOString();

  try {
    const repos = await fetchRepos();

    // Fetch latest commit for the most-recently-pushed repos only (rate-limit friendly).
    const reposWithCommits = await Promise.all(
      repos.slice(0, 8).map(async (repo) => {
        const commit = await fetchLastCommit(GITHUB_USERNAME, repo.name);
        return {
          ...repo,
          last_commit: commit
            ? {
                sha: commit.sha,
                message: commit.commit.message.split('\n')[0],
                date: commit.commit.author.date,
                author: commit.commit.author.name ?? '',
              }
            : null,
        };
      })
    );
    const allRepos = [...reposWithCommits, ...repos.slice(8)];

    const [contributions, activity] = await Promise.all([
      fetchContributions(),
      fetchEvents(),
    ]);

    return {
      repos: allRepos,
      contributions,
      activity,
      synced,
      source: 'api',
    };
  } catch (error) {
    return {
      repos: [],
      contributions: [],
      activity: [],
      synced,
      source: 'fallback',
      error: error instanceof Error ? error.message : String(error),
    };
  }
}
