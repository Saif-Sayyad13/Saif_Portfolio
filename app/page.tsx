import type { Metadata } from 'next';
import { MODES } from '@/lib/mode-config';
import { SITE_URL } from '@/lib/site';
import { Hero } from '@/components/hero/Hero';
import { ModeSwitcher } from '@/components/mode-switcher/ModeSwitcher';
import { StickyDock } from '@/components/mode-switcher/StickyDock';
import { ProofStrip } from '@/components/proof-strip/ProofStrip';
import RAGVisualizer from '@/components/rag-visualizer/RAGVisualizer';
import { BentoGrid } from '@/components/projects/bento-grid';
import Pulse from '@/components/pulse/Pulse';
import { type Mode } from '@/data/profile';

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
      <Pulse accent={MODES[mode].accent} />
    </>
  );
}
