'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ExternalLink, Globe, Menu, Search } from 'lucide-react';
import { LANGUAGES, LangCode, UiStrings } from '@/i18n/uiTranslations';
import { normalizePathname } from '@/config/routes';
import type { DiscordThemeMode } from '@/context/DocsContext';

interface NavbarProps {
  lang: LangCode;
  onLangChange: (lang: LangCode) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onToggleMobileMenu: () => void;
  discordTheme: DiscordThemeMode;
  onThemeChange: (mode: DiscordThemeMode) => void;
  t: UiStrings;
}

export function Navbar({
  lang,
  onLangChange,
  searchQuery,
  onSearchChange,
  onToggleMobileMenu,
  discordTheme,
  onThemeChange,
  t,
}: NavbarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = normalizePathname(usePathname());

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-[var(--dc-border-subtle)] bg-dc-lowest/95 backdrop-blur-xl px-4 lg:px-6 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleMobileMenu}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface text-dc-text"
          aria-label="Toggle Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <Link href="/" className="flex items-center gap-2.5 font-bold text-base text-[var(--dc-header-primary)]">
          <img src="/images/bot-avatar.png" alt="UwUhq" className="w-8 h-8 rounded-full" />
          <span>UwUhq</span>
          <span className="hidden sm:inline-flex items-center rounded bg-dc-blurple/20 text-dc-blurpleSoft px-2 py-0.5 text-[11px] font-semibold">
            DOCS
          </span>
        </Link>
      </div>

      <div className="hidden md:flex flex-1 max-w-md relative items-center">
        <Search className="w-4 h-4 text-dc-muted absolute left-3 pointer-events-none" />
        <input
          ref={inputRef}
          type="search"
          value={searchQuery}
          onChange={(e) => {
            const val = e.target.value;
            onSearchChange(val);
            if (val.trim() && pathname !== '/commands') {
              router.push('/commands/');
            }
          }}
          placeholder={t.searchPlaceholder}
          className="w-full rounded-md border border-[var(--dc-border-subtle)] bg-dc-higher pl-9 pr-3 py-1.5 text-sm text-[var(--dc-header-primary)] placeholder:text-dc-muted focus:outline-none focus:border-dc-blurple transition"
        />
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden sm:inline-flex rounded-md border border-[var(--dc-border-subtle)] bg-dc-lower p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => onThemeChange('onyx')}
            className={`rounded px-2 py-1 font-medium transition ${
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
            className={`rounded px-2 py-1 font-medium transition ${
              discordTheme === 'ash'
                ? 'bg-dc-blurple text-white'
                : 'text-dc-muted hover:text-[var(--dc-header-primary)]'
            }`}
          >
            Ash
          </button>
        </div>

        <div className="relative flex items-center">
          <Globe className="w-4 h-4 text-dc-blurpleSoft absolute left-2.5 pointer-events-none" />
          <select
            aria-label="Language"
            value={lang}
            onChange={(e) => onLangChange(e.target.value as LangCode)}
            className="appearance-none rounded-md border border-[var(--dc-border-subtle)] bg-dc-lower pl-8 pr-6 py-1.5 text-xs font-semibold text-dc-text focus:outline-none focus:border-dc-blurple cursor-pointer"
          >
            {LANGUAGES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.flag} {item.code.toUpperCase()} — {item.label}
              </option>
            ))}
          </select>
        </div>

        <a
          href="https://discord.com/discovery/applications/1188644427724509334"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 rounded bg-[#4e5058] hover:bg-[#6d6f78] px-3 py-1.5 text-xs font-medium text-white transition"
        >
          <span>{t.navDiscovery}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <a
          href="https://github.com/UwUhq/Discord-Bot"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded bg-dc-blurple hover:bg-dc-blurpleHover px-3 py-1.5 text-xs font-semibold text-white transition"
        >
          <span>GitHub</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </header>
  );
}
