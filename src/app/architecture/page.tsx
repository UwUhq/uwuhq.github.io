import type { Metadata } from 'next';
import { ArchitectureSection } from '@/components/AntiRaidAndFeatures';

export const metadata: Metadata = {
  title: 'Architecture',
  description:
    'Overview of the UwUhq Discord bot source tree, core services, builders, anti-raid modules, and native Node.js test suite.',
};

export default function ArchitecturePage() {
  return <ArchitectureSection />;
}
