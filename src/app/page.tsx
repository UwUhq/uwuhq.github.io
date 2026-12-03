import type { Metadata } from 'next';
import { HeroOverview } from '@/components/HeroOverview';

export const metadata: Metadata = {
  title: 'Overview',
  description:
    'UwUhq Public documentation overview: open-source Discord bot for server management, anti-raid protection, moderation, and temporary voice channels.',
};

export default function HomePage() {
  return <HeroOverview />;
}
