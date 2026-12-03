'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { LangCode, UI_TRANSLATIONS, UiStrings } from '@/i18n/uiTranslations';

export type DiscordThemeMode = 'onyx' | 'ash';

interface DocsContextValue {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  discordTheme: DiscordThemeMode;
  setDiscordTheme: (mode: DiscordThemeMode) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  t: UiStrings;
}

const DocsContext = createContext<DocsContextValue | null>(null);

export function DocsProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>('en');
  const [discordTheme, setDiscordThemeState] = useState<DiscordThemeMode>('onyx');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('uwuhq-lang') as LangCode | null;
      if (savedLang && UI_TRANSLATIONS[savedLang]) {
        setLangState(savedLang);
      }
      const savedTheme = localStorage.getItem('uwuhq-theme') as DiscordThemeMode | null;
      if (savedTheme === 'onyx' || savedTheme === 'ash') {
        setDiscordThemeState(savedTheme);
      }
    } catch {}
  }, []);

  const setLang = (next: LangCode) => {
    setLangState(next);
    try {
      localStorage.setItem('uwuhq-lang', next);
    } catch {}
  };

  const setDiscordTheme = (next: DiscordThemeMode) => {
    setDiscordThemeState(next);
    try {
      localStorage.setItem('uwuhq-theme', next);
    } catch {}
  };

  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

  return (
    <DocsContext.Provider
      value={{
        lang,
        setLang,
        discordTheme,
        setDiscordTheme,
        searchQuery,
        setSearchQuery,
        mobileMenuOpen,
        setMobileMenuOpen,
        t,
      }}
    >
      {children}
    </DocsContext.Provider>
  );
}

export function useDocs(): DocsContextValue {
  const ctx = useContext(DocsContext);
  if (!ctx) {
    throw new Error('useDocs must be used within DocsProvider');
  }
  return ctx;
}
