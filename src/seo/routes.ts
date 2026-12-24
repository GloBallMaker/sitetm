import type { Lang } from '@/data/content';
import { practices } from '@/data/content';
import { services } from '@/data/services';
import { insights, hasEnglish } from '@/data/articles';
import { LANGS, localizePath } from '@/lib/i18n';

export interface PrerenderRoute {
  // Localized path, e.g. "/en/team".
  path: string;
  // Unlocalized path shared by all language versions.
  basePath: string;
  lang: Lang;
  langs: Lang[];
  priority: number;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  lastmod?: string;
}

type Page = Omit<PrerenderRoute, 'path' | 'lang'>;

const pages = (): Page[] => [
  { basePath: '/', langs: LANGS, priority: 1.0, changefreq: 'weekly' },
  { basePath: '/services', langs: LANGS, priority: 0.9, changefreq: 'monthly' },
  ...services.map((s): Page => ({ basePath: `/services/${s.slug}`, langs: LANGS, priority: 0.9, changefreq: 'monthly' })),
  { basePath: '/practices', langs: LANGS, priority: 0.8, changefreq: 'monthly' },
  ...practices.map((p): Page => ({ basePath: `/practices/${p.slug}`, langs: LANGS, priority: 0.8, changefreq: 'monthly' })),
  { basePath: '/about', langs: LANGS, priority: 0.7, changefreq: 'monthly' },
  { basePath: '/team', langs: LANGS, priority: 0.7, changefreq: 'monthly' },
  { basePath: '/contacts', langs: LANGS, priority: 0.8, changefreq: 'monthly' },
  { basePath: '/blog', langs: LANGS, priority: 0.7, changefreq: 'weekly' },
  ...insights.map((a): Page => ({
    basePath: `/blog/${a.slug}`,
    langs: hasEnglish(a) ? LANGS : ['uk'],
    priority: 0.6,
    changefreq: 'yearly',
    lastmod: a.date,
  })),
  { basePath: '/privacy', langs: LANGS, priority: 0.2, changefreq: 'yearly' },
];

export function getPrerenderRoutes(): PrerenderRoute[] {
  return pages().flatMap((p) =>
    p.langs.map((lang) => ({ ...p, lang, path: localizePath(p.basePath, lang) }))
  );
}
