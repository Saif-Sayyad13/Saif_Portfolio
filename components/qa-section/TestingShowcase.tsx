'use client';

const SUITES = [
  {
    id: 'rag-hallucination',
    label: 'RAG Hallucination Checks',
    area: 'Automation',
    status: 'pass',
    checks: 42,
    duration: '2.4s',
  },
  {
    id: 'api-boundary',
    label: 'API Boundary Tests',
    area: 'Automation',
    status: 'pass',
    checks: 28,
    duration: '1.1s',
  },
  {
    id: 'regression-flows',
    label: 'Regression Flows',
    area: 'Automation',
    status: 'pass',
    checks: 56,
    duration: '4.8s',
  },
  {
    id: 'edge-case',
    label: 'Edge-Case Validation',
    area: 'Manual',
    status: 'pass',
    checks: 19,
    duration: '—',
  },
  {
    id: 'accessibility',
    label: 'Accessibility Audit',
    area: 'Manual',
    status: 'pass',
    checks: 14,
    duration: '—',
  },
  {
    id: 'ci-cd-gate',
    label: 'CI/CD Quality Gate',
    area: 'Automation',
    status: 'pass',
    checks: 7,
    duration: '0.9s',
  },
];

const AREAS = ['All', 'Automation', 'Manual'];

export function TestingShowcase() {
  return (
    <section className="border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-widest">qa / testing</p>
          <h2 className="mt-1 text-2xl font-display font-800 text-[#FAFAFA] tracking-tight">
            Quality assurance &amp; testing
          </h2>
          <p className="mt-3 text-zinc-400 text-lg leading-relaxed max-w-[48ch]">
            I balance automated guardrails with hands-on exploratory testing — shipping code
            that is verified, not just covered.
          </p>
        </div>

        {/* Reliability summary. */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          <div className="surface p-5 border border-white/10">
            <p className="text-[9px] font-mono font-bold text-[#A1A1AA] uppercase tracking-wider">test suites</p>
            <p className="mt-1 text-2xl font-display font-800 text-[#FAFAFA]">{SUITES.length}</p>
          </div>
          <div className="surface p-5 border border-white/10">
            <p className="text-[9px] font-mono font-bold text-[#A1A1AA] uppercase tracking-wider">passing</p>
            <p className="mt-1 text-2xl font-display font-800 text-[#3DDC97]">{SUITES.filter((s) => s.status === 'pass').length}</p>
          </div>
          <div className="surface p-5 border border-white/10">
            <p className="text-[9px] font-mono font-bold text-[#A1A1AA] uppercase tracking-wider">failing</p>
            <p className="mt-1 text-2xl font-display font-800 text-[#FAFAFA]">0</p>
          </div>
        </div>

        {/* Filter chips. */}
        <div className="flex flex-wrap gap-2 mb-8">
          {AREAS.map((area) => (
            <button
              key={area}
              className="rounded border border-white/10 px-3 py-1.5 text-[10px] font-mono font-bold text-zinc-400 hover:text-[#FAFAFA] hover:border-white/30 transition"
            >
              {area}
            </button>
          ))}
        </div>

        {/* Test suite matrix. */}
        <div className="grid md:grid-cols-3 gap-4">
          {SUITES.map((suite) => (
            <div key={suite.id} className="surface p-5 border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-[10px] font-mono font-bold text-[#A1A1AA] uppercase tracking-wider">
                    {suite.area}
                  </p>
                  <h3 className="text-base font-display font-700 text-[#FAFAFA] leading-tight">
                    {suite.label}
                  </h3>
                </div>
                <span
                  className="rounded border px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider"
                  style={{
                    borderColor: suite.status === 'pass' ? '#3DDC97/40' : '#FFB454/40',
                    backgroundColor: suite.status === 'pass' ? '#3DDC97/12' : '#FFB454/12',
                    color: suite.status === 'pass' ? '#3DDC97' : '#FFB454',
                  }}
                >
                  {suite.status === 'pass' ? 'PASS' : 'FAIL'}
                </span>
              </div>
              <div className="space-y-2 text-[11px] font-mono text-zinc-400">
                <div className="flex justify-between">
                  <span>Checks</span>
                  <span className="text-[#FAFAFA]">{suite.checks}</span>
                </div>
                <div className="flex justify-between">
                  <span>Last run</span>
                  <span className="text-[#FAFAFA]">{suite.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-wider">
            Method — automated guardrails plus hands-on exploratory testing, validated across
            Despion AI and HealthBridge AI in production.
          </p>
        </div>
      </div>
    </section>
  );
}
