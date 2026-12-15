'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { type Project } from '@/data/profile';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  accent: string;
  open: boolean;
}

// Status pill variants: crisp, high-contrast badges for card status.
const STATUS_VARIANTS: Record<string, { label: string; bg: string; text: string; border: string }> = {
  Live: { label: 'LIVE', bg: '#3DDC97/12', text: '#3DDC97', border: '#3DDC97/40' },
  Published: { label: 'IEEE PUBLISHED', bg: '#7C8CFF/12', text: '#7C8CFF', border: '#7C8CFF/40' },
  'v1 Live': { label: 'v1 LIVE', bg: '#3DDC97/12', text: '#3DDC97', border: '#3DDC97/40' },
  Interactive: { label: 'INTERACTIVE', bg: '#22D3EE/12', text: '#22D3EE', border: '#22D3EE/40' },
};

export default function ProjectCard({ project, accent, open }: ProjectCardProps) {
  const [spotlight, setSpotlight] = useState<{ x: number; y: number } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      setSpotlight({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
    const onLeave = () => setSpotlight(null);
    cardRef.current?.addEventListener('mousemove', onMove);
    cardRef.current?.addEventListener('mouseleave', onLeave);
    return () => {
      cardRef.current?.removeEventListener('mousemove', onMove);
      cardRef.current?.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const openDrawer = () => {
    router.push(`?project=${project.id}`);
  };

  const status = STATUS_VARIANTS[project.status] ?? STATUS_VARIANTS.Live;

  return (
    <article
      ref={cardRef}
      className={cn(
        'relative rounded-xl border border-white/10 p-6 shadow surface transition group cursor-pointer select-none',
        open ? 'ring-2 ring-white/30 bg-[#0D0D11]/80' : 'hover:border-white/20 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.20)]',
      )}
      onClick={openDrawer}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDrawer();
        }
      }}
    >
      {/* Cursor-follow radial spotlight hover effect. */}
      <div className="absolute inset-0 pointer-events-none rounded-xl border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      {spotlight && (
        <div
          className="absolute pointer-events-none rounded-full -translate-x-1/2 -translate-y-1/2 opacity-0 animate-[fadeIn_0.2s_ease-out_forwards]"
          style={{
            left: spotlight.x,
            top: spotlight.y,
            width: '140px',
            height: '140px',
            background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className="rounded border px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider"
            style={{
              borderColor: status.border,
              backgroundColor: status.bg,
              color: status.text,
            }}
          >
            {status.label}
          </span>
          {open && (
            <span className="rounded border border-white/10 bg-[#0A0A0B] px-2.5 py-0.5 text-[9px] font-mono font-bold text-zinc-200">
              OPEN
            </span>
          )}
        </div>
        <h3 className="text-lg font-display font-700 text-92 leading-tight">{project.name}</h3>
        <p className="mt-2 text-[11px] font-mono text-64 leading-relaxed line-clamp-2">
          {project.tagline}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t) => (
            <span
              key={t}
              className="rounded border border-white/10 px-2.5 py-0.5 text-[9px] font-mono text-40 group-hover:border-white/20 group-hover:text-zinc-200 transition"
            >
              {t}
            </span>
          ))}
        </div>
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-5 grid grid-cols-2 gap-2">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="surface p-2.5 border border-white/10"
              >
                <p className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
                  {m.label}
                </p>
                <p className="mt-0.5 text-sm font-display font-800 text-92">{m.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <div
        className="absolute bottom-0 left-0 w-full h-[44px] bg-gradient-to-t from-base/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end px-6 pb-3"
      >
        <span className="text-[10px] font-mono font-bold text-92 uppercase tracking-wider">
          view case study →
        </span>
      </div>
    </article>
  );
}
