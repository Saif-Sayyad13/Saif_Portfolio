'use client';

export function RepoSkeleton() {
  return (
    <div className="rounded border border-white/10 bg-white/4 p-5 shadow animate-pulse">
      <div className="h-3 w-3/4 bg-white/8 rounded mb-3" />
      <div className="h-5 w-full bg-white/8 rounded mb-2" />
      <div className="flex gap-2">
        <div className="h-6 w-20 bg-white/8 rounded" />
        <div className="h-6 w-16 bg-white/8 rounded" />
        <div className="h-6 w-14 bg-white/8 rounded" />
      </div>
    </div>
  );
}

export function HeatmapSkeleton() {
  return (
    <div className="rounded border border-white/10 bg-white/4 p-6 shadow animate-pulse">
      <div className="h-4 w-2/3 bg-white/8 rounded mb-4" />
      <div className="flex gap-1">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="flex-1 h-1 bg-white/8 rounded-full" />
        ))}
      </div>
      <div className="mt-3 flex gap-1">
        {[...Array(52)].map((_, i) => (
          <div key={i} className="flex-1 aspect-[1/1] bg-white/8 rounded-sm" />
        ))}
      </div>
    </div>
  );
}

export function StatsSkeleton() {
  return (
    <div className="flex gap-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex-1 rounded border border-white/10 bg-white/4 p-4 animate-pulse">
          <div className="h-3 w-1/2 bg-white/8 rounded mb-2" />
          <div className="h-8 w-1/3 bg-white/8 rounded" />
        </div>
      ))}
    </div>
  );
}
