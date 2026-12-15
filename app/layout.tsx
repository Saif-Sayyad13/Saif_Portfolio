import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ModeProvider } from '@/lib/mode-context';
import Boot from '@/components/boot/Boot';
import { SITE_URL } from '@/lib/site';
import { CommandPalette } from '@/components/command-palette/CommandPalette';
import { HiddenTerminal } from '@/components/hidden-terminal/HiddenTerminal';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});
const inter = Inter({ variable: '--font-inter', subsets: ['latin'], weight: ['400', '500', '600'] });
const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: {
    template: '%s · Saif Sayyad',
    default: "Saif Sayyad — AI/ML Engineer & Full-Stack Developer",
  },
  description:
    'Portfolio of Saif Sayyad: AI/ML engineer, full-stack developer, IEEE-published researcher. Available for hire.',
  metadataBase: new URL(SITE_URL),
  openGraph: { siteName: 'Saif Sayyad', type: 'website', locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.className} ${inter.className} ${jetbrainsMono.className}`}>
      <body className="bg-base text-92 antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ModeProvider>
          <Boot>
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <CommandPalette />
            <HiddenTerminal />
          </Boot>
        </ModeProvider>
      </body>
    </html>
  );
}
