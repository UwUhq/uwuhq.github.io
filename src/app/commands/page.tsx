import type { Metadata } from 'next';
import { CommandExplorer } from '@/components/CommandExplorer';

export const metadata: Metadata = {
  title: 'Commands',
  description:
    'Browse and filter all 59 slash and prefix commands included in UwUhq (public release) across Utility, Moderator, Administrator, and Owner.',
};

export default function CommandsPage() {
  return <CommandExplorer />;
}
