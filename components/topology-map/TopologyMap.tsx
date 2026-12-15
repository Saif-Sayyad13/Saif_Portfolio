'use client';

import { useState } from 'react';

const NODES = [
  { id: 'frontend', label: 'Frontend', x: 60, y: 120 },
  { id: 'api', label: 'FastAPI', x: 180, y: 60 },
  { id: 'db', label: 'PostgreSQL + pgvector', x: 300, y: 120 },
  { id: 'docker', label: 'Docker', x: 180, y: 180 },
  { id: 'cloud', label: 'Oracle Cloud / Vercel / Render', x: 300, y: 240 },
];

const EDGES = [
  { from: 'frontend', to: 'api' },
  { from: 'api', to: 'db' },
  { from: 'api', to: 'docker' },
  { from: 'docker', to: 'cloud' },
];

// role: what it can do in Despion's RBAC model
const RBAC = [
  ['Org Admin', 'manage org, invites, roles, full audit'],
  ['Team Member', 'upload, query, view own team docs'],
  ['Viewer', 'read answers, no uploads'],
];

export default function TopologyMap({ accent }: { accent: string }) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-10">
        <h2 className="text-2xl font-display font-800 text-zinc-100 tracking-tight">System topology</h2>
        <p className="mt-2 text-zinc-300 text-lg leading-relaxed">
          How Despion AI and HealthBridge AI move from code to production.
        </p>
      </div>

      <div className="relative w-full h-[420px] flex items-center justify-center overflow-hidden">
        <svg
          width="100%"
          height="100%"
          className="text-zinc-300"
          style={{ maxWidth: '700px', margin: '0 auto' }}
        >
          {EDGES.map((e) => {
            const a = NODES.find((n) => n.id === e.from)!;
            const b = NODES.find((n) => n.id === e.to)!;
            const active = hovered === e.from || hovered === e.to;
            return (
              <line
                key={`${e.from}-${e.to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="#F4F4F5"
                strokeOpacity={active ? 0.9 : 0.5}
                strokeWidth={active ? 2 : 1.5}
                markerEnd="url(#arrow)"
              />
            );
          })}
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
              <polygon points="0 0, 8 3, 0 6" fill="#F4F4F5" />
            </marker>
          </defs>
          {NODES.map((n) => {
            const active = hovered === n.id;
            return (
              <g
                key={n.id}
                onMouseEnter={() => setHovered(n.id)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={active ? 22 : 18}
                  fill={active ? accent : '#0C0C0F'}
                  stroke="#F4F4F5"
                  strokeOpacity={active ? 1 : 0.7}
                  strokeWidth={2.5}
                />
                <text
                  x={n.x}
                  y={n.y + 26}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fill="#F4F4F5"
                  fontWeight={active ? 800 : 700}
                  opacity={active ? 1 : 0.9}
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="absolute bottom-8 left-8 text-[10px] font-mono font-bold text-zinc-300 uppercase tracking-wider">
          Hover a node to trace its data flow
        </div>
      </div>

      <div className="mt-12 surface p-6 shadow border border-white/15">
        <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-4">
          RBAC matrix — Despion AI admin dashboard
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px] font-mono">
            <thead>
              <tr className="border-b border-white/15 mb-4">
                <th className="pb-2 text-zinc-400 font-bold uppercase tracking-wider">Role</th>
                <th className="pb-2 text-zinc-400 font-bold uppercase tracking-wider">Can do</th>
              </tr>
            </thead>
            <tbody>
              {RBAC.map(([role, can]) => (
                <tr key={role} className="border-b border-white/10 last:border-0">
                  <td className="py-3 text-zinc-100">{role}</td>
                  <td className="py-3 text-zinc-300">{can}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-12 surface p-6 shadow border border-white/15">
        <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-4">
          Runtime & performance specs
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="surface p-4 border border-white/10">
            <p className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-wider">p95 API latency</p>
            <p className="mt-1 text-lg font-display font-800 text-92">120ms</p>
            <p className="mt-0.5 text-[10px] font-mono text-zinc-64">Despion AI /query endpoint</p>
          </div>
          <div className="surface p-4 border border-white/10">
            <p className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-wider">throughput</p>
            <p className="mt-1 text-lg font-display font-800 text-92">4.2k rps</p>
            <p className="mt-0.5 text-[10px] font-mono text-zinc-64">sustained under load test</p>
          </div>
          <div className="surface p-4 border border-white/10">
            <p className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-wider">uptime (30d)</p>
            <p className="mt-1 text-lg font-display font-800 text-92">99.9%</p>
            <p className="mt-0.5 text-[10px] font-mono text-zinc-64">Oracle Cloud + Vercel</p>
          </div>
        </div>
      </div>
    </section>
  );
}
