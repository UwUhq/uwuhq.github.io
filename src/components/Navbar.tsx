'use client';

import { useEffect, useRef } from 'react';
import { ExternalLink, Globe, Menu, Search } from 'lucide-react';
import { LANGUAGES, LangCode, UiStrings } from '@/i18n/uiTranslations';

interface NavbarProps {
  lang: LangCode;
  onLangChange: (lang: LangCode) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onToggleMobileMenu: () => void;
  t: UiStrings;
}

export function Navbar({
  lang,
  onLangChange,
  searchQuery,
  onSearchChange,
  onToggleMobileMenu,
  t,
}: NavbarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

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
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-white/10 bg-uwu-bg/85 backdrop-blur-xl px-4 lg:px-6 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleMobileMenu}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-uwu-surface text-slate-200"
          aria-label="Toggle Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <a href="#overview" className="flex items-center gap-2.5 font-bold text-base">
          <img src="/images/bot-avatar.png" alt="UwUhq" className="w-8 h-8 rounded-full" />
          <span>UwUhq</span>
          <span className="hidden sm:inline-block text-xs font-semibold text-uwu-gold bg-uwu-gold/15 px-2.5 py-0.5 rounded-full">
            Public Docs
          </span>
        </a>
      </div>

      <div className="hidden md:flex flex-1 max-w-md relative items-center">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
        <input
          ref={inputRef}
          type="search"
          value={searchQuery}
          onChange={(e) => {
            onSearchChange(e.target.value);
            if (e.target.value.trim()) {
              document.getElementById('commands')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          placeholder={t.searchPlaceholder}
          className="w-full rounded-lg border border-white/10 bg-uwu-surface pl-9 pr-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-uwu-gold"
        />
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex items-center">
          <Globe className="w-4 h-4 text-uwu-gold absolute left-2.5 pointer-events-none" />
          <select
            aria-label="Language"
            value={lang}
            onChange={(e) => onLangChange(e.target.value as LangCode)}
            className="appearance-none rounded-lg border border-white/10 bg-uwu-surface pl-8 pr-7 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none focus:border-uwu-gold cursor-pointer"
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
          className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-uwu-surface px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-uwu-gold/50 transition"
        >
          <span>{t.navDiscovery}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <a
          href="https://github.com/UwUhq/public"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-uwu-gold px-3 py-1.5 text-xs font-bold text-black hover:brightness-110 transition"
        >
          <span>GitHub</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </header>
  );
}
