import type { Metadata } from 'next';
import { InstallSection } from '@/components/InstallGuide';

export const metadata: Metadata = {
  title: 'Installation',
  description:
    'Step-by-step installation guide to self-host UwUhq (public open-source release) using Node.js 18+ or Docker Compose.',
};

export default function InstallationPage() {
  return <InstallSection />;
}
