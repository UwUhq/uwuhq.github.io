import type { Metadata } from 'next';
import { DiscordPreviews } from '@/components/DiscordPreviews';

export const metadata: Metadata = {
  title: 'Discord Previews',
  description:
    'Interactive Discord previews for /panel, /help, and /tempvoc rendered with authentic Discord UI components.',
};

export default function PreviewsPage() {
  return <DiscordPreviews />;
}
