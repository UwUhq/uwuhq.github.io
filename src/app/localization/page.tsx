import type { Metadata } from 'next';
import { LocalizationSection } from '@/components/AntiRaidAndFeatures';

export const metadata: Metadata = {
  title: '10 Languages',
  description:
    'Built-in multi-language localization support across 10 languages in UwUhq Public.',
};

export default function LocalizationPage() {
  return <LocalizationSection />;
}
