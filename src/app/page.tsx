'use client';

import { useState } from 'react';
import { LangCode, UI_TRANSLATIONS } from '@/i18n/uiTranslations';
import { Navbar } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';
import { HeroOverview } from '@/components/HeroOverview';
import { InstallGuide } from '@/components/InstallGuide';
import { DiscordPreviews, DiscordThemeMode } from '@/components/DiscordPreviews';
import { CommandExplorer } from '@/components/CommandExplorer';
import { AntiRaidAndFeatures } from '@/components/AntiRaidAndFeatures';

export default function HomePage() {
  const [lang, setLang] = useState<LangCode>('en');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [discordTheme, setDiscordTheme] = useState<DiscordThemeMode>('onyx');

  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

  return (
    <div
      data-discord-theme={discordTheme}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-dc-primary text-dc-text transition-colors duration-200"
    >
      <Navbar
        lang={lang}
        onLangChange={setLang}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        discordTheme={discordTheme}
        onThemeChange={setDiscordTheme}
        t={t}
      />

      <div className="pt-16 flex">
        <Sidebar t={t} isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

        <main className="flex-1 lg:ml-64 px-5 sm:px-8 lg:px-12 py-10 max-w-5xl">
          <HeroOverview t={t} />
          <InstallGuide t={t} />
          <DiscordPreviews
            lang={lang}
            t={t}
            discordTheme={discordTheme}
            onThemeChange={setDiscordTheme}
          />
          <CommandExplorer
            lang={lang}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            t={t}
          />
          <AntiRaidAndFeatures lang={lang} t={t} />

          <footer className="pt-8 border-t border-[var(--dc-border-subtle)] text-center text-xs text-dc-muted">
            UwUhq Public · MIT License ·{' '}
            <a
              href="https://github.com/UwUhq/public"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dc-link hover:underline"
            >
              github.com/UwUhq/public
            </a>
          </footer>
        </main>
      </div>
    </div>
  );
}
