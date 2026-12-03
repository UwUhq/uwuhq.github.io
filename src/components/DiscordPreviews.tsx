'use client';

import { useState } from 'react';
import botData from '@/data/botData.json';
import { LangCode, UiStrings } from '@/i18n/uiTranslations';

interface DiscordPreviewsProps {
  lang: LangCode;
  t: UiStrings;
}

export function DiscordPreviews({ lang, t }: DiscordPreviewsProps) {
  const [activeTab, setActiveTab] = useState<'panel' | 'help' | 'tempvoc'>('panel');

  const [selectedModule, setSelectedModule] = useState<string>('antiban');
  const [moduleState, setModuleState] = useState<boolean>(true);
  const [permLock, setPermLock] = useState<boolean>(true);
  const [logsEnabled, setLogsEnabled] = useState<boolean>(true);
  const [sanction, setSanction] = useState<string>('DERANK');

  const [helpCatIndex, setHelpCatIndex] = useState<number>(0);
  const [slashMode, setSlashMode] = useState<boolean>(true);

  const [tempAction, setTempAction] = useState<string>('rename');

  const locale = (botData.botLocales as Record<string, any>)[lang] || botData.botLocales.en;
  const helpCats = ['utility', 'moderator', 'administrator', 'owner'] as const;
  const activeHelpCat = helpCats[helpCatIndex];
  const helpCommands = botData.commands.filter((c) => c.category === activeHelpCat).slice(0, 6);

  return (
    <section id="previews" className="py-12 border-b border-white/10">
      <h2 className="text-2xl font-bold text-white mb-2">{t.previewsTitle}</h2>
      <p className="text-slate-400 mb-6 max-w-2xl">{t.previewsDesc}</p>

      <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-uwu-surface p-1.5 mb-5">
        {(['panel', 'help', 'tempvoc'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-lg px-4 py-1.5 font-mono text-xs font-semibold transition ${
              activeTab === tab
                ? 'bg-uwu-gold text-black'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            /{tab}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#313338] p-4 sm:p-6 shadow-2xl">
        <div className="flex items-start gap-3.5">
          <img
            src="/images/bot-avatar.png"
            alt="UwUhq"
            className="w-10 h-10 rounded-full shrink-0 mt-0.5"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-semibold text-white text-sm">UwUhq</span>
              <span className="rounded bg-[#5865f2] px-1.5 py-0.5 text-[10px] font-bold text-white leading-none">
                APP
              </span>
              <span className="text-xs text-[#949ba4]">Today at 08:00</span>
            </div>

            {activeTab === 'panel' && (
              <div className="space-y-3 max-w-xl">
                <div className="rounded-lg bg-[#2b2d31] border-l-4 border-[#2f3136] p-4">
                  <div className="font-bold text-white text-sm mb-2">
                    ・{locale.panelModule?.[selectedModule] || selectedModule}
                  </div>
                  <div className="rounded bg-[#1e1f22] p-3 font-mono text-xs text-slate-200 space-y-1 mb-3">
                    <div>State: {moduleState ? '✅ Enabled' : '❌ Disabled'}</div>
                    <div>Permissions Lock: {permLock ? '✅ Enabled' : '❌ Disabled'}</div>
                    <div>Logs: {logsEnabled ? '✅ #antiraid-logs' : '❌ Disabled'}</div>
                    <div>Sanction: {sanction}</div>
                  </div>
                  <img
                    src={moduleState ? '/images/status-bar-green.jpg' : '/images/status-bar-red.jpg'}
                    alt="Status bar"
                    className="w-full h-2.5 object-cover rounded"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <select
                    value={selectedModule}
                    onChange={(e) => setSelectedModule(e.target.value)}
                    className="rounded bg-[#1e1f22] border border-white/10 px-3 py-1.5 text-xs text-slate-200 outline-none"
                  >
                    {botData.modules.map((m) => (
                      <option key={m.id} value={m.id}>
                        {(m.labels as Record<string, string>)[lang] || m.id}
                      </option>
                    ))}
                  </select>

                  <select
                    value={sanction}
                    onChange={(e) => setSanction(e.target.value)}
                    className="rounded bg-[#1e1f22] border border-white/10 px-3 py-1.5 text-xs text-slate-200 outline-none"
                  >
                    {['NONE', 'WARN', 'TIMEOUT', 'KICK', 'BAN', 'DERANK'].map((s) => (
                      <option key={s} value={s}>
                        Sanction: {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setModuleState(!moduleState)}
                    className="inline-flex items-center gap-1.5 rounded bg-[#4e5058] hover:bg-[#6d6f78] px-3 py-1.5 text-xs font-medium text-white transition"
                  >
                    <img
                      src={moduleState ? '/emojis/state_enabled.png' : '/emojis/state_disabled.png'}
                      alt=""
                      className="w-4 h-4"
                    />
                    <span>
                      {moduleState
                        ? locale.panelStateBtn?.disable || 'Disable'
                        : locale.panelStateBtn?.enable || 'Enable'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPermLock(!permLock)}
                    className="inline-flex items-center gap-1.5 rounded bg-[#4e5058] hover:bg-[#6d6f78] px-3 py-1.5 text-xs font-medium text-white transition"
                  >
                    <img
                      src={permLock ? '/emojis/permission_enabled.png' : '/emojis/permission_disabled.png'}
                      alt=""
                      className="w-4 h-4"
                    />
                    <span>{locale.panelPermBtn || 'Permissions'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLogsEnabled(!logsEnabled)}
                    className="inline-flex items-center gap-1.5 rounded bg-[#4e5058] hover:bg-[#6d6f78] px-3 py-1.5 text-xs font-medium text-white transition"
                  >
                    <img
                      src={logsEnabled ? '/emojis/logs_enabled.png' : '/emojis/logs_disabled.png'}
                      alt=""
                      className="w-4 h-4"
                    />
                    <span>{locale.panelLogsBtn || 'Logs'}</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'help' && (
              <div className="space-y-3 max-w-xl">
                <div className="rounded-lg bg-[#2b2d31] border-l-4 border-uwu-gold p-4">
                  <div className="font-bold text-white text-sm mb-2">
                    ・{locale.helpCategories?.[activeHelpCat] || activeHelpCat} (
                    {botData.commands.filter((c) => c.category === activeHelpCat).length})
                  </div>
                  <div className="space-y-2 text-xs text-slate-200">
                    {helpCommands.map((cmd) => (
                      <div key={cmd.name}>
                        <div className="font-mono font-semibold text-[#ffd180]">
                          ・{slashMode ? `/${cmd.name}` : `!${cmd.name}`}
                        </div>
                        <div className="text-[#b5bac1] pl-3">
                          ┖ {(cmd.descriptions as Record<string, string>)[lang] || cmd.descriptions.en}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setHelpCatIndex((i) => (i - 1 + helpCats.length) % helpCats.length)}
                    className="inline-flex items-center justify-center rounded bg-[#4e5058] hover:bg-[#6d6f78] p-2 transition"
                    aria-label="Previous category"
                  >
                    <img src="/emojis/page_prev.png" alt="Prev" className="w-4 h-4" />
                  </button>
                  <span className="rounded bg-[#1e1f22] px-3 py-1.5 text-xs font-semibold text-slate-300">
                    {helpCatIndex + 1}/{helpCats.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setHelpCatIndex((i) => (i + 1) % helpCats.length)}
                    className="inline-flex items-center justify-center rounded bg-[#4e5058] hover:bg-[#6d6f78] p-2 transition"
                    aria-label="Next category"
                  >
                    <img src="/emojis/page_next.png" alt="Next" className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlashMode(!slashMode)}
                    className="inline-flex items-center gap-1.5 rounded bg-[#5865f2] hover:bg-[#4752c4] px-3 py-1.5 text-xs font-semibold text-white transition"
                  >
                    <img src="/emojis/slash_command.png" alt="" className="w-4 h-4" />
                    <span>{slashMode ? 'Slash (/cmd)' : 'Prefix (!cmd)'}</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'tempvoc' && (
              <div className="space-y-3 max-w-xl">
                <div className="rounded-lg bg-[#2b2d31] border-l-4 border-uwu-gold p-4">
                  <div className="font-bold text-white text-sm mb-2">
                    ・🔊 Temporary Voice Control Panel
                  </div>
                  <p className="text-xs text-[#b5bac1] mb-3">
                    Selected control: <code className="text-uwu-gold">{tempAction}</code> — Manage your personal voice channel without typing commands.
                  </p>
                  <img
                    src="/images/embed-banner.png"
                    alt="Embed banner"
                    className="w-full h-2 rounded object-cover"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'rename', icon: 'rename_tag.png' },
                    { id: 'limit', icon: 'max_limit.png' },
                    { id: 'private', icon: 'permission_lock.png' },
                    { id: 'public', icon: 'permission_disabled.png' },
                    { id: 'claim', icon: 'voice_channel.png' },
                    { id: 'disconnect', icon: 'delete_trash.png' },
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setTempAction(btn.id)}
                      className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium text-white transition ${
                        tempAction === btn.id ? 'bg-[#5865f2]' : 'bg-[#4e5058] hover:bg-[#6d6f78]'
                      }`}
                    >
                      <img src={`/emojis/${btn.icon}`} alt="" className="w-4 h-4" />
                      <span>{btn.id}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
