import type { Metadata } from 'next';
import { profile, type Mode } from '@/data/profile';
import { MODES } from '@/lib/mode-config';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mode: string }>;
}): Promise<Metadata> {
  const { mode } = await params;
  const config = MODES[mode as keyof typeof MODES] ?? MODES['ai-ml'];
  return {
    title: `Resume · ${config.label}`,
    description: config.summary,
    openGraph: {
      url: `${SITE_URL}/resume/${mode}`,
      title: `Resume · ${config.label} · Saif Sayyad`,
      description: config.summary,
    },
  };
}

const printCss = `
  @page { size: A4; margin: 18mm 16mm; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body {
    font-family: var(--font-ibm-plex-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 10.5pt;
    line-height: 1.45;
    color: #0b0b0f;
    background: #ffffff;
    margin: 0;
  }
  .resume-card { max-width: 210mm; margin: 0 auto; padding: 0 4mm; }
  h1 { font-size: 19pt; margin: 0 0 2mm 0; letter-spacing: -0.02em; }
  h2 { font-size: 10pt; text-transform: uppercase; letter-spacing: 0.16em; margin: 7mm 0 2mm 0; color: #47474f; border-bottom: 1px solid #d9d9df; padding-bottom: 1mm; }
  p { margin: 0 0 1.5mm 0; }
  .muted { color: #6b6b73; font-size: 9pt; }
  .accent { color: inherit; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
  .meta { display: flex; gap: 3mm; flex-wrap: wrap; font-size: 8.5pt; color: #47474f; }
  .section { margin-bottom: 5mm; }
  .job, .project, .edu { margin-bottom: 3mm; }
  .job h3, .project h3, .edu h3 { font-size: 10pt; margin: 0 0 1mm 0; }
  .job .meta, .project .meta, .edu .meta { margin-bottom: 1mm; }
  ul { margin: 1mm 0 0 5mm; padding: 0; }
  li { margin-bottom: 0.8mm; }
  .badge { display: inline-block; font-size: 8pt; letter-spacing: 0.12em; border: 1px solid #47474f; padding: 0.5mm 2mm; margin-bottom: 3mm; }
  .no-print { display: none; }
`;

export default async function ResumePage({
  params,
}: {
  params: Promise<{ mode: string }>;
}) {
  const { mode } = await params;
  const config = MODES[mode as Mode] ?? MODES['ai-ml'];
  const ordered = [...profile.projects].sort(
    (a, b) => a.order[mode as Mode] - b.order[mode as Mode]
  );

  return (
    <>
      <style>{printCss}</style>
      <div className="resume-card">
        <header>
          <h1>{profile.contact.name}</h1>
          <p className="meta">
            {profile.contact.location} · {profile.contact.phone} ·
            {profile.contact.email}
          </p>
          <p className="meta muted">
            <a href={profile.contact.linkedin}>{profile.contact.linkedin}</a> ·
            <a href={profile.contact.github}>{profile.contact.github}</a>
          </p>
          <span className="badge">{profile.statusBadge}</span>
          <p>{config.summary}</p>
        </header>

        <section className="section">
          <h2>Experience</h2>
          {profile.experience.map((job) => (
            <div key={job.role} className="job">
              <h3>{job.role} — {job.company}</h3>
              <p className="meta muted">{job.location} · {job.period}</p>
              <p className="muted">{job.summary}</p>
              <ul>
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="section">
          <h2>Projects</h2>
          {ordered.map((project) => (
            <div key={project.id} className="project">
              <h3>
                {project.name} {project.publication && '(IEEE published)'}
              </h3>
              <p className="meta muted">{project.status} · {project.tech.join(', ')}</p>
              <p className="muted">{project.description}</p>
              {project.metrics && (
                <ul>
                  {project.metrics.map((m) => (
                    <li key={m.label}>
                      <strong>{m.label}:</strong> {m.value}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        <section className="section grid">
          <div>
            <h2>Education</h2>
            {profile.education.map((edu) => (
              <div key={edu.degree} className="edu">
                <h3>{edu.degree}</h3>
                <p className="meta muted">{edu.institution} · {edu.period}</p>
                {edu.cgpa && <p className="muted">CGPA: {edu.cgpa}</p>}
                {edu.highlights && edu.highlights.length > 0 && (
                  <p className="muted">{edu.highlights.join(' · ')}</p>
                )}
              </div>
            ))}
          </div>
          <div>
            <h2>Leadership</h2>
            {profile.leadership.map((lead) => (
              <div key={lead.role} style={{ marginBottom: '2mm' }}>
                <h3>{lead.role} — {lead.org}</h3>
                <p className="meta muted">{lead.period}</p>
                <p className="muted">{lead.detail}</p>
              </div>
            ))}
            <h2 style={{ marginTop: '5mm' }}>Skills</h2>
            {profile.skills.map((g) => (
              <p key={g.area} className="muted" style={{ margin: '0 0 1mm 0' }}>
                <strong>{g.area}:</strong> {g.skills.join(', ')}
              </p>
            ))}
          </div>
        </section>
      </div>
      <button
        className="no-print"
        onClick={() => {
          if (typeof window !== 'undefined') window.print();
        }}
      >
        Save as PDF
      </button>
    </>
  );
}
