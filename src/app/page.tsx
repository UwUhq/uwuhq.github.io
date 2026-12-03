import type { Metadata } from 'next';
import { HeroOverview } from '@/components/HeroOverview';

export const metadata: Metadata = {
  title: 'UwUhq — Documentation',
  description:
    'Official UwUhq documentation covering server management, anti-raid security, moderation, temporary voice channels, and the public open-source release.',
};

export default function HomePage() {
  return <HeroOverview />;
}
