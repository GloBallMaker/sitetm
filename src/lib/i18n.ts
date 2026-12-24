import type { Lang } from '@/data/content';

export const LANGS: Lang[] = ['uk', 'en'];

// Ukrainian lives at the site root, English under /en (same scheme as the old tmlaw.com.ua).
export function langFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'uk';
}

export function stripLang(pathname: string): string {
  if (pathname === '/en') return '/';
  if (pathname.startsWith('/en/')) return pathname.slice(3);
  return pathname;
}

export function localizePath(path: string, lang: Lang): string {
  if (lang === 'uk') return path;
  return path === '/' ? '/en' : `/en${path}`;
}
