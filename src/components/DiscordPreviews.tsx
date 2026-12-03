'use client';

import { useEffect, useRef, useState } from 'react';
import botData from '@/data/botData.json';
import { LangCode, UiStrings } from '@/i18n/uiTranslations';

export type DiscordThemeMode = 'onyx' | 'ash';

interface DiscordPreviewsProps {
  lang: LangCode;
  t: UiStrings;
  discordTheme: DiscordThemeMode;
  onThemeChange: (mode: DiscordThemeMode) => void;
}

interface SelectOption {
  value: string;
  label: string;
  emoji?: string;
}

function VerifiedTickSvg() {
  return (
    <svg
      className="discord-application-tag-verified"
      aria-label="Verified App"
      width="16"
      height="16"
      viewBox="0 0 16 15.2"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M7.4,11.17,4,8.62,5,7.26l2,1.53L10.64,4l1.36,1Z" fill="currentColor" />
    </svg>
  );
}

function ChannelHashSvg({ className = 'discord-channel-icon' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.99 3.16A1 1 0 1 0 9 2.84L8.15 8H4a1 1 0 0 0 0 2h3.82l-.67 4H3a1 1 0 1 0 0 2h3.82l-.8 4.84a1 1 0 0 0 1.97.32L8.85 16h4.97l-.8 4.84a1 1 0 0 0 1.97.32l.86-5.16H20a1 1 0 1 0 0-2h-3.82l.67-4H21a1 1 0 1 0 0-2h-3.82l.8-4.84a1 1 0 1 0-1.97-.32L15.15 8h-4.97l.8-4.84ZM14.15 14l.67-4H9.85l-.67 4h4.97Z"
      />
    </svg>
  );
}

function CommandSlashSvg() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path
        fill="currentColor"
        d="M2.06 7.61c-.25.95.31 1.92 1.26 2.18l4.3 1.15c.94.25 1.91-.31 2.17-1.26l1.15-4.3c.25-.94-.31-1.91-1.26-2.17l-4.3-1.15c-.94-.25-1.91.31-2.17 1.26l-1.15 4.3ZM12.98 7.87a2 2 0 0 0 1.75 2.95H20a2 2 0 0 0 1.76-2.95l-2.63-4.83a2 2 0 0 0-3.51 0l-2.63 4.83ZM5.86 13.27a.89.89 0 0 1 1.28 0l.75.77a.9.9 0 0 0 .54.26l1.06.12c.5.06.85.52.8 1.02l-.13 1.08c-.02.2.03.42.14.6l.56.92c.27.43.14 1-.28 1.26l-.9.58a.92.92 0 0 0-.37.48l-.36 1.02a.9.9 0 0 1-1.15.57l-1-.36a.89.89 0 0 0-.6 0l-1 .36a.9.9 0 0 1-1.15-.57l-.36-1.02a.92.92 0 0 0-.37-.48l-.9-.58a.93.93 0 0 1-.28-1.26l.56-.93c.11-.17.16-.38.14-.59l-.12-1.08c-.06-.5.3-.96.8-1.02l1.05-.12a.9.9 0 0 0 .54-.26l.75-.77ZM18.52 13.71a1.1 1.1 0 0 0-2.04 0l-.46 1.24c-.19.5-.57.88-1.07 1.07l-1.24.46a1.1 1.1 0 0 0 0 2.04l1.24.46c.5.19.88.57 1.07 1.07l.46 1.24c.35.95 1.7.95 2.04 0l.46-1.24c.19-.5.57-.88 1.07-1.07l1.24-.46a1.1 1.1 0 0 0 0-2.04l-1.24-.46a1.8 1.8 0 0 1-1.07-1.07l-.46-1.24Z"
      />
    </svg>
  );
}

function CommandReplySvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className="text-[#949ba4] ml-1.5 shrink-0">
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5 3C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3H5ZM16.8995 8.41419L15.4853 6.99998L7 15.4853L8.41421 16.8995L16.8995 8.41419Z"
      />
    </svg>
  );
}

function ExpandMoreSvg({ rotated }: { rotated: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      className={`text-[#b5bac1] shrink-0 transition-transform duration-150 ${
        rotated ? '-rotate-180' : ''
      }`}
    >
      <path
        fill="currentColor"
        d="M5.3 9.3a1 1 0 0 1 1.4 0l5.3 5.29 5.3-5.3a1 1 0 1 1 1.4 1.42l-6 6a1 1 0 0 1-1.4 0l-6-6a1 1 0 0 1 0-1.42Z"
      />
    </svg>
  );
}

