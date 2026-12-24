import { useEffect, useMemo, ReactNode } from 'react';
import type { Lang } from '@/data/content';
import { LanguageContext } from '@/context/lang';
import { localizePath } from '@/lib/i18n';

export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      t: (uk: string, en: string) => (lang === 'uk' ? uk : en),
      lp: (path: string) => localizePath(path, lang),
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
