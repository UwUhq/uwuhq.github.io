'use client';

import { useState } from 'react';
import { EMOJI_ASSETS } from '@/config/routes';
import { useDocs } from '@/context/DocsContext';
import { CodeBlock } from './CodeBlock';

export function InstallSection() {
  const { t } = useDocs();
  const [runtime, setRuntime] = useState<'node' | 'docker'>('node');

  return (
    <section>
      <h1 className="text-3xl font-extrabold text-[var(--dc-header-primary)] mb-2">
        {t.installTitle}
      </h1>
      <p className="text-dc-muted mb-6 max-w-2xl">{t.installDesc}</p>

      <div className="inline-flex rounded-lg border border-[var(--dc-border-subtle)] bg-dc-lowest p-1 mb-6">
        <button
          type="button"
          onClick={() => setRuntime('node')}
          className={`rounded-md px-4 py-1.5 text-xs font-semibold transition ${
            runtime === 'node'
              ? 'bg-dc-blurple text-white'
              : 'text-dc-muted hover:text-[var(--dc-header-primary)]'
          }`}
        >
          Node.js 18+
        </button>
        <button
          type="button"
          onClick={() => setRuntime('docker')}
          className={`rounded-md px-4 py-1.5 text-xs font-semibold transition ${
            runtime === 'docker'
              ? 'bg-dc-blurple text-white'
              : 'text-dc-muted hover:text-[var(--dc-header-primary)]'
          }`}
        >
          Docker Compose
        </button>
      </div>

      <div className="space-y-4">
        <div className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-5">
          <h2 className="font-semibold text-[var(--dc-header-primary)] mb-1.5">{t.step1Title}</h2>
          <p className="text-sm text-dc-text mb-3">{t.step1Desc}</p>
          <div className="flex flex-wrap gap-2">
            {['Presence Intent', 'Server Members Intent', 'Message Content Intent'].map((intent) => (
              <span
                key={intent}
                className="rounded border border-dc-green/40 bg-dc-green/15 px-3 py-1 text-xs font-semibold text-emerald-300"
              >
                ✓ {intent}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-5">
          <h2 className="font-semibold text-[var(--dc-header-primary)] mb-1.5">{t.step2Title}</h2>
          <CodeBlock
            code={
              runtime === 'node'
                ? 'git clone https://github.com/UwUhq/Discord-Bot.git\ncd Discord-Bot\nnpm install'
                : 'git clone https://github.com/UwUhq/Discord-Bot.git\ncd Discord-Bot'
            }
            copyLabel={t.copy}
            copiedLabel={t.copied}
          />
        </div>

        <div className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-5">
          <h2 className="font-semibold text-[var(--dc-header-primary)] mb-1.5">{t.step3Title}</h2>
          <CodeBlock
            code={'cp .env.example .env\n# Set DISCORD_TOKEN=your_bot_token_here'}
            copyLabel={t.copy}
            copiedLabel={t.copied}
          />
        </div>

        <div className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-5">
          <h2 className="font-semibold text-[var(--dc-header-primary)] mb-1.5">{t.step4Title}</h2>
          <CodeBlock
            code={runtime === 'node' ? 'npm test\nnpm start' : 'docker compose up -d --build'}
            copyLabel={t.copy}
            copiedLabel={t.copied}
          />
        </div>
      </div>
    </section>
  );
}

export function EmojisSection() {
  const { t } = useDocs();

  return (
    <section>
      <h1 className="text-3xl font-extrabold text-[var(--dc-header-primary)] mb-2">
        {t.emojisTitle}
      </h1>
      <p className="text-dc-muted mb-6 max-w-2xl">{t.emojisDesc}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="rounded-lg border border-[var(--dc-border-subtle)] border-l-4 border-l-dc-blurple bg-dc-surface p-5">
          <span className="inline-block rounded bg-dc-blurple/20 text-dc-blurpleSoft px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-2">
            {t.recommended}
          </span>
          <h2 className="font-mono text-sm font-bold text-[var(--dc-header-primary)] mb-2">
            /setupemojis target:application
          </h2>
          <p className="text-sm text-dc-text">
            2,000 free Application Emoji slots, works globally across all servers without requiring server boosts.
          </p>
        </div>
        <div className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-5">
          <span className="inline-block rounded bg-dc-lowest text-dc-muted px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-2">
            Guild
          </span>
          <h2 className="font-mono text-sm font-bold text-[var(--dc-header-primary)] mb-2">
            /setupemojis target:server
          </h2>
          <p className="text-sm text-dc-text">
            Uploads the 67 PNG/GIF icons onto your current server (requires Manage Emojis &amp; Stickers).
          </p>
        </div>
      </div>

      <h2 className="text-lg font-bold text-[var(--dc-header-primary)] mb-3">
        assets/emojis/ ({EMOJI_ASSETS.length})
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
        {EMOJI_ASSETS.map((file) => (
          <div
            key={file}
            className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-3 flex flex-col items-center gap-2 text-center hover:border-dc-blurple/60 transition"
          >
            <img src={`/emojis/${file}`} alt={file} className="w-7 h-7 object-contain" />
            <span className="font-mono text-[10px] text-dc-muted break-all leading-tight">
              {file.replace(/\.(png|gif)$/, '')}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