function DiscordCheckSvg() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" className="shrink-0">
      <circle cx="12" cy="12" r="10" fill="#5865f2" />
      <path
        d="M8.5 12.2l2.3 2.3 4.8-5.1"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function EphemeralEyeSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" className="text-[#949ba4] shrink-0">
      <path
        fill="currentColor"
        d="M12 5C6.48 5 2 12 2 12s4.48 7 10 7 10-7 10-7-4.48-7-10-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"
      />
    </svg>
  );
}

function DiscordSelectMenu({
  placeholder,
  options,
  selectedValues,
  multi = false,
  onSelect,
}: {
  placeholder: string;
  options: SelectOption[];
  selectedValues: string[];
  multi?: boolean;
  onSelect: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const activeSingle = !multi
    ? options.find((opt) => selectedValues.includes(opt.value))
    : null;

  const displayLabel = multi
    ? selectedValues.length > 0
      ? options
          .filter((o) => selectedValues.includes(o.value))
          .map((o) => o.label.split(' (')[0])
          .join(', ')
      : placeholder
    : activeSingle?.label || placeholder;

  return (
    <div ref={rootRef} className="relative w-full max-w-[420px]">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="discord-select-menu"
      >
        <span className="flex items-center gap-2 min-w-0">
          {activeSingle?.emoji && (
            <img src={activeSingle.emoji} alt="" className="w-[18px] h-[18px] object-contain shrink-0" />
          )}
          <span
            className={`truncate ${
              activeSingle || (multi && selectedValues.length > 0)
                ? 'text-[#f2f3f5]'
                : 'text-[#949ba4]'
            }`}
          >
            {displayLabel}
          </span>
        </span>
        <ExpandMoreSvg rotated={open} />
      </button>

      {open && (
        <div className="discord-select-dropdown absolute left-0 right-0">
          {options.map((opt) => {
            const isSelected = selectedValues.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                data-selected={isSelected}
                onClick={() => {
                  onSelect(opt.value);
                  if (!multi) setOpen(false);
                }}
                className="discord-select-option"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {opt.emoji && (
                    <img src={opt.emoji} alt="" className="w-[18px] h-[18px] object-contain shrink-0" />
                  )}
                  <span className="truncate">{opt.label}</span>
                </span>
                {isSelected && <DiscordCheckSvg />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function formatDurationShort(ms: number): string {
  const sec = Math.round(ms / 1000);
  if (sec < 60) return `${sec}s`;
  const min = Math.round(sec / 60);
  if (min < 60) return `${min}m`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr}h`;
  return `${Math.round(hr / 24)}d`;
}

function CssLine({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="discord-hljs-selector">{label}</span>
      <span>: </span>
      <span className="discord-hljs-attr">{value}</span>
    </div>
  );
}

export function DiscordPreviews({ lang, t, discordTheme, onThemeChange }: DiscordPreviewsProps) {
  const [activeTab, setActiveTab] = useState<'panel' | 'help' | 'tempvoc'>('panel');

  // /panel interactive state
  const [selectedModule, setSelectedModule] = useState<string>('antiban');
  const [moduleState, setModuleState] = useState<boolean>(true);
  const [permLock, setPermLock] = useState<boolean>(true);
  const [logsEnabled, setLogsEnabled] = useState<boolean>(true);
  const [automodState, setAutomodState] = useState<boolean>(false);
  const [sanction, setSanction] = useState<string>('DERANK');
  const [reactAction, setReactAction] = useState<string>('UNBAN');
  const [bypasses, setBypasses] = useState<string[]>(['OWNERLIST', 'WHITELIST']);
  const [maxCount, setMaxCount] = useState<number>(5);
  const [intervalMs, setIntervalMs] = useState<number>(600000);

  // /help interactive state
  const [helpCatIndex, setHelpCatIndex] = useState<number>(0);
  const [slashMode, setSlashMode] = useState<boolean>(true);

  // /tempvoc interactive state
  const [tempView, setTempView] = useState<'creator' | 'admin'>('creator');
  const [ephemeralText, setEphemeralText] = useState<string | null>(null);

  const locale = (botData.botLocales as Record<string, any>)[lang] || botData.botLocales.en;
  const activeMod =
    (botData.modules as any[]).find((m) => m.id === selectedModule) || botData.modules[0];

  const helpCats = ['utility', 'moderator', 'administrator', 'owner'] as const;
  const activeHelpCat = helpCats[helpCatIndex];
  const allCatCommands = botData.commands.filter((c) => c.category === activeHelpCat);
  const visibleHelpCommands = allCatCommands.slice(0, 6);

  const handleModuleChange = (modId: string) => {
    const mod = (botData.modules as any[]).find((m) => m.id === modId) || botData.modules[0];
    setSelectedModule(modId);
    setSanction(mod.defaultType || 'DERANK');
    setReactAction(mod.react || 'NONE');
    setIntervalMs(mod.time || 600000);
    setMaxCount(mod.count || 3);
  };

  const toggleBypass = (b: string) => {
    setBypasses((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));
  };

  const formatFieldLabel = (template: string) => template.split(':')[0] || template;

  const moduleOptions: SelectOption[] = (botData.modules as any[]).map((m) => ({
    value: m.id,
    label: (m.labels as Record<string, string>)[lang] || m.labels.en || m.id,
    emoji:
      m.id === selectedModule && !moduleState
        ? '/emojis/module_disabled.png'
        : '/emojis/module_enabled.png',
  }));

  const sanctionOptions: SelectOption[] = (activeMod.sanctions || ['NONE', 'BAN', 'KICK', 'DERANK']).map(
    (s: string) => ({
      value: s,
      label: locale.panelSanction?.[s] || s,
    })
  );

  const actionOptions: SelectOption[] = (activeMod.actions || []).map((a: string) => ({
    value: a,
    label:
      a === 'NONE'
        ? locale.noneLabel || 'None'
        : `${locale.panelAction?.[a] || a} ${
            activeMod.destined ? locale.panelAction?.[activeMod.destined] || '' : ''
          }`.trim(),
  }));

  const bypassOptions: SelectOption[] = ['OWNERLIST', 'WHITELIST', 'INDEPENDENT'].map((b) => ({
    value: b,
    label: (locale.panelSanction?.[b] || b).replace('<count>', b === 'OWNERLIST' ? '1' : b === 'WHITELIST' ? '2' : '0'),
  }));

  const tempChannelOptions: SelectOption[] = [
    { value: 'block', label: locale.tempvocMenuChannel?.lock || 'Lock the channel' },
    { value: 'unblock', label: locale.tempvocMenuChannel?.unlock || 'Unlock the channel' },
    { value: 'private', label: locale.tempvocMenuChannel?.private || 'Make the channel private' },
    { value: 'public', label: locale.tempvocMenuChannel?.public || 'Make the channel public' },
    { value: 'rename', label: locale.tempvocMenuChannel?.rename || 'Rename the channel' },
    { value: 'delete', label: locale.tempvocMenuChannel?.delete || 'Delete the channel' },
  ];

  const tempUserOptions: SelectOption[] = [
    { value: 'claim', label: locale.tempvocMenuUser?.claim || 'Claim ownership' },
    { value: 'transfer', label: locale.tempvocMenuUser?.transfer || 'Transfer ownership' },
    { value: 'limit', label: locale.tempvocMenuUser?.limit || 'Member limit' },
    { value: 'add', label: locale.tempvocMenuUser?.add || 'Allow a member to join' },
    { value: 'remove', label: locale.tempvocMenuUser?.remove || 'Prevent a member to join' },
    { value: 'disconnect', label: locale.tempvocMenuUser?.disconnect || 'Disconnect a member' },
  ];

  const handleTempSelect = (actionVal: string) => {
    const replies = locale.tempvocConfig?.creatorReply || {};
    const msgMap: Record<string, string> = {
      block: replies.block || 'The channel is now locked.',
      unblock: replies.unblock || 'The channel is now unlocked.',
      private: replies.private || 'The channel is now invisible.',
      public: replies.public || 'The channel is now visible.',
      rename: `${replies.name || 'Temporary channel renamed to'} \`🕙 UwUhq Lounge\``,
      delete: 'Temporary voice channel deleted.',
      claim: `@originels ${replies.claim || 'is now the owner of the channel.'}`,
      transfer: `@member ${replies.transfer || 'is now the owner of the channel.'}`,
      limit: `${replies.limit || 'Member limit set to'} \`5\``,
      add: `@member ${replies.add || 'is allowed to join.'}`,
      remove: `@member ${replies.remove || 'is not allowed to join.'}`,
      disconnect: `@member ${replies.disconnect || 'has been disconnected.'}`,
    };
    setEphemeralText(msgMap[actionVal] || 'Updated temporary voice channel settings.');
  };

  const channelTitle =
    activeTab === 'panel' ? 'anti-raid' : activeTab === 'help' ? 'commands' : 'temp-voice';

  return (
    <section id="previews" className="py-12 border-b border-[var(--dc-border-subtle)]">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <h2 className="text-2xl font-bold text-[var(--dc-header-primary)] mb-1.5">
            {t.previewsTitle}
          </h2>
          <p className="text-dc-muted text-sm max-w-2xl">{t.previewsDesc}</p>
        </div>

        <div className="inline-flex items-center rounded-lg border border-[var(--dc-border-subtle)] bg-dc-lowest p-1 text-xs">
          <button
            type="button"
            onClick={() => onThemeChange('onyx')}
            className={`rounded-md px-3 py-1 font-medium transition ${
              discordTheme === 'onyx'
                ? 'bg-dc-blurple text-white'
                : 'text-dc-muted hover:text-[var(--dc-header-primary)]'
            }`}
          >
            Onyx
          </button>
          <button
            type="button"
            onClick={() => onThemeChange('ash')}
            className={`rounded-md px-3 py-1 font-medium transition ${
              discordTheme === 'ash'
                ? 'bg-dc-blurple text-white'
                : 'text-dc-muted hover:text-[var(--dc-header-primary)]'
            }`}
          >
            Ash
          </button>
        </div>
      </div>

      {/* Command Tabs */}
      <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--dc-border-subtle)] bg-dc-lowest p-1 mb-4">
        {(['panel', 'help', 'tempvoc'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              setActiveTab(tab);
              setEphemeralText(null);
            }}
            className={`rounded-lg px-4 py-1.5 font-mono text-xs font-semibold transition ${
              activeTab === tab
                ? 'bg-dc-blurple text-white'
                : 'text-dc-muted hover:text-[var(--dc-header-primary)] hover:bg-[var(--dc-mod-hover)]'
            }`}
          >
            /{tab}
          </button>
        ))}
      </div>

      {/* Authentic Discord Client Window */}
      <div className="discord-messages rounded-xl overflow-hidden shadow-2xl">
        {/* Channel Header */}
        <div className="discord-channel-header justify-between gap-2">
          <div className="flex items-center min-w-0">
            <ChannelHashSvg />
            <span className="font-semibold text-[15px] text-[var(--dc-header-primary)] truncate">
              {channelTitle}
            </span>
            <span className="hidden sm:inline-block mx-3 h-4 w-[1px] bg-[var(--dc-border-subtle)]" />
            <span className="hidden sm:inline-block text-xs text-dc-muted truncate">
              UwUhq Public · Interactive Live Preview ({discordTheme === 'onyx' ? 'Onyx' : 'Ash'})
            </span>
          </div>
          {activeTab === 'tempvoc' && (
            <div className="inline-flex rounded bg-dc-lowest p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => {
                  setTempView('creator');
                  setEphemeralText(null);
                }}
                className={`rounded px-2.5 py-0.5 font-medium transition ${
                  tempView === 'creator' ? 'bg-dc-blurple text-white' : 'text-dc-muted'
                }`}
              >
                Panel
              </button>
              <button
                type="button"
                onClick={() => {
                  setTempView('admin');
                  setEphemeralText(null);
                }}
                className={`rounded px-2.5 py-0.5 font-medium transition ${
                  tempView === 'admin' ? 'bg-dc-blurple text-white' : 'text-dc-muted'
                }`}
              >
                Setup
              </button>
            </div>
          )}
        </div>

        {/* Message Container */}
        <div className="discord-message pt-3 pb-5">
          {/* Interaction / Slash Command Reply Line */}
          <div className="discord-reply">
            <img src="/images/bot-avatar.png" alt="" className="discord-replied-message-avatar" />
            <span className="discord-replied-username">@originels</span>
            <span className="discord-slash-command-name">
              <CommandSlashSvg />
              <span>{activeTab}</span>
            </span>
            <CommandReplySvg />
          </div>

          <div className="flex items-start">
            <img src="/images/bot-avatar.png" alt="UwUhq" className="discord-author-avatar" />

            <div className="flex-1 min-w-0">
              {/* Author & Verified APP Badge */}
              <div className="flex items-center flex-wrap gap-1 mb-0.5">
                <span className="discord-author-username">UwUhq</span>
                <span className="discord-application-tag">
                  <VerifiedTickSvg />
                  <span>APP</span>
                </span>
                <span className="discord-message-timestamp">Today at 08:00</span>
              </div>

              {/* ===================== /PANEL TAB ===================== */}
              {activeTab === 'panel' && (
                <div className="space-y-2.5">
                  <div className="discord-embed">
                    <div className="discord-embed-wrapper">
                      <div className="discord-embed-title">
                        ・{locale.panelModule?.[selectedModule] || selectedModule}
                      </div>

                      {/* Field 1: Setting */}
                      <div className="mt-2.5">
                        <div className="discord-embed-field-title">
                          {locale.panelEmbed?.settingName || '・Setting'}
                        </div>
                        <div className="discord-code-block">
                          <CssLine
                            label={formatFieldLabel(locale.panelFields?.state || 'State')}
                            value={moduleState ? '✅' : '❌'}
                          />
                          {activeMod.hasPermission && (
                            <CssLine
                              label={formatFieldLabel(locale.panelFields?.permission || 'Permission')}
                              value={permLock ? '🔒' : '🔓'}
                            />
                          )}
                          {activeMod.hasAutomod && (
                            <CssLine
                              label={formatFieldLabel(locale.panelFields?.automod || 'Automod')}
                              value={automodState ? '✅' : '❌'}
                            />
                          )}
                          <div>
                            <span className="discord-hljs-selector">
                              {formatFieldLabel(locale.panelFields?.action || 'Action')}
                            </span>
                            <span>:</span>
                            {reactAction !== 'NONE' && activeMod.actions && (
                              <div className="text-[#dbdee1]">
                                {'   ・ '}
                                {`${locale.panelAction?.[reactAction] || reactAction} ${
                                  activeMod.destined ? locale.panelAction?.[activeMod.destined] || '' : ''
                                }`.trim()}
                              </div>
                            )}
                            {sanction !== 'NONE' && (
                              <div className="text-[#dbdee1]">
                                {'   ・ '}
                                {locale.panelSanction?.[sanction] || sanction}
                              </div>
                            )}
                            {sanction === 'NONE' && (!activeMod.actions || reactAction === 'NONE') && (
                              <div className="text-[#dbdee1]">
                                {'   ・ '}
                                {locale.panelSanction?.NONE || 'None'}
                              </div>
                            )}
                          </div>
                          <div>
                            <span className="discord-hljs-selector">
                              {formatFieldLabel(locale.panelFields?.allow || 'Allowed')}
                            </span>
                            <span>:</span>
                            {bypasses.length > 0 ? (
                              bypasses.map((b) => (
                                <div key={b} className="text-[#dbdee1]">
                                  {'   ・ '}
                                  {(locale.panelSanction?.[b] || b).replace(
                                    '<count>',
                                    b === 'OWNERLIST' ? '1' : b === 'WHITELIST' ? '2' : '0'
                                  )}
                                </div>
                              ))
                            ) : (
                              <div className="text-[#dbdee1]">
                                {'   ・ '}
                                {locale.panelCount?.owner || 'Server Owner'} ({locale.idLabel || 'Id'}: 9842104821)
                              </div>
                            )}
                          </div>
                          {activeMod.time && (
                            <CssLine
                              label={formatFieldLabel(locale.panelFields?.time || 'Interval')}
                              value={formatDurationShort(intervalMs)}
                            />
                          )}
                          {activeMod.hasIgnored && (
                            <CssLine
                              label={formatFieldLabel(locale.panelFields?.ignored || 'Ignored')}
                              value={`2 ${locale.panelCount?.channel || 'channel'}${
                                locale.panelCount?.channels || 's'
                              }`}
                            />
                          )}
                          {activeMod.count && (
                            <CssLine
                              label={locale.panelCount?.[selectedModule] || 'Limit'}
                              value={String(maxCount)}
                            />
                          )}
                        </div>
                      </div>

                      {/* Field 2: Logs */}
                      <div className="mt-2.5">
                        <div className="discord-embed-field-title">
                          {locale.panelEmbed?.logsName || '・Logs'}
                        </div>
                        <div className="discord-code-block">
                          {logsEnabled ? (
                            <span className="discord-hljs-string">
                              #{locale.panelEmbed?.channelNameMap?.[selectedModule] || selectedModule} ({locale.idLabel || 'Id'}: 1284920148921)
                            </span>
                          ) : (
                            <span className="discord-hljs-symbol">
                              {locale.panelEmbed?.notConfigured || 'Not Configured'}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Real UwUhq Status Bar Attachment */}
                      <img
                        src={moduleState ? '/images/status-bar-green.jpg' : '/images/status-bar-red.jpg'}
                        alt="Status bar"
                        className="w-full h-[10px] object-cover rounded-[4px] mt-3"
                      />
                    </div>
                  </div>

                  {/* Interactive Discord Select Menus */}
                  <div className="space-y-2">
                    <DiscordSelectMenu
                      placeholder={locale.panelComponents?.modulePlaceholder || 'Select a module'}
                      options={moduleOptions}
                      selectedValues={[selectedModule]}
                      onSelect={handleModuleChange}
                    />
                    <DiscordSelectMenu
                      placeholder={locale.panelComponents?.sanctionsPlaceholder || 'Select a sanction'}
                      options={sanctionOptions}
                      selectedValues={[sanction]}
                      onSelect={(val) => setSanction(val)}
                    />
                    {actionOptions.length > 0 && (
                      <DiscordSelectMenu
                        placeholder={locale.panelComponents?.actionsPlaceholder || 'Select an action'}
                        options={actionOptions}
                        selectedValues={[reactAction]}
                        onSelect={(val) => setReactAction(val)}
                      />
                    )}
                    <DiscordSelectMenu
                      placeholder={locale.panelComponents?.bypassPlaceholder || 'Authorized user(s)'}
                      options={bypassOptions}
                      selectedValues={bypasses}
                      multi
                      onSelect={toggleBypass}
                    />
                  </div>

                  {/* Interactive Discord Action Row Buttons */}
                  <div className="discord-action-row">
                    <button
                      type="button"
                      onClick={() => setModuleState(!moduleState)}
                      className="discord-button discord-button-secondary"
                    >
                      <img
                        src={moduleState ? '/emojis/state_enabled.png' : '/emojis/state_disabled.png'}
                        alt=""
                        className="w-[18px] h-[18px] object-contain"
                      />
                      <span>
                        {moduleState
                          ? locale.panelStateBtn?.disable || 'Disable'
                          : locale.panelStateBtn?.enable || 'Enable'}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={!activeMod.hasPermission}
                      onClick={() => activeMod.hasPermission && setPermLock(!permLock)}
                      className={`discord-button discord-button-secondary ${
                        !activeMod.hasPermission ? 'discord-button-disabled' : ''
                      }`}
                    >
                      <img
                        src={permLock ? '/emojis/permission_enabled.png' : '/emojis/permission_disabled.png'}
                        alt=""
                        className="w-[18px] h-[18px] object-contain"
                      />
                      <span>{locale.panelPermBtn || 'Permission'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setLogsEnabled(!logsEnabled)}
                      className="discord-button discord-button-secondary"
                    >
                      <img
                        src={logsEnabled ? '/emojis/logs_enabled.png' : '/emojis/logs_disabled.png'}
                        alt=""
                        className="w-[18px] h-[18px] object-contain"
                      />
                      <span>{locale.panelLogsBtn || 'Logs'}</span>
                    </button>

                    {logsEnabled && (
                      <button
                        type="button"
                        onClick={() =>
                          setEphemeralText(
                            `Log channel set to #${
                              locale.panelEmbed?.channelNameMap?.[selectedModule] || selectedModule
                            }`
                          )
                        }
                        className="discord-button discord-button-primary"
                      >
                        <img
                          src="/emojis/logs_disabled.png"
                          alt=""
                          className="w-[18px] h-[18px] object-contain"
                        />
                        <span>{locale.panelComponents?.channelLabel || 'Channel'}</span>
                      </button>
                    )}

                    {activeMod.hasAutomod && (
                      <button
                        type="button"
                        onClick={() => setAutomodState(!automodState)}
                        className={`discord-button ${
                          automodState ? 'discord-button-success' : 'discord-button-secondary'
                        }`}
                      >
                        <img
                          src="/emojis/automod_shield.png"
                          alt=""
                          className="w-[18px] h-[18px] object-contain"
                        />
                        <span>{locale.panelComponents?.automodLabel || 'Automod'}</span>
                      </button>
                    )}

                    {activeMod.time && (
                      <button
                        type="button"
                        onClick={() =>
                          setIntervalMs((v) => (v === 600000 ? 60000 : v === 60000 ? 3000 : 600000))
                        }
                        className="discord-button discord-button-secondary"
                      >
                        <img
                          src="/emojis/timer_interval.png"
                          alt=""
                          className="w-[18px] h-[18px] object-contain"
                        />
                        <span>{locale.panelComponents?.timeLabel || 'Interval'}</span>
                      </button>
                    )}

                    {activeMod.count && (
                      <button
                        type="button"
                        onClick={() => setMaxCount((c) => (c >= 10 ? 3 : c + 2))}
                        className="discord-button discord-button-secondary"
                      >
                        <img
                          src="/emojis/max_limit.png"
                          alt=""
                          className="w-[18px] h-[18px] object-contain"
                        />
                        <span>{locale.panelComponents?.countLabel || 'Maximum'}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* ===================== /HELP TAB ===================== */}
              {activeTab === 'help' && (
                <div className="space-y-2.5">
                  <div className="discord-embed">
                    <div className="discord-embed-wrapper">
                      <div className="discord-embed-title">
                        ・{locale.helpCategories?.[activeHelpCat] || activeHelpCat} (
                        {allCatCommands.length})
                      </div>

                      <p className="text-[13px] text-[#dbdee1] mt-2 mb-3 leading-[1.35]">
                        {locale.helpEmbed?.description?.replace(/\[\`?(\[?\.\.\.\]|<[^>]+>)\`?\]\([^)]+\)/g, '$1') ||
                          'Parameters in [...] are required, <...> are optional.'}{' '}
                        <code className="rounded bg-[var(--dc-code-bg)] px-1 py-0.5 font-mono text-[12px]">
                          -help &lt;command&gt;
                        </code>
                      </p>

                      <div className="space-y-2.5">
                        {visibleHelpCommands.map((cmd) => (
                          <div key={cmd.name}>
                            <div className="flex items-center flex-wrap gap-1.5 text-[14px]">
                              <span className="text-[#dbdee1]">・</span>
                              {slashMode ? (
                                <span className="discord-slash-command-name font-semibold text-[13px]">
                                  /{cmd.name}
                                </span>
                              ) : (
                                <code className="rounded bg-[var(--dc-code-bg)] px-1.5 py-0.5 font-mono text-[12px] font-semibold text-[#f2f3f5]">
                                  -{cmd.name}
                                </code>
                              )}
                              {cmd.options?.slice(0, 2).map((opt: any) => (
                                <code
                                  key={opt.name}
                                  className="rounded bg-[var(--dc-code-bg)] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#b5bac1]"
                                >
                                  {opt.required ? `[${opt.name}]` : `<${opt.name}>`}
                                </code>
                              ))}
                            </div>
                            <span className="discord-subscript mt-0.5">
                              <strong className="font-semibold text-[#b5bac1]">
                                ┖ {(cmd.descriptions as Record<string, string>)[lang] || cmd.descriptions.en}
                              </strong>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Exact help.js Button Row */}
                  <div className="discord-action-row">
                    <button
                      type="button"
                      onClick={() => setHelpCatIndex((i) => (i - 1 + helpCats.length) % helpCats.length)}
                      className="discord-button discord-button-secondary"
                      aria-label="Previous category"
                    >
                      <img src="/emojis/page_prev.png" alt="Prev" className="w-[18px] h-[18px] object-contain" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlashMode((v) => !v)}
                      className={`discord-button ${
                        slashMode ? 'discord-button-primary' : 'discord-button-secondary'
                      }`}
                      aria-label="Toggle slash commands"
                    >
                      <img src="/emojis/slash_command.png" alt="" className="w-[18px] h-[18px] object-contain" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setHelpCatIndex((i) => (i + 1) % helpCats.length)}
                      className="discord-button discord-button-secondary"
                      aria-label="Next category"
                    >
                      <img src="/emojis/page_next.png" alt="Next" className="w-[18px] h-[18px] object-contain" />
                    </button>
                    <span className="text-xs font-medium text-dc-muted ml-1">
                      {helpCatIndex + 1} / {helpCats.length} ·{' '}
                      {locale.helpCategories?.[activeHelpCat] || activeHelpCat}
                    </span>
                  </div>
                </div>
              )}

              {/* ===================== /TEMPVOC TAB ===================== */}
              {activeTab === 'tempvoc' && (
                <div className="space-y-2.5">
                  {tempView === 'creator' ? (
                    <>
                      <div className="discord-embed">
                        <div className="discord-embed-wrapper">
                          <div className="discord-code-block mb-2">
                            <span className="discord-hljs-ansi-blue">
                              {locale.tempvocEmbed?.description ||
                                'You can restrict or manage access to your temporary voice channel.'}
                            </span>
                          </div>
                          <div className="discord-code-block">
                            <CssLine
                              label={locale.tempvocEmbed?.fields?.value?.creator || 'Owner'}
                              value={`originels (${locale.idLabel || 'Id'}: 9842104821)`}
                            />
                          </div>
                          <img
                            src="/images/embed-banner.png"
                            alt="Embed banner"
                            className="w-full h-[6px] object-cover rounded-[4px] mt-3"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <DiscordSelectMenu
                          placeholder={locale.tempvocMenuChannel?.placeholder || 'Manage the channel'}
                          options={tempChannelOptions}
                          selectedValues={[]}
                          onSelect={handleTempSelect}
                        />
                        <DiscordSelectMenu
                          placeholder={locale.tempvocMenuUser?.placeholder || 'Manage members'}
                          options={tempUserOptions}
                          selectedValues={[]}
                          onSelect={handleTempSelect}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="discord-embed">
                        <div className="discord-embed-wrapper">
                          <div className="discord-embed-field-title">・🕙{'{MemberName}'}</div>
                          <div className="discord-code-block">
                            <CssLine
                              label={locale.tempvocConfig?.fields?.state || 'State'}
                              value="✅"
                            />
                            <CssLine
                              label={locale.tempvocConfig?.fields?.parent || 'Category'}
                              value={`🔊 Temp Voice (${locale.idLabel || 'Id'}: 1284920148001)`}
                            />
                            <CssLine
                              label={locale.tempvocConfig?.fields?.channel || 'Channel'}
                              value={`➕ Create Voice (${locale.idLabel || 'Id'}: 1284920148002)`}
                            />
                            <CssLine
                              label={locale.tempvocConfig?.fields?.name || 'Channel names'}
                              value="🕙{MemberName}"
                            />
                            <CssLine
                              label={locale.tempvocConfig?.fields?.limit || 'Member limit'}
                              value={`∞ ${locale.tempvocConfig?.fields?.member || 'member(s)'}`}
                            />
                            <CssLine
                              label={locale.tempvocConfig?.fields?.move || 'Move members'}
                              value="✅"
                            />
                            <CssLine
                              label={locale.tempvocConfig?.fields?.manage || 'Manage permissions'}
                              value="✅"
                            />
                          </div>
                          <img
                            src="/images/embed-banner.png"
                            alt="Embed banner"
                            className="w-full h-[6px] object-cover rounded-[4px] mt-3"
                          />
                        </div>
                      </div>

                      <div className="discord-action-row">
                        <button
                          type="button"
                          onClick={() => setEphemeralText('State toggled cleanly.')}
                          className="discord-button discord-button-secondary"
                        >
                          <img src="/emojis/state_enabled.png" alt="" className="w-[18px] h-[18px]" />
                          <span>{locale.panelStateBtn?.disable || 'Disable'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEphemeralText('Channel name variable updated to 🕙{MemberName}.')}
                          className="discord-button discord-button-secondary"
                        >
                          <img src="/emojis/rename_tag.png" alt="" className="w-[18px] h-[18px]" />
                          <span>{locale.tempvocConfig?.fields?.name || 'Name'}</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Simulated Discord Ephemeral Interaction Response */}
        {ephemeralText && (
          <div className="discord-message discord-message-ephemeral py-3 border-t border-[var(--dc-border-subtle)]">
            <div className="flex items-start">
              <img src="/images/bot-avatar.png" alt="UwUhq" className="discord-author-avatar" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 mb-0.5">
                  <span className="discord-author-username">UwUhq</span>
                  <span className="discord-application-tag">
                    <VerifiedTickSvg />
                    <span>APP</span>
                  </span>
                  <span className="discord-message-timestamp">Just now</span>
                </div>
                <div className="discord-embed">
                  <div className="discord-embed-wrapper py-2.5 px-3">
                    <span className="text-[13px] text-[#dbdee1]">
                      ✅ {ephemeralText}
                    </span>
                  </div>
                </div>
                <div className="discord-ephemeral-footer">
                  <EphemeralEyeSvg />
                  <span>Only you can see this</span>
                  <span>·</span>
                  <button
                    type="button"
                    onClick={() => setEphemeralText(null)}
                    className="discord-ephemeral-dismiss"
                  >
                    Dismiss message
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
