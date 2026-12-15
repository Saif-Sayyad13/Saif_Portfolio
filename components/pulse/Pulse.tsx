'use client';

import { useEffect, useState } from 'react';
import { type GitHubData } from '@/lib/github';
import { RepoSkeleton, HeatmapSkeleton } from './skeleton';
import RepoCard from './RepoCard';
import Heatmap from './Heatmap';

interface PulseProps {
  accent: string;
}

function formatRelative(dateString: string | null): string {
  if (!dateString) return 'never';
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return 'just now';
  const hours = Math.floor(minutes / 60);
  if (hours < 1) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function Pulse({ accent }: PulseProps) {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/github')
      .then(async (res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (cancelled) return;
        setData(json as GitHubData);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const repos = data?.repos ?? [];
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const synced = data?.synced ? formatRelative(data.synced) : 'never';

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-800 text-92 tracking-tight">Live Engineering Pulse</h2>
          <p className="mt-1 text-[11px] font-mono text-64">
            GitHub data · synced {synced} ago · {data?.source === 'fallback' ? 'fallback mode' : 'live'}
          </p>
        </div>
        {data?.error && (
          <span className="rounded border border-white/10 bg-white/4 px-3 py-1 text-[10px] font-mono text-40">
            {data.error}
          </span>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Stats + repos */}
        <div className="flex-1 lg:w-3/5 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded border border-white/10 bg-white/4 p-4">
              <p className="text-[10px] font-mono text-40 uppercase tracking-wider">repos</p>
              <p className="mt-1 text-lg font-display font-800 text-92">{repos.length}</p>
            </div>
            <div className="rounded border border-white/10 bg-white/4 p-4">
              <p className="text-[10px] font-mono text-40 uppercase tracking-wider">stars</p>
              <p className="mt-1 text-lg font-display font-800 text-92">{totalStars}</p>
            </div>
            <div className="rounded border border-white/10 bg-white/4 p-4">
              <p className="text-[10px] font-mono text-40 uppercase tracking-wider">top lang</p>
              <p className="mt-1 text-sm font-mono text-92 truncate">
                {repos.find((r) => r.language)?.language ?? '—'}
              </p>
            </div>
          </div>

          <div className="rounded border border-white/10 bg-white/4 p-6 shadow">
            <h3 className="text-xs font-mono text-40 uppercase tracking-wider mb-4">recent activity</h3>
            {loading ? (
              <div className="space-y-3">
                <RepoSkeleton />
                <RepoSkeleton />
                <RepoSkeleton />
              </div>
            ) : repos.length === 0 ? (
              <p className="text-[11px] font-mono text-64">No public repos found.</p>
            ) : (
              <div className="space-y-3">
                {repos.slice(0, 8).map((repo) => (
                  <RepoCard key={repo.id} repo={repo} accent={accent} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Heatmap */}
        <div className="lg:w-2/5">
          {loading ? (
            <>
              <RepoSkeleton />
              <HeatmapSkeleton />
            </>
          ) : (
            <Heatmap contributions={data?.contributions ?? []} accent={accent} />
          )}
        </div>
      </div>
    </section>
  );
}

