import type { Metadata } from 'next';
import { MODES } from '@/lib/mode-config';
import { SITE_URL } from '@/lib/site';
import { Hero } from '@/components/hero/Hero';
import { ModeSwitcher } from '@/components/mode-switcher/ModeSwitcher';
import { StickyDock } from '@/components/mode-switcher/StickyDock';

const mode = MODES.support;

export const metadata: Metadata = {
  title: mode.label,
  description: mode.summary,
  openGraph: {
    url: `${SITE_URL}/support`,
    title: `${mode.label} · Saif Sayyad`,
    description: mode.summary,
    images: [{ url: `${SITE_URL}/api/og?mode=support` }],
  },
};

export default function SupportPage() {
  return (
    <>
      <Hero />
      <ModeSwitcher />
      <StickyDock />
    </>
  );
}
