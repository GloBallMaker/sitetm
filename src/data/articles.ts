import type { Bilingual } from '@/data/content';

// Articles live in content/blog/<slug>.json and are edited through the CMS at /admin
// (public/admin/config.yml). The file name is the article's URL: /blog/<slug>.

// A field that may exist only in Ukrainian (the English version of an article is optional).
export type Localized = { uk: string; en?: string };

// An article without its text, see articleMeta() in vite.config.ts.
interface ArticleMeta {
  title: string;
  date: string;
  category: string;
  author?: string;
  author_en?: string;
  excerpt: string;
  titleEn?: string;
  excerptEn?: string;
  hasEnglish: boolean;
  readingTime: number;
}

export interface InsightArticle {
  slug: string;
  title: Localized;
  excerpt: Localized;
  category: Bilingual;
  date: string;
  readingTime: number;
  author?: Bilingual;
  hasEnglish: boolean;
}

// Keep the keys in sync with the "category" options in public/admin/config.yml.
const categories: Record<string, Bilingual> = {
  tax: { uk: 'Податки', en: 'Tax' },
  customs: { uk: 'Митниця та податки', en: 'Customs & Tax' },
  corporate: { uk: 'Корпоративне право', en: 'Corporate Law' },
  ip: { uk: 'Інтелектуальна власність', en: 'Intellectual Property' },
  tech: { uk: 'Технології та IT', en: 'Technology & IT' },
  litigation: { uk: 'Судові спори', en: 'Litigation' },
  family: { uk: 'Сімейне право', en: 'Family Law' },
  military: { uk: 'Військове право', en: 'Military Law' },
  'case-study': { uk: 'Судова практика', en: 'Case study' },
  news: { uk: 'Новини', en: 'News' },
};

const files = import.meta.glob<ArticleMeta>('/content/blog/*.json', {
  eager: true,
  query: '?meta',
  import: 'default',
});

export const insights: InsightArticle[] = Object.entries(files).map(([path, a]) => ({
  slug: path.split('/').pop()!.replace(/\.json.*$/, ''),
  title: { uk: a.title, en: a.titleEn },
  excerpt: { uk: a.excerpt, en: a.excerptEn },
  category: categories[a.category] ?? categories.news,
  date: a.date,
  readingTime: a.readingTime,
  author: a.author ? { uk: a.author, en: a.author_en || a.author } : undefined,
  hasEnglish: a.hasEnglish,
}));

export const hasEnglish = (a: InsightArticle) => a.hasEnglish;

export const loc = (field: Localized, lang: 'uk' | 'en') => field[lang] ?? field.uk;

export const sortedInsights = [...insights].sort(
  (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
);

// Articles to feature for a language: English visitors only get articles that have an English version.
export const featuredInsights = (lang: 'uk' | 'en', count: number) =>
  sortedInsights.filter((a) => lang === 'uk' || hasEnglish(a)).slice(0, count);
