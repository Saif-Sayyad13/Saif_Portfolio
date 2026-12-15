import type { Metadata } from 'next';
import { MODES } from '@/lib/mode-config';
import { SITE_URL } from '@/lib/site';
import { Hero } from '@/components/hero/Hero';
import { ModeSwitcher } from '@/components/mode-switcher/ModeSwitcher';
import { StickyDock } from '@/components/mode-switcher/StickyDock';
import { ProofStrip } from '@/components/proof-strip/ProofStrip';
import SupportFlow from '@/components/support-flow/SupportFlow';
import { BentoGrid } from '@/components/projects/bento-grid';
import { TestingShowcase } from '@/components/qa-section/TestingShowcase';
import Pulse from '@/components/pulse/Pulse';
import { LifeChapters } from '@/components/life-chapters/LifeChapters';
import { type Mode } from '@/data/profile';

const mode: Mode = 'support';

export const metadata: Metadata = {
  title: MODES[mode].label,
  description: MODES[mode].summary,
  openGraph: {
    url: `${SITE_URL}/support`,
    title: `${MODES[mode].label} · Saif Sayyad`,
    description: MODES[mode].summary,
    images: [{ url: `${SITE_URL}/api/og?mode=support` }],
  },
};

export default async function SupportPage({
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
      <SupportFlow />
      <BentoGrid mode={mode} openProjectId={project} />
      <TestingShowcase />
      <Pulse accent={MODES[mode].accent} />
      <LifeChapters />
    </>
  );
}
