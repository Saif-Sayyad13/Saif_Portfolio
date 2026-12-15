'use client';

import { type GitHubRepo } from '@/lib/github';

function relativeTime(dateString: string | undefined): string {
  if (!dateString) return '—';
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days < 1) return 'today';
  if (days === 1) return '1 day ago';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return `${months} months ago`;
}

interface RepoCardProps {
  repo: GitHubRepo;
  accent: string;
}

export default function RepoCard({ repo, accent }: RepoCardProps) {
  const commit = repo.last_commit;
  const stars = repo.stargazers_count;
  const lang = repo.language;

  return (
    <article className="rounded border border-white/10 bg-white/5 p-5 shadow transition group hover:bg-white/8">
      <div className="flex items-start justify-between mb-3">
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener"
          className="text-sm font-mono font-700 text-92 hover:text-92 transition"
          style={{ color: accent }}
        >
          {repo.name}
        </a>
        {stars > 0 && (
          <span className="text-[10px] font-mono text-40 flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            {stars}
          </span>
        )}
      </div>
      {repo.description && (
        <p className="text-64 text-sm leading-relaxed mb-3 line-clamp-2">{repo.description}</p>
      )}
      <div className="flex items-center gap-3 text-[10px] font-mono text-40">
        {lang && (
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#586968' }} aria-hidden="true" />
            {lang}
          </span>
        )}
        {commit && (
          <span className="flex items-center gap-1">
            <span className="text-[9px] uppercase tracking-wider">{commit.message}</span>
            <span className="ml-1">· {relativeTime(commit.date)}</span>
          </span>
        )}
        {!commit && <span>no recent commits</span>}
      </div>
    </article>
  );
}
