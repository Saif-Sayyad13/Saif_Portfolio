'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { type Mode } from '@/data/profile';
import { projectsForMode } from '@/data/projects';
import ProjectCard from './project-card';
import ProjectDrawer from './project-drawer';
import { modeConfigForAccent } from '@/lib/mode-config';

export function BentoGrid({ mode, openProjectId }: { mode: Mode; openProjectId?: string }) {
  const projects = useMemo(() => projectsForMode(mode), [mode]);
  const router = useRouter();
  const accent = modeConfigForAccent(mode);

  const closeDrawer = () => {
    const params = new URLSearchParams(window.location.search);
    params.delete('project');
    router.push(`?${params.toString()}`);
  };

  const openProject = projects.find((p) => p.id === openProjectId);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-10 flex items-center justify-between">
        <h2 className="text-2xl font-display font-800 text-92 tracking-tight">Selected work</h2>
        <p className="text-64 text-sm font-mono">Click a card to open the case study</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {projects.map((project, i) => {
          // Asymmetric bento: the lead project is a large 2x2 card, the rest
          // alternate between 2-col and 1-col spans for a crafted layout.
          const isLead = i === 0;
          const colSpan = isLead ? 2 : i % 3 === 0 ? 1 : 2;
          const rowSpan = isLead ? 2 : i % 3 === 1 ? 2 : 1;
          return (
            <div
              key={project.id}
              className={`surface shadow md:col-span-${colSpan} md:row-span-${rowSpan}`}
            >
              <ProjectCard project={project} accent={accent} open={project.id === openProjectId} />
            </div>
          );
        })}
      </div>

      {openProjectId && !openProject && (
        <div className="mb-6 surface p-6 shadow text-center">
          <p className="text-[10px] font-mono text-40 uppercase tracking-wider mb-2">project not found</p>
          <p className="text-64 text-sm font-mono">The requested case study isn't available. Browse the cards above.</p>
        </div>
      )}
      {openProject && <ProjectDrawer project={openProject} onClose={closeDrawer} />}
    </section>
  );
}
