'use client';

import botData from '@/data/botData.json';
import { useDocs } from '@/context/DocsContext';
import { LANGUAGES } from '@/i18n/uiTranslations';

export function AntiRaidSection() {
  const { lang, t } = useDocs();

  return (
    <section>
      <h1 className="text-3xl font-extrabold text-[var(--dc-header-primary)] mb-2">
        {t.antiraidTitle}
      </h1>
      <p className="text-dc-muted mb-6 max-w-3xl">{t.antiraidDesc}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {(botData.modules as any[]).map((mod) => (
          <div
            key={mod.id}
            className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-3.5 hover:border-dc-blurple/60 transition"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-mono text-xs font-bold text-dc-blurpleSoft">{mod.id}</span>
              <span className="rounded bg-dc-lowest px-1.5 py-0.5 font-mono text-[10px] text-dc-muted">
                {mod.defaultType || 'DERANK'}
              </span>
            </div>
            <div className="text-xs text-dc-text">
              {(mod.labels as Record<string, string>)[lang] || mod.labels.en}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TempVoiceSection() {
  const { t } = useDocs();

  return (
    <section>
      <h1 className="text-3xl font-extrabold text-[var(--dc-header-primary)] mb-2">
        {t.tempvoiceTitle}
      </h1>
      <p className="text-dc-muted mb-6 max-w-3xl">{t.tempvoiceDesc}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-5">
          <h2 className="font-semibold text-[var(--dc-header-primary)] mb-3">
            {t.channelControls}
          </h2>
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
          <h2 className="font-semibold text-[var(--dc-header-primary)] mb-3">
            {t.userControls}
          </h2>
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
  );
}

export function ArchitectureSection() {
  const { t } = useDocs();

  return (
    <section>
      <h1 className="text-3xl font-extrabold text-[var(--dc-header-primary)] mb-2">
        {t.archTitle}
      </h1>
      <p className="text-dc-muted mb-4 max-w-2xl">{t.archDesc}</p>
      <div className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-lowest p-4 overflow-x-auto">
        <pre className="font-mono text-xs text-dc-text leading-relaxed">
          <code>{`Discord-Bot/               # Public open-source release of UwUhq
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
  );
}

export function LocalizationSection() {
  const { lang, setLang, t } = useDocs();

  return (
    <section>
      <h1 className="text-3xl font-extrabold text-[var(--dc-header-primary)] mb-2">
        {t.i18nTitle}
      </h1>
      <p className="text-dc-muted mb-6 max-w-2xl">{t.i18nDesc}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {LANGUAGES.map((item) => {
          const active = item.code === lang;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => setLang(item.code)}
              className={`rounded-lg border p-3.5 text-left transition ${
                active
                  ? 'border-dc-blurple bg-dc-blurple/15 text-[var(--dc-header-primary)]'
                  : 'border-[var(--dc-border-subtle)] bg-dc-surface text-dc-text hover:border-dc-blurple/60'
              }`}
            >
              <div className="text-lg mb-1">{item.flag}</div>
              <div className="text-sm font-semibold">{item.label}</div>
              <div className="font-mono text-[11px] text-dc-muted">{item.code.toUpperCase()}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
