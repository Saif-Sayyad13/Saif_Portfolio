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

  return (
    <article
      ref={cardRef}
      className={cn(
        'relative rounded border border-white/10 bg-white/4 p-5 shadow transition group cursor-pointer select-none',
        open ? 'ring-2 ring-white/30' : ''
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
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      {spotlight && (
        <div
          className="absolute pointer-events-none rounded-full -translate-x-1/2 -translate-y-1/2 opacity-0 animate-[fadeIn_0.2s_ease-out_forwards]"
          style={{
            left: spotlight.x,
            top: spotlight.y,
            width: '120px',
            height: '120px',
            background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10">
        <span className="text-[10px] font-mono text-40 uppercase tracking-wider block mb-2">
          {project.status}
        </span>
        <h3 className="text-lg font-display font-700 text-92 leading-tight">{project.name}</h3>
        <p className="mt-2 text-[11px] font-mono text-64 leading-relaxed line-clamp-2">
          {project.tagline}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded border border-white/10 px-2 py-0.5 text-[9px] font-mono text-40"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div
        className="absolute bottom-0 left-0 w-full h-[40px] bg-gradient-to-t from-base/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end px-5 pb-2"
      >
        <span className="text-[9px] font-mono text-92">view case study →</span>
      </div>
    </article>
  );
}
