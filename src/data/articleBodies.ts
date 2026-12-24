import type { Localized } from '@/data/articles';

// Article texts (Markdown), one lazily loaded chunk per article.
interface ArticleText {
  body: string;
  en?: { body?: string } | null;
}

const loaders = import.meta.glob<ArticleText>('/content/blog/*.json', { import: 'default' });
const loaded = new Map<string, Localized>();
const pending = new Map<string, Promise<void>>();

export function loadArticleBody(slug: string): Promise<void> {
  const loader = loaders[`/content/blog/${slug}.json`];
  if (!loader || loaded.has(slug)) return Promise.resolve();
  let promise = pending.get(slug);
  if (!promise) {
    promise = loader().then(
      (a) => {
        loaded.set(slug, { uk: a.body, en: a.en?.body || undefined });
      },
      (error) => {
        pending.delete(slug);
        throw error;
      }
    );
    pending.set(slug, promise);
  }
  return promise;
}

// Suspends until the text is loaded.
export function readArticleBody(slug: string): Localized {
  const body = loaded.get(slug);
  if (!body) throw loadArticleBody(slug);
  return body;
}
