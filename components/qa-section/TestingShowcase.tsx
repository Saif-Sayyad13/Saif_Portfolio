const PILLARS = [
  {
    id: 'automation',
    label: 'automation testing',
    title: 'Automation Testing',
    detail: 'Code-driven verification that ships with every change.',
    items: [
      'End-to-end testing (Playwright) covering critical user flows',
      'API & contract testing: schemas, status codes, response validation',
      'Regression suites run on every deploy; flaky tests tracked and quarantined',
      'CI/CD integration: GitHub Actions, parallel sharding, coverage gates',
      'Automated accessibility and Lighthouse checks in the build pipeline',
    ],
  },
  {
    id: 'manual',
    label: 'manual testing',
    title: 'Manual Testing',
    detail: 'Hands-on validation that automation cannot catch.',
    items: [
      'Test case design from acceptance criteria and user journeys',
      'Exploratory, session-based testing across the product',
      'Edge-case and boundary-value validation',
      'Bug tracking: reproduction steps, severity triage, regression verification',
      'Cross-browser and cross-device QA (desktop and mobile)',
    ],
  },
];

export function TestingShowcase() {
  return (
    <section className="border-t border-white/5 bg-white/3 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-[10px] font-mono text-40 uppercase tracking-widest">qa / testing</p>
          <h2 className="mt-1 text-2xl font-display font-800 text-92 tracking-tight">
            Quality assurance &amp; testing
          </h2>
          <p className="mt-3 text-64 text-lg leading-relaxed max-w-[48ch]">
            I balance automated guardrails with hands-on exploratory testing — shipping code
            that is verified, not just covered.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="rounded border border-white/10 bg-white/4 p-6 shadow"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1 h-4 bg-white/12" />
                <p className="text-[10px] font-mono text-40 uppercase tracking-wider">
                  {pillar.label}
                </p>
              </div>
              <h3 className="text-lg font-display font-700 text-92 mb-3">{pillar.title}</h3>
              <p className="mt-1 text-64 text-sm leading-relaxed mb-6">{pillar.detail}</p>
              <ul className="space-y-2.5 text-64 text-sm font-mono leading-relaxed divide-y divide-white/5 pt-3">
                {pillar.items.map((item) => (
                  <li key={item} className="py-2.5 flex gap-2 text-64">
                    <span className="flex-shrink-0 mt-1 w-1 h-1 rounded-full bg-white/10" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
