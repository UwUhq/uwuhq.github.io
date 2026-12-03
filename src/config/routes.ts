import { UiStrings } from '@/i18n/uiTranslations';

export interface DocRoute {
  href: string;
  group: 'start' | 'features' | 'dev';
  labelKey: keyof UiStrings;
  badge?: string;
}

export const DOC_ROUTES: DocRoute[] = [
  { href: '/', group: 'start', labelKey: 'sidebarOverview' },
  { href: '/installation', group: 'start', labelKey: 'sidebarInstall' },
  { href: '/emojis', group: 'start', labelKey: 'sidebarEmojis', badge: '67' },
  { href: '/previews', group: 'features', labelKey: 'sidebarPreviews', badge: 'LIVE' },
  { href: '/commands', group: 'features', labelKey: 'sidebarCommands', badge: '59' },
  { href: '/antiraid', group: 'features', labelKey: 'sidebarAntiraid', badge: '26' },
  { href: '/tempvoice', group: 'features', labelKey: 'sidebarTempvoice', badge: '12' },
  { href: '/architecture', group: 'dev', labelKey: 'sidebarArch' },
  { href: '/localization', group: 'dev', labelKey: 'sidebarI18n', badge: 'i18n' },
];

export function normalizePathname(pathname: string | null): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export const EMOJI_ASSETS: string[] = [
  'add_create.png',
  'arrow_left.png',
  'arrow_right.png',
  'auto_delete.png',
  'automod_shield.png',
  'backup_auto.png',
  'backup_auto_on.png',
  'backup_manual.png',
  'border_frame.png',
  'bypass_active.png',
  'bypass_inactive.png',
  'channel_icon.png',
  'color_palette.png',
  'config_logs.png',
  'copy_duplicate.png',
  'delete_trash.png',
  'duration_clock.png',
  'edit_pencil.png',
  'embed_card.png',
  'example_preview.png',
  'ignored_channels.png',
  'image_picture.png',
  'included_list.png',
  'load_setup.png',
  'loading_spinner.gif',
  'logs_disabled.png',
  'logs_enabled.png',
  'max_limit.png',
  'message_chat.png',
  'module_disabled.png',
  'module_enabled.png',
  'move_down.png',
  'move_left.png',
  'move_right.png',
  'move_up.png',
  'page_first.png',
  'page_last.png',
  'page_next.png',
  'page_prev.png',
  'permission_disabled.png',
  'permission_enabled.png',
  'permission_lock.png',
  'prefix_tag.png',
  'react_active.png',
  'react_inactive.png',
  'remove_minus.png',
  'rename_tag.png',
  'reset_action.png',
  'return_back.png',
  'role_badge.png',
  'row_next.png',
  'sanction_active.png',
  'sanction_inactive.png',
  'search_info.png',
  'send_paperplane.png',
  'settings_gear.png',
  'shape_rounded.png',
  'slash_command.png',
  'state_disabled.png',
  'state_enabled.png',
  'text_edit.png',
  'thread_channel.png',
  'timer_interval.png',
  'user_independent.png',
  'variable_brackets.png',
  'voice_channel.png',
  'webhook_hook.png',
];
