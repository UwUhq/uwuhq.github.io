'use client';

import { useDocs } from '@/context/DocsContext';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { PagePager } from './PagePager';

export function DocsShell({ children }: { children: React.ReactNode }) {
  const {
    lang,
    setLang,
    discordTheme,
    setDiscordTheme,
    searchQuery,
    setSearchQuery,
    mobileMenuOpen,
    setMobileMenuOpen,
    t,
  } = useDocs();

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
        <Sidebar
          t={t}
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 lg:ml-64 px-5 sm:px-8 lg:px-12 py-10 max-w-5xl min-w-0">
          {children}

          <PagePager />

          <footer className="mt-8 pt-6 border-t border-[var(--dc-border-subtle)] text-center text-xs text-dc-muted">
            UwUhq · Public Edition (MIT) ·{' '}
            <a
              href="https://github.com/UwUhq/Discord-Bot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dc-link hover:underline"
            >
              github.com/UwUhq/Discord-Bot
            </a>
          </footer>
        </main>
      </div>
    </div>
  );
}
