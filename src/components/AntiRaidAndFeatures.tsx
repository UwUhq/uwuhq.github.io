'use client';

import botData from '@/data/botData.json';
import { LANGUAGES, LangCode, UiStrings } from '@/i18n/uiTranslations';

export function AntiRaidAndFeatures({ lang, t }: { lang: LangCode; t: UiStrings }) {
  return (
    <>
      <section id="antiraid" className="py-12 border-b border-[var(--dc-border-subtle)]">
        <h2 className="text-2xl font-bold text-[var(--dc-header-primary)] mb-2">
          {t.antiraidTitle}
        </h2>
        <p className="text-dc-muted mb-6 max-w-3xl">{t.antiraidDesc}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {botData.modules.map((mod) => (
            <div
              key={mod.id}
              className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-3.5 hover:border-dc-blurple/60 transition"
            >
              <div className="font-mono text-xs font-bold text-dc-blurpleSoft mb-1">{mod.id}</div>
              <div className="text-xs text-dc-text">
                {(mod.labels as Record<string, string>)[lang] || mod.labels.en}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="tempvoice" className="py-12 border-b border-[var(--dc-border-subtle)]">
        <h2 className="text-2xl font-bold text-[var(--dc-header-primary)] mb-2">
          {t.tempvoiceTitle}
        </h2>
        <p className="text-dc-muted mb-6 max-w-3xl">{t.tempvoiceDesc}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-5">
            <h3 className="font-semibold text-[var(--dc-header-primary)] mb-3">
              {t.channelControls}
            </h3>
            <div className="flex flex-wrap gap-2">
              {botData.tempVoice.channel.map((ctrl) => (
                <span
                  key={ctrl}
                  className="rounded border border-[var(--dc-border-subtle)] bg-dc-lowest px-3 py-1 font-mono text-xs text-dc-blurpleSoft"
                >
                  {ctrl}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-5">
            <h3 className="font-semibold text-[var(--dc-header-primary)] mb-3">
              {t.userControls}
            </h3>
            <div className="flex flex-wrap gap-2">
              {botData.tempVoice.user.map((ctrl) => (
                <span
                  key={ctrl}
                  className="rounded border border-[var(--dc-border-subtle)] bg-dc-lowest px-3 py-1 font-mono text-xs text-dc-blurpleSoft"
                >
                  {ctrl}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="architecture" className="py-12 border-b border-[var(--dc-border-subtle)]">
        <h2 className="text-2xl font-bold text-[var(--dc-header-primary)] mb-2">
          {t.archTitle}
        </h2>
        <p className="text-dc-muted mb-4 max-w-2xl">{t.archDesc}</p>
        <div className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-lowest p-4 overflow-x-auto">
          <pre className="font-mono text-xs text-dc-text leading-relaxed">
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
        <h2 className="text-2xl font-bold text-[var(--dc-header-primary)] mb-2">
          {t.i18nTitle}
        </h2>
        <p className="text-dc-muted mb-5 max-w-2xl">{t.i18nDesc}</p>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((item) => (
            <span
              key={item.code}
              className="rounded border border-[var(--dc-border-subtle)] bg-dc-surface px-3 py-1.5 text-sm font-medium text-dc-text"
            >
              {item.flag} {item.label} ({item.code.toUpperCase()})
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
