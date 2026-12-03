import type { Metadata } from 'next';
import { Noto_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { DocsProvider } from '@/context/DocsContext';
import { DocsShell } from '@/components/DocsShell';

const notoSans = Noto_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-noto',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: {
    default: 'UwUhq Public — Documentation',
    template: '%s — UwUhq Public',
  },
  description:
    'Official documentation for UwUhq Public: open-source Discord bot for server management, anti-raid security, moderation, and temporary voice channels.',
  icons: {
    icon: '/images/bot-avatar.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${notoSans.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        <DocsProvider>
          <DocsShell>{children}</DocsShell>
        </DocsProvider>
      </body>
    </html>
  );
}
