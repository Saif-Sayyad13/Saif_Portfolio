'use client';

import { useState } from 'react';

const STEPS = [
  { id: 'report', label: 'Report', detail: 'Issue comes in — ticket, alert, or direct message from a user.' },
  { id: 'reproduce', label: 'Reproduce', detail: 'Walk through the steps locally to see the failure firsthand.' },
  { id: 'isolate', label: 'Isolate', detail: 'Narrow to the layer: frontend, API, database, or infra.' },
  { id: 'fix', label: 'Fix', detail: 'Patch, deploy, and confirm the change stops the bleeding.' },
  { id: 'verify', label: 'Verify', detail: 'Re-run the original report; check logs and metrics stay clean.' },
  { id: 'explain', label: 'Explain', detail: 'Translate the root cause into plain English for the stakeholder.' },
];

// SLA triage: severity → first response → resolution target.
const SLA = [
  { severity: 'P0 — Critical', response: '< 15 min', resolution: '< 2 h', color: '#FFB454' },
  { severity: 'P1 — High', response: '< 1 h', resolution: '< 8 h', color: '#FFB454' },
  { severity: 'P2 — Medium', response: '< 4 h', resolution: '< 24 h', color: '#7C8CFF' },
  { severity: 'P3 — Low', response: '< 1 business day', resolution: '< 3 business days', color: '#3DDC97' },
];

const EXPLAINERS = {
  rag: 'RAG (retrieval-augmented generation): we index your documents, search the most relevant chunks at query time, and ask the model to answer using only those chunks — so it cites sources instead of guessing.',
  churn: 'Churn prediction: a classification model flags customers likely to leave, so the team can intervene early with retention offers.',
  deploy: 'Deployment: we containerize the API with Docker and run it on Oracle Cloud / Vercel / Render, with health checks and rollback if anything fails.',
};

function cnEl(...classes: (string | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

export default function SupportFlow() {
  const [explainer, setExplainer] = useState<string | null>(null);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-10">
        <h2 className="text-2xl font-display font-800 text-92 tracking-tight">Production operations</h2>
        <p className="mt-2 text-64 text-lg leading-relaxed">
          How I triage, debug, and communicate through live incidents — used on Despion AI and
          HealthBridge AI in production.
        </p>
      </div>

      {/* SLA triage flow. */}
      <div className="mb-14 surface p-6 shadow border border-white/15">
        <h3 className="text-xs font-mono font-bold text-64 uppercase tracking-wider mb-6">
          Incident triage — SLA flow
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px] font-mono">
            <thead>
              <tr className="border-b border-white/15 mb-4">
                <th className="pb-2 text-64 font-bold uppercase tracking-wider">Severity</th>
                <th className="pb-2 text-64 font-bold uppercase tracking-wider">First response</th>
                <th className="pb-2 text-64 font-bold uppercase tracking-wider">Resolution target</th>
              </tr>
            </thead>
            <tbody>
              {SLA.map((s) => (
                <tr key={s.severity} className="border-b border-white/10 last:border-0">
                  <td className="py-3 text-92">{s.severity}</td>
                  <td className="py-3 text-zinc-300">{s.response}</td>
                  <td className="py-3 text-zinc-300">{s.resolution}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stakeholder communication. */}
      <div className="mb-14 surface p-6 shadow border border-white/15">
        <h3 className="text-xs font-mono font-bold text-64 uppercase tracking-wider mb-6">
          Stakeholder communication
        </h3>
        <p className="mt-2 text-64 text-lg leading-relaxed max-w-[48ch]">
          Every incident ends with a plain-language summary: what happened, what's affected, what
          I did, and how we prevent it next time — no jargon, no blame.
        </p>
      </div>

      {/* Debugging method. */}
      <div className="mb-14">
        <h3 className="text-xs font-mono font-bold text-64 uppercase tracking-wider mb-6">
          Debugging method
        </h3>
        <p className="mt-2 text-64 text-lg leading-relaxed max-w-[48ch]">
          A repeatable method for debugging live applications — labeled as a method, not a past
          support job.
        </p>
      </div>

      <div className="relative flex flex-col md:flex-row gap-8 items-start">
        <div className="hidden md:block w-[2px] bg-white/10 self-start mt-4" />
        <div className="flex-1 space-y-8">
          {STEPS.map((step, i) => {
            const isLast = i === STEPS.length - 1;
            return (
              <div key={step.id} className="relative pl-10">
                <div className="absolute -left-[28px] top-2 w-6 h-6 rounded-full border border-white/20 bg-white/6 flex items-center justify-center">
                  <span className="text-[9px] font-mono text-92">{i + 1}</span>
                </div>
                <div className="rounded border border-white/10 bg-white/4 p-5 shadow">
                  <h3 className="text-sm font-display font-700 text-92">{step.label}</h3>
                  <p className="mt-2 text-64 text-lg leading-relaxed">{step.detail}</p>
                </div>
                {!isLast && (
                  <div className="absolute -left-[26px] top-8 -translate-y-1/2 w-[4px] h-[30px] bg-white/20" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-12 rounded border border-white/10 bg-white/4 p-8 shadow">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setExplainer(null)}
            className={cnEl(
              'rounded border px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider transition',
              explainer === null
                ? 'bg-white text-base border-white'
                : 'text-64 border-white/10 hover:bg-white/5'
            )}
          >
            toggle explainer
          </button>
          <span className="text-[10px] font-mono text-40">· plain-English versions</span>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {Object.entries(EXPLAINERS).map(([key, text]) => (
            <button
              key={key}
              onClick={() => setExplainer(explainer === key ? null : key)}
              className={cnEl(
                'rounded border border-white/10 bg-white/3 p-5 text-left transition group hover:bg-white/6',
                explainer === key ? 'border-white/40 shadow' : ''
              )}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2 h-2 rounded-full ${explainer === key ? 'bg-current' : 'bg-white/20'}`} />
                <span className="text-xs font-mono text-40 uppercase tracking-wider">{key}</span>
              </div>
              <p className="text-[11px] text-64 leading-relaxed line-clamp-4">{text}</p>
            </button>
          ))}
        </div>
        {explainer && (
          <div className="mt-6 rounded border border-white/10 bg-white/3 p-6">
            <p className="text-[10px] font-mono text-40 uppercase tracking-wider mb-2">explanation</p>
            <p className="text-92 text-lg leading-relaxed">{EXPLAINERS[explainer as keyof typeof EXPLAINERS]}</p>
          </div>
        )}
      </div>
    </section>
  );
}
