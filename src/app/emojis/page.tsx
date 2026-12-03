import type { Metadata } from 'next';
import { EmojisSection } from '@/components/InstallGuide';

export const metadata: Metadata = {
  title: 'Custom Emojis',
  description:
    'Setup guide for the 67 built-in PNG/GIF custom emojis using /setupemojis in application or server mode.',
};

export default function EmojisPage() {
  return <EmojisSection />;
}
