'use client';

import botData from '@/data/botData.json';
import { LANGUAGES, LangCode, UiStrings } from '@/i18n/uiTranslations';

export function AntiRaidAndFeatures({ lang, t }: { lang: LangCode; t: UiStrings }) {
  return (
    <>
      <section id="antiraid" className="py-12 border-b border-white/10">
        <h2 className="text-2xl font-bold text-white mb-2">{t.antiraidTitle}</h2>
        <p className="text-slate-400 mb-6 max-w-3xl">{t.antiraidDesc}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {botData.modules.map((mod) => (
            <div
              key={mod.id}
              className="rounded-xl border border-white/10 bg-uwu-card p-3.5 hover:border-uwu-gold/40 transition"
            >
              <div className="font-mono text-xs font-bold text-uwu-gold mb-1">{mod.id}</div>
              <div className="text-xs text-slate-300">
                {(mod.labels as Record<string, string>)[lang] || mod.labels.en}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="tempvoice" className="py-12 border-b border-white/10">
        <h2 className="text-2xl font-bold text-white mb-2">{t.tempvoiceTitle}</h2>
        <p className="text-slate-400 mb-6 max-w-3xl">{t.tempvoiceDesc}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-uwu-card p-5">
            <h3 className="font-semibold text-white mb-3">{t.channelControls}</h3>
            <div className="flex flex-wrap gap-2">
              {botData.tempVoice.channel.map((ctrl) => (
                <span
                  key={ctrl}
                  className="rounded-lg border border-white/10 bg-uwu-surface px-3 py-1 font-mono text-xs text-amber-200"
                >
                  {ctrl}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-uwu-card p-5">
            <h3 className="font-semibold text-white mb-3">{t.userControls}</h3>
            <div className="flex flex-wrap gap-2">
              {botData.tempVoice.user.map((ctrl) => (
                <span
                  key={ctrl}
                  className="rounded-lg border border-white/10 bg-uwu-surface px-3 py-1 font-mono text-xs text-amber-200"
                >
                  {ctrl}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="architecture" className="py-12 border-b border-white/10">
        <h2 className="text-2xl font-bold text-white mb-2">{t.archTitle}</h2>
        <p className="text-slate-400 mb-4 max-w-2xl">{t.archDesc}</p>
        <div className="rounded-xl border border-white/10 bg-[#080a0f] p-4 overflow-x-auto">
          <pre className="font-mono text-xs text-slate-200 leading-relaxed">
            <code>{`UwUhq-Public/
├── index.js                 # Entry point: .env, DatabaseService, BotClient, CommandRegistry
├── assets/
│   ├── emojis/              # 67 PNG/GIF custom emoji assets + manifest.json
│   └── images/              # Bot avatar, welcome background & status bars
├── config/                  # config.json, emojis.json, changelog.json
├── locales/                 # 10 per-language JSON bundles + meta.json
├── tests/bot.test.js        # Native Node.js unit & schema integrity tests
└── src/
    ├── api/                 # FiveMClient, RobloxClient
    ├── builders/            # BuildService, PanelBuilders, MediaBuilders, BackupBuilder, TempVoiceBuilder
    ├── commands/            # 59 commands (utility, moderator, administrator, owner)
    ├── core/                # BotClient, CommandRegistry, EventRegistry, SlashCommandSync
    ├── events/              # Discord event handlers
    ├── modules/             # 27 anti-raid, anti-spam, anti-link & blacklist listeners
    ├── services/            # DatabaseService, LocaleService, EmojiService, AntiRaidService, CommandService, SchemaService, ErrorService, VersionService
    └── temp-voice/          # 12 interactive temporary voice sub-commands`}</code>
          </pre>
        </div>
      </section>

      <section id="localization" className="py-12">
        <h2 className="text-2xl font-bold text-white mb-2">{t.i18nTitle}</h2>
        <p className="text-slate-400 mb-5 max-w-2xl">{t.i18nDesc}</p>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((item) => (
            <span
              key={item.code}
              className="rounded-lg border border-white/10 bg-uwu-card px-3 py-1.5 text-sm font-medium text-slate-200"
            >
              {item.flag} {item.label} ({item.code.toUpperCase()})
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
