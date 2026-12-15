'use client';

import { useState } from 'react';

const STEPS = [
  { id: 'upload', label: 'Upload', detail: 'Documents are ingested per organization; multi-tenant isolation enforced at the API layer.' },
  { id: 'chunk', label: 'Chunk', detail: 'Text is split into overlapping chunks so context stays within model limits.' },
  { id: 'embed', label: 'Embed', detail: 'Local sentence-transformers convert chunks into vectors.' },
  { id: 'store', label: 'Store', detail: 'Vectors go into PostgreSQL + pgvector, indexed for fast similarity search.' },
  { id: 'retrieve', label: 'Retrieve', detail: "Semantic search returns the top-k chunks relevant to the query." },
  { id: 'answer', label: 'Answer', detail: 'Google Gemini generates a citation-backed, role-filtered answer.' },
];

export default function RAGVisualizer({ accent }: { accent: string }) {
  const [active, setActive] = useState<string | null>('answer');

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-10">
        <h2 className="text-2xl font-display font-800 text-92 tracking-tight">Multi-tenant RAG pipeline</h2>
        <p className="mt-2 text-64 text-lg leading-relaxed">
          How Despion AI turns uploaded documents into answers — with org isolation and citations.
        </p>
      </div>

      <div className="relative flex items-center justify-between gap-4 pb-12">
        {STEPS.map((step, i) => {
          const isActive = active === step.id;
          const isLast = i === STEPS.length - 1;
          return (
            <div key={step.id} className="flex flex-col items-center gap-3">
              <button
                onClick={() => setActive(step.id)}
                style={{
                  borderColor: isActive ? accent : 'rgba(255,255,255,0.1)',
                  backgroundColor: isActive ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.03)',
                  boxShadow: isActive ? `0 0 0 2px ${accent}22` : 'none',
                }}
                className={cnEl(
                  'relative w-14 h-14 rounded-full border flex items-center justify-center transition-all',
                  isActive ? 'bg-white/6 shadow' : 'bg-white/3 hover:bg-white/6 border-white/10 hover:border-white/20'
                )}
                aria-pressed={isActive}
              >
                <span className="text-[10px] font-mono uppercase tracking-wider">{step.label}</span>
              </button>
              {!isLast && (
                <div className="-mt-1 w-[140px] h-[2px] bg-white/10 relative">
                  <div
                    className="absolute left-0 top-0 h-full w-1/2"
                    style={{
                      background: isActive ? accent : 'currentColor',
                      opacity: isActive ? 0.9 : 0.3,
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded border border-white/10 bg-white/4 p-8 shadow space-y-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="flex-1">
            <h3 className="text-sm font-mono text-40 uppercase tracking-wider mb-3">
              {active ? STEPS.find((s) => s.id === active)?.label.toUpperCase() : 'Pipeline'} detail
            </h3>
            <p className="text-92 text-lg leading-relaxed">
              {active ? STEPS.find((s) => s.id === active)?.detail : 'Select a step to see what happens inside it.'}
            </p>
          </div>
          <div className="flex-1">
            <div className="rounded border border-white/10 bg-white/3 p-5">
              <p className="text-[10px] font-mono text-40 uppercase tracking-wider mb-3">cnn research metrics</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-3xl font-display font-800 text-92">23,000+</p>
                  <p className="text-[10px] font-mono text-64 uppercase tracking-wider">utkface images</p>
                </div>
                <div>
                  <p className="text-3xl font-display font-800 text-92">81.12%</p>
                  <p className="text-[10px] font-mono text-64 uppercase tracking-wider">accuracy</p>
                </div>
                <div>
                  <p className="text-3xl font-display font-800 text-92">5</p>
                  <p className="text-[10px] font-mono text-64 uppercase tracking-wider">skin-tone classes</p>
                </div>
                <div>
                  <p className="text-3xl font-display font-800 text-92">IEEE</p>
                  <p className="text-[10px] font-mono text-64 uppercase tracking-wider">published</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function cnEl(...classes: (string | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}
