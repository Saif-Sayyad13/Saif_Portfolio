import type { Metadata } from 'next';
import { MODES } from '@/lib/mode-config';
import { SITE_URL } from '@/lib/site';
import { Hero } from '@/components/hero/Hero';
import { ModeSwitcher } from '@/components/mode-switcher/ModeSwitcher';
import { StickyDock } from '@/components/mode-switcher/StickyDock';
import { ProofStrip } from '@/components/proof-strip/ProofStrip';
import TopologyMap from '@/components/topology-map/TopologyMap';
import { BentoGrid } from '@/components/projects/bento-grid';
import { TestingShowcase } from '@/components/qa-section/TestingShowcase';
import Pulse from '@/components/pulse/Pulse';
import { LifeChapters } from '@/components/life-chapters/LifeChapters';
import { type Mode } from '@/data/profile';

const mode: Mode = 'dev';

export const metadata: Metadata = {
  title: MODES[mode].label,
  description: MODES[mode].summary,
  openGraph: {
    url: `${SITE_URL}/dev`,
    title: `${MODES[mode].label} · Saif Sayyad`,
    description: MODES[mode].summary,
    images: [{ url: `${SITE_URL}/api/og?mode=dev` }],
  },
};

export default async function DevPage({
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
      <TopologyMap accent={MODES[mode].accent} />
      <BentoGrid mode={mode} openProjectId={project} />
      <TestingShowcase />
      <Pulse accent={MODES[mode].accent} />
      <LifeChapters />
    </>
  );
}
