import type { Metadata } from 'next';
import { profile, type Mode } from '@/data/profile';
import { SITE_URL } from '@/lib/site';
import { resumeConfigFor } from '@/lib/resume-configs';
import { ResumePrint } from '@/components/resume/ResumePrint';

export const dynamic = 'force-static';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mode: string }>;
}): Promise<Metadata> {
  const { mode } = await params;
  const config = resumeConfigFor(mode as Mode);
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
  @page { size: A4; margin: 16mm 14mm; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  html, body {
    background: #ffffff !important;
    color: #0a0a0a !important;
    margin: 0;
    padding: 0;
  }
  .resume-page { background: #ffffff; color: #0a0a0a; }
  .resume-card { max-width: 210mm; margin: 0 auto; padding: 0 4mm; }
  .no-print, .no-print * { display: none !important; }
  h1 { font-size: 20pt; margin: 0 0 2mm 0; letter-spacing: -0.02em; color: #0a0a0a; }
  h2 { font-size: 10.5pt; text-transform: uppercase; letter-spacing: 0.16em; margin: 7mm 0 2mm 0; color: #0a0a0a; border-bottom: 1px solid #d9d9df; padding-bottom: 1mm; }
  p { margin: 0 0 1.5mm 0; color: #0a0a0a; }
  .muted { color: #47474f; font-size: 9pt; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
  .meta { display: flex; gap: 3mm; flex-wrap: wrap; font-size: 8.5pt; color: #47474f; }
  .section { margin-bottom: 5mm; page-break-inside: avoid; }
  .job, .project, .edu { margin-bottom: 3mm; page-break-inside: avoid; }
  .job h3, .project h3, .edu h3 { font-size: 10pt; margin: 0 0 1mm 0; color: #0a0a0a; }
  .job .meta, .project .meta, .edu .meta { margin-bottom: 1mm; }
  ul { margin: 1mm 0 0 5mm; padding: 0; color: #0a0a0a; }
  li { margin-bottom: 0.8mm; color: #0a0a0a; }
  .badge { display: inline-block; font-size: 8pt; letter-spacing: 0.12em; border: 1px solid #47474f; padding: 0.5mm 2mm; margin-bottom: 3mm; color: #0a0a0a; background: #ffffff; }
  a { color: #0a0a0a; text-decoration: underline; }
`;

export default async function ResumePage({
  params,
}: {
  params: Promise<{ mode: string }>;
}) {
  const { mode } = await params;
  const config = resumeConfigFor(mode as Mode);

  return (
    <>
      <style>{printCss}</style>
      {/* Screen view: a clean white document (bg-white, dark text), never black-on-dark. */}
      <div className="resume-page min-h-screen bg-white text-zinc-950 antialiased">
        <div className="resume-card">
          <header className="mb-6">
            <h1>{profile.contact.name}</h1>
            <p className="meta text-zinc-950">
              {profile.contact.location} · {profile.contact.phone} ·
              {profile.contact.email}
            </p>
            <p className="meta muted mt-2">
              <a href={profile.contact.linkedin} className="text-zinc-950 underline">
                {profile.contact.linkedin}
              </a>
              <span className="mx-2">·</span>
              <a href={profile.contact.github} className="text-zinc-950 underline">
                {profile.contact.github}
              </a>
            </p>
            <span className="badge inline-block mt-3">{config.label}</span>
            <p className="mt-3 text-lg leading-relaxed">{config.summary}</p>
          </header>

          <section className="section">
            <h2>Experience</h2>
            {config.experience.map((job) => (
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
            <h2>Selected Projects</h2>
            {config.projects.map((project) => (
              <div key={project.name} className="project">
                <h3>
                  {project.name}{' '}
                  {project.publication && (
                    <span className="text-xs font-normal ml-1">(IEEE published)</span>
                  )}
                </h3>
                <p className="meta muted">{project.status} · {project.tech.join(', ')}</p>
                <p className="muted">{project.description}</p>
                {project.framing && (
                  <p className="muted mt-1"><strong>Role focus:</strong> {project.framing}</p>
                )}
                {project.metrics && (
                  <ul className="mt-2">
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
              {config.education.map((edu) => (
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
              {config.leadership.map((lead) => (
                <div key={lead.role} style={{ marginBottom: '2mm' }}>
                  <h3>{lead.role} — {lead.org}</h3>
                  <p className="meta muted">{lead.period}</p>
                  <p className="muted">{lead.detail}</p>
                </div>
              ))}
              <h2 style={{ marginTop: '5mm' }}>Skills</h2>
              {config.skills.map((s) => (
                <p key={s} className="muted" style={{ margin: '0 0 1mm 0' }}>
                  • {s}
                </p>
              ))}
            </div>
          </section>
        </div>
        <ResumePrint />
      </div>
    </>
  );
}
