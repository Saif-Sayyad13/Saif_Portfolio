'use client';

import { useEffect, useRef } from 'react';
import { X, ExternalLink, Link } from 'lucide-react';
import { type Project } from '@/data/profile';

interface ProjectDrawerProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);

  // Focus trap: move focus into drawer on open, restore on close.
  useEffect(() => {
    const prev = document.activeElement;
    const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(
      '[autofocus], button, [href], input, [tabindex]:not([tabindex="-1"])'
    );
    firstFocusable?.focus?.();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      (prev as HTMLElement)?.focus?.();
    };
  }, [onClose]);

  const chips = project.tech.map((t) => (
    <span key={t} className="rounded border border-white/20 px-2.5 py-1 text-[9px] font-mono font-bold text-zinc-100">
      {t}
    </span>
  ));

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-[#050507]/95 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={drawerRef}
        className="fixed right-0 top-0 bottom-0 z-50 w-full md:w-[480px] bg-[#111114] border border-white/15 shadow-2xl flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} case study`}
      >
        {/* Sticky header: stays above the scrollable content so the title/subtitle
            can never be hidden underneath the close bar. */}
        <div className="sticky top-0 z-20 p-6 flex items-center justify-between border-b border-white/15 bg-[#111114]/95 backdrop-blur-md">
          <h2 className="text-xl font-display font-700 text-zinc-100">{project.name}</h2>
          <button
            onClick={onClose}
            className="rounded p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-white/10 transition"
            aria-label="Close case study"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 pt-16 pb-10">
          <div className="space-y-5">
            <div>
              <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
                {project.status}
              </p>
              <p className="text-lg font-display font-700 text-zinc-100 leading-tight">
                {project.tagline}
              </p>
              <p className="mt-4 text-zinc-300 text-lg leading-relaxed">
                {project.detail}
              </p>
            </div>

            <div className="border-t border-white/15 pt-5">
              <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-3">
                architecture
              </h3>
              <ArchitectureDiagram project={project} />
            </div>

            <div className="border-t border-white/15 pt-5">
              <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-3">
                tech stack
              </h3>
              <div className="flex flex-wrap gap-2">{chips}</div>
            </div>

            {project.metrics && project.metrics.length > 0 && (
              <div className="border-t border-white/15 pt-5">
                <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-3">
                  key metrics
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="surface p-3 border border-white/10">
                      <p className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
                        {m.label}
                      </p>
                      <p className="mt-0.5 text-lg font-display font-800 text-zinc-100">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-white/15 pt-5">
              <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-3">
                my role
              </h3>
              <p className="text-zinc-300 text-lg leading-relaxed">
                End-to-end ownership: designed the architecture, implemented the backend and
                deployment pipeline, and ran evaluation/monitoring in production.
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/15 p-5 flex flex-col gap-3">
          <div className="flex gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener"
                className="flex-1 rounded border border-white/20 bg-white/6 px-5 py-2.5 text-base font-mono font-bold text-[#09090B] text-center hover:bg-white/10 transition"
              >
                <ExternalLink size={16} className="mr-2 -mt-0.5" /> Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener"
                className="flex-1 rounded border border-white/20 bg-white/6 px-5 py-2.5 text-base font-mono font-bold text-[#09090B] text-center hover:bg-white/10 transition"
              >
                <Link size={16} className="mr-2 -mt-0.5" /> Repo
              </a>
            )}
          </div>
          {!project.liveUrl && !project.repoUrl && (
            <p className="text-[10px] font-mono text-zinc-400 text-center">
              No public links available for this project.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

function ArchitectureDiagram({ project }: { project: Project }) {
  // Simple SVG architecture diagram per project. Only Despion AI gets the RAG diagram;
  // others get a generic stack flow. All text/strokes are high-contrast on dark.
  const isRag = project.id === 'despion-ai';
  return (
    <svg
      width="100%"
      height={isRag ? 320 : 200}
      viewBox="0 0 360 200"
      className="text-zinc-300"
    >
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#F4F4F5" />
        </marker>
      </defs>
      {isRag ? (
        <>
          <rect x="20" y="40" width="90" height="40" rx="6" fill="none" stroke="#F4F4F5" strokeOpacity={0.5} />
          <text x="65" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F4F4F5" fontWeight="600">Upload</text>
          <rect x="135" y="40" width="90" height="40" rx="6" fill="none" stroke="#F4F4F5" strokeOpacity={0.5} />
          <text x="180" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F4F4F5" fontWeight="600">Chunk</text>
          <rect x="250" y="40" width="90" height="40" rx="6" fill="none" stroke="#F4F4F5" strokeOpacity={0.5} />
          <text x="295" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F4F4F5" fontWeight="600">Embed</text>
          <line x1="110" y1="60" x2="135" y2="60" stroke="#F4F4F5" strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#arrow)" />
          <line x1="225" y1="60" x2="250" y2="60" stroke="#F4F4F5" strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#arrow)" />
          <rect x="20" y="110" width="90" height="40" rx="6" fill="none" stroke="#F4F4F5" strokeOpacity={0.5} />
          <text x="65" y="135" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F4F4F5" fontWeight="600">pgvector</text>
          <rect x="135" y="110" width="90" height="40" rx="6" fill="none" stroke="#F4F4F5" strokeOpacity={0.5} />
          <text x="180" y="135" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F4F4F5" fontWeight="600">Gemini</text>
          <line x1="110" y1="130" x2="135" y2="130" stroke="#F4F4F5" strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#arrow)" />
          <line x1="225" y1="130" x2="250" y2="130" stroke="#F4F4F5" strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#arrow)" />
          <rect x="20" y="150" width="90" height="40" rx="6" fill="none" stroke="#F4F4F5" strokeOpacity={0.5} />
          <text x="65" y="175" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F4F4F5" fontWeight="600">Answer</text>
          <line x1="110" y1="170" x2="135" y2="170" stroke="#F4F4F5" strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#arrow)" />
          {/* cross links to show role filtering */}
          <line x1="65" y1="80" x2="65" y2="110" stroke="#F4F4F5" strokeOpacity={0.4} strokeDasharray="4,3" />
          <line x1="180" y1="80" x2="180" y2="110" stroke="#F4F4F5" strokeOpacity={0.4} strokeDasharray="4,3" />
          <line x1="295" y1="80" x2="295" y2="110" stroke="#F4F4F5" strokeOpacity={0.4} strokeDasharray="4,3" />
          <text x="65" y="100" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#A1A1AA" fontWeight="600">role-filtered</text>
        </>
      ) : (
        <>
          <rect x="20" y="40" width="90" height="40" rx="6" fill="none" stroke="#F4F4F5" strokeOpacity={0.5} />
          <text x="65" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F4F4F5" fontWeight="600">Frontend</text>
          <rect x="135" y="40" width="90" height="40" rx="6" fill="none" stroke="#F4F4F5" strokeOpacity={0.5} />
          <text x="180" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F4F4F5" fontWeight="600">FastAPI</text>
          <rect x="250" y="40" width="90" height="40" rx="6" fill="none" stroke="#F4F4F5" strokeOpacity={0.5} />
          <text x="295" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F4F4F5" fontWeight="600">Database</text>
          <line x1="110" y1="60" x2="135" y2="60" stroke="#F4F4F5" strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#arrow)" />
          <line x1="225" y1="60" x2="250" y2="60" stroke="#F4F4F5" strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#arrow)" />
          <rect x="135" y="110" width="90" height="40" rx="6" fill="none" stroke="#F4F4F5" strokeOpacity={0.5} />
          <text x="180" y="135" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F4F4F5" fontWeight="600">Deploy</text>
          <line x1="180" y1="80" x2="180" y2="110" stroke="#F4F4F5" strokeOpacity={0.6} strokeWidth={1.5} markerEnd="url(#arrow)" />
        </>
      )}
    </svg>
  );
}
