import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'UwUhq Public — Documentation',
  description: 'Official documentation for UwUhq Public: open-source Discord bot for server management, anti-raid security, moderation, and temporary voice channels.',
  icons: {
    icon: '/images/bot-avatar.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-uwu-bg text-slate-100 antialiased">{children}</body>
    </html>
  );
}
