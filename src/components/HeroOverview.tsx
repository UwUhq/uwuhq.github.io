'use client';

import { UiStrings } from '@/i18n/uiTranslations';

export function HeroOverview({ t }: { t: UiStrings }) {
  return (
    <section id="overview" className="pb-12 border-b border-white/10">
      <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-7">
        <img
          src="/images/bot-avatar.png"
          alt="UwUhq Avatar"
          className="w-24 h-24 rounded-full shrink-0 shadow-[0_12px_32px_rgba(245,166,35,0.22)]"
        />
        <div>
          <div className="flex flex-wrap gap-2 mb-2.5">
            <span className="rounded-full bg-uwu-gold/15 text-uwu-gold px-3 py-0.5 text-xs font-semibold">
              MIT Open Source
            </span>
            <span className="rounded-full bg-white/10 text-slate-300 px-3 py-0.5 text-xs font-semibold">
              discord.js v14
            </span>
            <span className="rounded-full bg-white/10 text-slate-300 px-3 py-0.5 text-xs font-semibold">
              Node.js 18+
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            UwUhq Public
          </h1>
          <p className="text-slate-300 text-base max-w-2xl">{t.heroSubtitle}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-uwu-gold/30 bg-gradient-to-br from-uwu-gold/10 to-uwu-blurple/10 p-5 mb-6">
        <div className="font-bold text-uwu-gold mb-1.5">{t.storyTitle}</div>
        <p className="text-sm text-slate-200 leading-relaxed">{t.storyBody}</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <a
          href="#installation"
          className="inline-flex items-center justify-center rounded-xl bg-uwu-gold px-5 py-2.5 text-sm font-bold text-black hover:brightness-110 transition"
        >
          {t.ctaInstall}
        </a>
        <a
          href="#commands"
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-uwu-card px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-uwu-gold/50 transition"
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
            className="rounded-xl border border-white/10 bg-uwu-card p-4"
          >
            <div className="text-2xl font-extrabold text-uwu-gold">{stat.value}</div>
            <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
