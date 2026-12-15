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
    <span key={t} className="rounded border border-white/10 px-2.5 py-1 text-[9px] font-mono text-40">
      {t}
    </span>
  ));

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-base/90 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={drawerRef}
        className="fixed right-0 top-0 bottom-0 z-50 w-full md:w-[480px] bg-obsidian border border-white/10 shadow-2xl flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} case study`}
      >
        {/* Sticky header: stays above the scrollable content so the title/subtitle
            can never be hidden underneath the close bar. */}
        <div className="sticky top-0 z-20 p-6 flex items-center justify-between border-b border-white/10 bg-base/90 backdrop-blur-md">
          <h2 className="text-xl font-display font-700 text-92">{project.name}</h2>
          <button onClick={onClose} className="rounded p-1.5 text-64 hover:text-92 hover:bg-white/10 transition" aria-label="Close case study">
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 pt-16 pb-10">
          <div className="space-y-5">
            <div>
              <p className="text-[10px] font-mono text-40 uppercase tracking-wider mb-2">{project.status}</p>
              <p className="text-lg font-display font-700 text-92 leading-tight">{project.tagline}</p>
              <p className="mt-4 text-64 text-lg leading-relaxed">{project.detail}</p>
            </div>

            <div className="border-t border-white/10 pt-5">
              <h3 className="text-xs font-mono text-40 uppercase tracking-wider mb-3">architecture</h3>
              <ArchitectureDiagram project={project} />
            </div>

            <div className="border-t border-white/10 pt-5">
              <h3 className="text-xs font-mono text-40 uppercase tracking-wider mb-3">tech stack</h3>
              <div className="flex flex-wrap gap-2">{chips}</div>
            </div>

            {project.metrics && project.metrics.length > 0 && (
              <div className="border-t border-white/10 pt-5">
                <h3 className="text-xs font-mono text-40 uppercase tracking-wider mb-3">key metrics</h3>
                <div className="grid grid-cols-2 gap-3">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="surface p-3">
                      <p className="text-[9px] font-mono text-40 uppercase tracking-wider">{m.label}</p>
                      <p className="mt-0.5 text-lg font-display font-800 text-92">{m.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-white/10 pt-5">
              <h3 className="text-xs font-mono text-40 uppercase tracking-wider mb-3">my role</h3>
              <p className="text-64 text-lg leading-relaxed">
                End-to-end ownership: designed the architecture, implemented the backend and
                deployment pipeline, and ran evaluation/monitoring in production.
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 p-5 flex flex-col gap-3">
          <div className="flex gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener"
                className="flex-1 rounded border border-white/10 bg-white/6 px-5 py-2.5 text-base font-mono text-92 text-center hover:bg-white/10 transition"
              >
                <ExternalLink size={16} className="mr-2 -mt-0.5" /> Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener"
                className="flex-1 rounded border border-white/10 bg-white/6 px-5 py-2.5 text-base font-mono text-92 text-center hover:bg-white/10 transition"
              >
                <Link size={16} className="mr-2 -mt-0.5" /> Repo
              </a>
            )}
          </div>
          {!project.liveUrl && !project.repoUrl && (
            <p className="text-[10px] font-mono text-40 text-center">No public links available for this project.</p>
          )}
        </div>
      </div>
    </>
  );
}

function ArchitectureDiagram({ project }: { project: Project }) {
  // Simple SVG architecture diagram per project. Only Despion AI gets the RAG diagram;
  // others get a generic stack flow.
  const isRag = project.id === 'despion-ai';
  return (
    <svg
      width="100%"
      height={isRag ? 320 : 200}
      viewBox="0 0 360 200"
      className="text-64"
    >
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
        </marker>
      </defs>
      {isRag ? (
        <>
          <rect x="20" y="40" width="90" height="40" rx="6" fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <text x="65" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fillOpacity={0.7}>Upload</text>
          <rect x="135" y="40" width="90" height="40" rx="6" fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <text x="180" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fillOpacity={0.7}>Chunk</text>
          <rect x="250" y="40" width="90" height="40" rx="6" fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <text x="295" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fillOpacity={0.7}>Embed</text>
          <line x1="110" y1="60" x2="135" y2="60" stroke="currentColor" strokeOpacity={0.3} markerEnd="url(#arrow)" />
          <line x1="225" y1="60" x2="250" y2="60" stroke="currentColor" strokeOpacity={0.3} markerEnd="url(#arrow)" />
          <rect x="20" y="110" width="90" height="40" rx="6" fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <text x="65" y="135" textAnchor="middle" fontSize="10" fontFamily="monospace" fillOpacity={0.7}>pgvector</text>
          <rect x="135" y="110" width="90" height="40" rx="6" fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <text x="180" y="135" textAnchor="middle" fontSize="10" fontFamily="monospace" fillOpacity={0.7}>Gemini</text>
          <line x1="110" y1="130" x2="135" y2="130" stroke="currentColor" strokeOpacity={0.3} markerEnd="url(#arrow)" />
          <line x1="225" y1="130" x2="250" y2="130" stroke="currentColor" strokeOpacity={0.3} markerEnd="url(#arrow)" />
          <rect x="20" y="150" width="90" height="40" rx="6" fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <text x="65" y="175" textAnchor="middle" fontSize="10" fontFamily="monospace" fillOpacity={0.7}>Answer</text>
          <line x1="110" y1="170" x2="135" y2="170" stroke="currentColor" strokeOpacity={0.3} markerEnd="url(#arrow)" />
          {/* cross links to show role filtering */}
          <line x1="65" y1="80" x2="65" y2="110" stroke="currentColor" strokeOpacity={0.25} strokeDasharray="4,3" />
          <line x1="180" y1="80" x2="180" y2="110" stroke="currentColor" strokeOpacity={0.25} strokeDasharray="4,3" />
          <line x1="295" y1="80" x2="295" y2="110" stroke="currentColor" strokeOpacity={0.25} strokeDasharray="4,3" />
          <text x="65" y="100" textAnchor="middle" fontSize="9" fontFamily="monospace" fillOpacity={0.4}>role-filtered</text>
        </>
      ) : (
        <>
          <rect x="20" y="40" width="90" height="40" rx="6" fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <text x="65" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fillOpacity={0.7}>Frontend</text>
          <rect x="135" y="40" width="90" height="40" rx="6" fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <text x="180" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fillOpacity={0.7}>FastAPI</text>
          <rect x="250" y="40" width="90" height="40" rx="6" fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <text x="295" y="65" textAnchor="middle" fontSize="10" fontFamily="monospace" fillOpacity={0.7}>Database</text>
          <line x1="110" y1="60" x2="135" y2="60" stroke="currentColor" strokeOpacity={0.3} markerEnd="url(#arrow)" />
          <line x1="225" y1="60" x2="250" y2="60" stroke="currentColor" strokeOpacity={0.3} markerEnd="url(#arrow)" />
          <rect x="135" y="110" width="90" height="40" rx="6" fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <text x="180" y="135" textAnchor="middle" fontSize="10" fontFamily="monospace" fillOpacity={0.7}>Deploy</text>
          <line x1="180" y1="80" x2="180" y2="110" stroke="currentColor" strokeOpacity={0.3} markerEnd="url(#arrow)" />
        </>
      )}
    </svg>
  );
}
