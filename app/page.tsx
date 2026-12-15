import type { Metadata } from 'next';
import { MODES } from '@/lib/mode-config';
import { SITE_URL } from '@/lib/site';

const mode = MODES['ai-ml'];

export const metadata: Metadata = {
  title: mode.label,
  description: mode.summary,
  openGraph: {
    url: `${SITE_URL}/`,
    title: `${mode.label} · Saif Sayyad`,
    description: mode.summary,
    images: [{ url: `${SITE_URL}/api/og?mode=ai-ml` }],
  },
};

export default function AiMlPage() {
  return <main>{mode.label}</main>;
}
