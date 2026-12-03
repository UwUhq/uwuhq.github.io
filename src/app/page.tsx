'use client';

import { useState } from 'react';
import { LangCode, UI_TRANSLATIONS } from '@/i18n/uiTranslations';
import { Navbar } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';
import { HeroOverview } from '@/components/HeroOverview';
import { InstallGuide } from '@/components/InstallGuide';
import { DiscordPreviews } from '@/components/DiscordPreviews';
import { CommandExplorer } from '@/components/CommandExplorer';
import { AntiRaidAndFeatures } from '@/components/AntiRaidAndFeatures';

export default function HomePage() {
  const [lang, setLang] = useState<LangCode>('en');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-uwu-bg text-slate-100">
      <Navbar
        lang={lang}
        onLangChange={setLang}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        t={t}
      />

      <div className="pt-16 flex">
        <Sidebar t={t} isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

        <main className="flex-1 lg:ml-64 px-5 sm:px-8 lg:px-12 py-10 max-w-5xl">
          <HeroOverview t={t} />
          <InstallGuide t={t} />
          <DiscordPreviews lang={lang} t={t} />
          <CommandExplorer
            lang={lang}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            t={t}
          />
          <AntiRaidAndFeatures lang={lang} t={t} />

          <footer className="pt-8 border-t border-white/10 text-center text-xs text-slate-400">
            UwUhq Public · MIT License ·{' '}
            <a
              href="https://github.com/UwUhq/public"
              target="_blank"
              rel="noopener noreferrer"
              className="text-uwu-gold hover:underline"
            >
              github.com/UwUhq/public
            </a>
          </footer>
        </main>
      </div>
    </div>
  );
}
