import React, { createContext, useState, ReactNode, useEffect, useMemo } from 'react';
import { Language, LanguageContextType } from '../types';

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const getInitialLanguage = (): Language => {
  if (typeof window !== 'undefined') {
    // 1. Check for a stored language preference in localStorage
    const storedLang = localStorage.getItem('language') as Language;
    if (storedLang && Object.values(Language).includes(storedLang)) {
      return storedLang;
    }

    // 2. Check the browser's language setting
    const browserLang = navigator.language.split('-')[0];
    if (browserLang === Language.CY) {
      return Language.CY;
    }
  }

  // 3. Default to English
  return Language.EN;
};


export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    // Persist language choice to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', language);
    }
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
  }), [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
