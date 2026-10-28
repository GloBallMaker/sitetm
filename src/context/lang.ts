import { createContext, useContext } from 'react';
import type { Lang } from '@/data/content';

export interface LanguageContextValue {
  lang: Lang;
  t: (uk: string, en: string) => string;
  // Prefixes an unlocalized path ("/team") for the current language ("/en/team").
  lp: (path: string) => string;
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
