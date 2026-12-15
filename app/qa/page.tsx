import type { Metadata } from 'next';
import { MODES } from '@/lib/mode-config';
import { SITE_URL } from '@/lib/site';
import { Hero } from '@/components/hero/Hero';
import { ModeSwitcher } from '@/components/mode-switcher/ModeSwitcher';
import { StickyDock } from '@/components/mode-switcher/StickyDock';
import { ProofStrip } from '@/components/proof-strip/ProofStrip';
import { TestingShowcase } from '@/components/qa-section/TestingShowcase';
import { BentoGrid } from '@/components/projects/bento-grid';
import Pulse from '@/components/pulse/Pulse';
import { LifeChapters } from '@/components/life-chapters/LifeChapters';
import { type Mode } from '@/data/profile';

const mode: Mode = 'qa';

export const metadata: Metadata = {
  title: MODES[mode].label,
  description: MODES[mode].summary,
  openGraph: {
    url: `${SITE_URL}/qa`,
    title: `${MODES[mode].label} · Saif Sayyad`,
    description: MODES[mode].summary,
    images: [{ url: `${SITE_URL}/api/og?mode=qa` }],
  },
};

export default async function QaPage({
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
      <TestingShowcase />
      <BentoGrid mode={mode} openProjectId={project} />
      <Pulse accent={MODES[mode].accent} />
      <LifeChapters />
    </>
  );
}
