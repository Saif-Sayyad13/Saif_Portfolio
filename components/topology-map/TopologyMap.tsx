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
        <h2 className="text-2xl font-display font-800 text-92 tracking-tight">System topology</h2>
        <p className="mt-2 text-64 text-lg leading-relaxed">
          How Despion AI and HealthBridge AI move from code to production.
        </p>
      </div>

      <div className="relative w-full h-[420px] flex items-center justify-center overflow-hidden">
        <svg
          width="100%"
          height="100%"
          className="text-64"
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
                stroke="currentColor"
                strokeOpacity={active ? 0.9 : 0.15}
                strokeWidth={active ? 2 : 1}
                markerEnd="url(#arrow)"
              />
            );
          })}
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
              <polygon points="0 0, 8 3, 0 6" fill="currentColor" />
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
                  r={active ? 20 : 16}
                  fill={active ? accent : 'transparent'}
                  stroke="currentColor"
                  strokeOpacity={active ? 1 : 0.35}
                  strokeWidth={2}
                />
                <text
                  x={n.x}
                  y={n.y + 26}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fillOpacity={active ? 1 : 0.6}
                  fontWeight={active ? 700 : 400}
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="absolute bottom-8 left-8 text-[10px] font-mono text-40 uppercase tracking-wider">
          Hover a node to trace its data flow
        </div>
      </div>

      <div className="mt-12 rounded border border-white/10 bg-white/4 p-6 shadow">
        <h3 className="text-xs font-mono text-40 uppercase tracking-wider mb-4">RBAC matrix — Despion AI admin dashboard</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px] font-mono">
            <thead>
              <tr className="border-b border-white/10 mb-4">
                <th className="pb-2 text-40 font-700 uppercase tracking-wider">Role</th>
                <th className="pb-2 text-40 font-700 uppercase tracking-wider">Can do</th>
              </tr>
            </thead>
            <tbody>
              {RBAC.map(([role, can]) => (
                <tr key={role} className="border-b border-white/5 last:border-0">
                  <td className="py-3 text-92">{role}</td>
                  <td className="py-3 text-64">{can}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
