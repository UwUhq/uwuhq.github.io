import type { Metadata } from 'next';
import { TempVoiceSection } from '@/components/AntiRaidAndFeatures';

export const metadata: Metadata = {
  title: 'Temp Voice & Media',
  description:
    'Configure join-to-create temporary voice hubs, 12 interactive channel and member controls, server backups, and canvas media.',
};

export default function TempVoicePage() {
  return <TempVoiceSection />;
}
