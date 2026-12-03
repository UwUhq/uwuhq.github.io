'use client';

import { UiStrings } from '@/i18n/uiTranslations';

export function HeroOverview({ t }: { t: UiStrings }) {
  return (
    <section id="overview" className="pb-12 border-b border-[var(--dc-border-subtle)]">
      <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-7">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0">
          <img
            src="/images/bot-avatar.png"
            alt="UwUhq Avatar"
            className="w-full h-full rounded-full border-2 border-[var(--dc-border-subtle)] shadow-lg"
          />
          <span
            title="Online"
            className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-dc-green border-4 border-[var(--dc-bg-base-primary)]"
          />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="inline-flex items-center gap-1 rounded bg-dc-blurple px-2 py-0.5 text-[11px] font-bold text-white uppercase">
              <svg width="14" height="14" viewBox="0 0 16 15.2" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.4,11.17,4,8.62,5,7.26l2,1.53L10.64,4l1.36,1Z" fill="currentColor" />
              </svg>
              APP
            </span>
            <span className="rounded bg-dc-surface border border-[var(--dc-border-subtle)] text-dc-text px-2.5 py-0.5 text-xs font-medium">
              MIT Open Source
            </span>
            <span className="rounded bg-dc-surface border border-[var(--dc-border-subtle)] text-dc-text px-2.5 py-0.5 text-xs font-medium">
              discord.js v14
            </span>
            <span className="rounded bg-dc-surface border border-[var(--dc-border-subtle)] text-dc-text px-2.5 py-0.5 text-xs font-medium">
              Node.js 18+
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--dc-header-primary)] mb-2">
            UwUhq Public
          </h1>
          <p className="text-dc-text text-base max-w-2xl leading-relaxed">{t.heroSubtitle}</p>
        </div>
      </div>

      {/* Discord-embed styled notice */}
      <div className="rounded bg-dc-surface border border-[var(--dc-border-subtle)] border-l-4 border-l-dc-blurple p-4 sm:p-5 mb-6">
        <div className="font-semibold text-[var(--dc-header-primary)] text-sm mb-1.5">
          {t.storyTitle}
        </div>
        <p className="text-sm text-dc-text leading-relaxed">{t.storyBody}</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <a
          href="#installation"
          className="inline-flex items-center justify-center rounded bg-dc-blurple hover:bg-dc-blurpleHover px-5 py-2.5 text-sm font-semibold text-white transition"
        >
          {t.ctaInstall}
        </a>
        <a
          href="#commands"
          className="inline-flex items-center justify-center rounded bg-[#4e5058] hover:bg-[#6d6f78] px-5 py-2.5 text-sm font-medium text-white transition"
        >
          {t.ctaCommands}
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        {[
          { value: '59', label: t.statCommands },
          { value: '26', label: t.statModules },
          { value: '10', label: t.statLanguages },
          { value: '67', label: t.statEmojis },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-4"
          >
            <div className="text-2xl font-bold text-dc-blurpleSoft">{stat.value}</div>
            <div className="text-xs text-dc-muted mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
