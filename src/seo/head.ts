import type { Lang } from '@/data/content';

export interface HeadData {
  title: string;
  description: string;
  canonical: string;
  lang: Lang;
  alternates: { hreflang: string; href: string }[];
  image: string;
  type: 'website' | 'article';
  jsonLd: object[];
  noindex?: boolean;
  publishedTime?: string;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Every tag carries data-seo so the client can swap them on navigation without touching the rest of <head>.
export function renderHead(d: HeadData): string {
  const tags = [
    `<title data-seo>${esc(d.title)}</title>`,
    `<meta data-seo name="description" content="${esc(d.description)}">`,
    d.noindex
      ? `<meta data-seo name="robots" content="noindex, follow">`
      : `<link data-seo rel="canonical" href="${esc(d.canonical)}">`,
    ...d.alternates.map(
      (a) => `<link data-seo rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}">`
    ),
    `<meta data-seo property="og:type" content="${d.type}">`,
    `<meta data-seo property="og:site_name" content="T&amp;M Partners">`,
    `<meta data-seo property="og:title" content="${esc(d.title)}">`,
    `<meta data-seo property="og:description" content="${esc(d.description)}">`,
    `<meta data-seo property="og:url" content="${esc(d.canonical)}">`,
    `<meta data-seo property="og:image" content="${esc(d.image)}">`,
    `<meta data-seo property="og:locale" content="${d.lang === 'uk' ? 'uk_UA' : 'en_US'}">`,
    `<meta data-seo property="og:locale:alternate" content="${d.lang === 'uk' ? 'en_US' : 'uk_UA'}">`,
    d.publishedTime
      ? `<meta data-seo property="article:published_time" content="${d.publishedTime}">`
      : '',
    `<meta data-seo name="twitter:card" content="summary_large_image">`,
    `<meta data-seo name="twitter:title" content="${esc(d.title)}">`,
    `<meta data-seo name="twitter:description" content="${esc(d.description)}">`,
    `<meta data-seo name="twitter:image" content="${esc(d.image)}">`,
    ...d.jsonLd.map(
      (obj) =>
        `<script data-seo type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`
    ),
  ];
  return tags.filter(Boolean).join('\n    ');
}

export function applyHead(d: HeadData) {
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
  document.head.insertAdjacentHTML('beforeend', renderHead(d));
  document.documentElement.lang = d.lang;
}
