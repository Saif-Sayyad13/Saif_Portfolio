import type { Metadata } from 'next';
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { ModeProvider } from '@/lib/mode-context';
import { ChatUIProvider } from '@/components/chat/ChatUIContext';
import Boot from '@/components/boot/Boot';
import { SITE_URL } from '@/lib/site';
import { CommandPalette } from '@/components/command-palette/CommandPalette';
import { HiddenTerminal } from '@/components/hidden-terminal/HiddenTerminal';

const plexSans = IBM_Plex_Sans({
  variable: '--font-ibm-plex-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});
const plexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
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
    <html lang="en" className={`${plexSans.className} ${plexMono.className}`}>
      <body className="bg-base text-92 antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ModeProvider>
          <ChatUIProvider>
            <Boot>
              <main id="main-content" tabIndex={-1}>
                {children}
              </main>
              <CommandPalette />
              <HiddenTerminal />
            </Boot>
          </ChatUIProvider>
        </ModeProvider>
      </body>
    </html>
  );
}
