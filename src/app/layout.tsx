import type { Metadata } from 'next';
import '@fontsource/noto-sans/400.css';
import '@fontsource/noto-sans/500.css';
import '@fontsource/noto-sans/600.css';
import '@fontsource/noto-sans/700.css';
import '@fontsource/noto-sans/800.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';
import './globals.css';
import { DocsProvider } from '@/context/DocsContext';
import { DocsShell } from '@/components/DocsShell';

export const metadata: Metadata = {
  title: {
    default: 'UwUhq — Documentation',
    template: '%s — UwUhq',
  },
  description:
    'Official documentation for UwUhq: Discord bot for server management, anti-raid security, moderation, and temporary voice channels, including its open-source public release.',
  icons: {
    icon: '/images/bot-avatar.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <DocsProvider>
          <DocsShell>{children}</DocsShell>
        </DocsProvider>
      </body>
    </html>
  );
}
