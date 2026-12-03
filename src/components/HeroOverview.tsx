'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useDocs } from '@/context/DocsContext';

export function HeroOverview() {
  const { t } = useDocs();
  const quickRoutes = [
    { href: '/installation', title: t.sidebarInstall, desc: t.installDesc, tag: 'Guide' },
    { href: '/previews', title: t.sidebarPreviews, desc: t.previewsDesc, tag: 'Interactive UI' },
    { href: '/commands', title: t.sidebarCommands, desc: t.commandsDesc, tag: '59 Commands' },
    { href: '/antiraid', title: t.sidebarAntiraid, desc: t.antiraidDesc, tag: '26 Modules' },
    { href: '/tempvoice', title: t.sidebarTempvoice, desc: t.tempvoiceDesc, tag: '12 Controls' },
    { href: '/emojis', title: t.sidebarEmojis, desc: t.emojisDesc, tag: '67 PNG/GIF' },
  ];

  return (
    <section className="pb-4">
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
              Discord Bot
            </span>
            <span className="rounded bg-dc-surface border border-[var(--dc-border-subtle)] text-dc-text px-2.5 py-0.5 text-xs font-medium">
              Public Edition (MIT)
            </span>
            <span className="rounded bg-dc-surface border border-[var(--dc-border-subtle)] text-dc-text px-2.5 py-0.5 text-xs font-medium">
              discord.js v14
            </span>
            <span className="rounded bg-dc-surface border border-[var(--dc-border-subtle)] text-dc-text px-2.5 py-0.5 text-xs font-medium">
              Node.js 18+
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--dc-header-primary)] mb-2">
            UwUhq
          </h1>
          <p className="text-dc-text text-base max-w-2xl leading-relaxed">{t.heroSubtitle}</p>
        </div>
      </div>

      {/* Discord-embed styled story card */}
      <div className="rounded bg-dc-surface border border-[var(--dc-border-subtle)] border-l-4 border-l-dc-blurple p-4 sm:p-5 mb-6">
        <div className="font-semibold text-[var(--dc-header-primary)] text-sm mb-1.5">
          {t.storyTitle}
        </div>
        <p className="text-sm text-dc-text leading-relaxed">{t.storyBody}</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <Link
          href="/installation"
          className="inline-flex items-center justify-center rounded bg-dc-blurple hover:bg-dc-blurpleHover px-5 py-2.5 text-sm font-semibold text-white transition"
        >
          {t.ctaInstall}
        </Link>
        <Link
          href="/commands"
          className="inline-flex items-center justify-center rounded bg-[#4e5058] hover:bg-[#6d6f78] px-5 py-2.5 text-sm font-medium text-white transition"
        >
          {t.ctaCommands}
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-10">
        {[
          { value: '59', label: t.statCommands, href: '/commands' },
          { value: '26', label: t.statModules, href: '/antiraid' },
          { value: '10', label: t.statLanguages, href: '/localization' },
          { value: '67', label: t.statEmojis, href: '/emojis' },
        ].map((stat) => (
          <Link
            key={stat.href}
            href={stat.href}
            className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-4 hover:border-dc-blurple/60 transition"
          >
            <div className="text-2xl font-bold text-dc-blurpleSoft">{stat.value}</div>
            <div className="text-xs text-dc-muted mt-1">{stat.label}</div>
          </Link>
        ))}
      </div>

      {/* Route directory cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {quickRoutes.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-4 flex flex-col justify-between gap-3 hover:border-dc-blurple/60 transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-semibold text-sm text-[var(--dc-header-primary)] group-hover:text-dc-blurpleSoft transition">
                  # {item.title}
                </span>
                <span className="rounded bg-dc-lowest px-2 py-0.5 text-[10px] font-bold uppercase text-dc-muted">
                  {item.tag}
                </span>
              </div>
              <p className="text-xs text-dc-muted line-clamp-2">{item.desc}</p>
            </div>
            <div className="flex items-center gap-1 text-xs font-medium text-dc-blurpleSoft">
              <span>{item.href}/</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
