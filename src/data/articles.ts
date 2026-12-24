import type { Bilingual } from '@/data/content';

// Articles live in content/blog/<slug>.json and are edited through the CMS at /admin
// (public/admin/config.yml). The file name is the article's URL: /blog/<slug>.

// A field that may exist only in Ukrainian (the English version of an article is optional).
export type Localized = { uk: string; en?: string };

interface ArticleFile {
  title: string;
  date: string;
  category: string;
  author?: string;
  author_en?: string;
  excerpt: string;
  body: string;
  en?: { title?: string; excerpt?: string; body?: string } | null;
}

export interface InsightArticle {
  slug: string;
  title: Localized;
  excerpt: Localized;
  category: Bilingual;
  date: string;
  readingTime: number;
  author?: Bilingual;
  // Markdown.
  content: Localized;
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

const WORDS_PER_MINUTE = 180;

const files = import.meta.glob<ArticleFile>('/content/blog/*.json', { eager: true, import: 'default' });

export const insights: InsightArticle[] = Object.entries(files).map(([path, a]) => ({
  slug: path.split('/').pop()!.replace(/\.json$/, ''),
  title: { uk: a.title, en: a.en?.title || undefined },
  excerpt: { uk: a.excerpt, en: a.en?.excerpt || undefined },
  category: categories[a.category] ?? categories.news,
  date: a.date,
  readingTime: Math.max(1, Math.round(a.body.split(/\s+/).length / WORDS_PER_MINUTE)),
  author: a.author ? { uk: a.author, en: a.author_en || a.author } : undefined,
  content: { uk: a.body, en: a.en?.body || undefined },
}));

export const hasEnglish = (a: InsightArticle) => Boolean(a.title.en && a.content.en);

export const loc = (field: Localized, lang: 'uk' | 'en') => field[lang] ?? field.uk;

export const sortedInsights = [...insights].sort(
  (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
);

// Articles to feature for a language: English visitors only get articles that have an English version.
export const featuredInsights = (lang: 'uk' | 'en', count: number) =>
  sortedInsights.filter((a) => lang === 'uk' || hasEnglish(a)).slice(0, count);
