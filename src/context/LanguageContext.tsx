import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Language, BilingualText } from '../data/weddingData';
import { TRANSLATIONS, type TranslationStrings } from '../data/translations';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: TranslationStrings;
  pick: (value: BilingualText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Marathi is the mandatory default language
  const [lang, setLangState] = useState<Language>('mr');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'mr' ? 'en' : 'mr'));
  }, []);

  const pick = useCallback(
    (value: BilingualText) => value[lang],
    [lang],
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: TRANSLATIONS[lang],
        pick,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
