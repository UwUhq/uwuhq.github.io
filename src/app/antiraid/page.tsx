import type { Metadata } from 'next';
import { AntiRaidSection } from '@/components/AntiRaidAndFeatures';

export const metadata: Metadata = {
  title: 'Anti-Raid Modules',
  description:
    'Explore all 26 real-time anti-raid security modules, bypass hierarchies, automated sanctions, and permission lockdown.',
};

export default function AntiRaidPage() {
  return <AntiRaidSection />;
}
