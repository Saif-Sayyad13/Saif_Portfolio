import type { Metadata } from 'next';
import { MODES } from '@/lib/mode-config';
import { SITE_URL } from '@/lib/site';
import { Hero } from '@/components/hero/Hero';
import { ModeSwitcher } from '@/components/mode-switcher/ModeSwitcher';
import { StickyDock } from '@/components/mode-switcher/StickyDock';
import { ProofStrip } from '@/components/proof-strip/ProofStrip';
import RAGVisualizer from '@/components/rag-visualizer/RAGVisualizer';
import { BentoGrid } from '@/components/projects/bento-grid';
import { TestingShowcase } from '@/components/qa-section/TestingShowcase';
import Pulse from '@/components/pulse/Pulse';
import { LifeChapters } from '@/components/life-chapters/LifeChapters';
import { type Mode } from '@/data/profile';
import { ContactCard } from '@/components/contact/ContactCard';

const mode: Mode = 'ai-ml';

export const metadata: Metadata = {
  title: MODES[mode].label,
  description: MODES[mode].summary,
  openGraph: {
    url: `${SITE_URL}/`,
    title: `${MODES[mode].label} · Saif Sayyad`,
    description: MODES[mode].summary,
    images: [{ url: `${SITE_URL}/api/og?mode=ai-ml` }],
  },
};

export default async function AiMlPage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string }>;
}) {
  const { project } = await searchParams;
  return (
    <>
      <Hero />
      <ModeSwitcher />
      <StickyDock />
      <ProofStrip />
      <RAGVisualizer accent={MODES[mode].accent} />
      <BentoGrid mode={mode} openProjectId={project} />
      <TestingShowcase />
      <Pulse accent={MODES[mode].accent} />
      <LifeChapters />
      <section id="contact" className="relative bg-base border-t border-white/5 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-40 text-right font-mono text-[10px] uppercase tracking-widest mb-8 lg:mb-12">
            contact
          </div>
          <div className="max-w-md lg:max-w-lg mx-auto">
            <ContactCard />
          </div>
        </div>
      </section>
    </>
  );
}
