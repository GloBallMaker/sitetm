import { useContext, useEffect } from 'react';
import type { Lang } from '@/data/content';
import { useLang } from '@/context/lang';
import { LANGS, localizePath } from '@/lib/i18n';
import { SeoCollectorContext } from '@/seo/collector';
import { applyHead, type HeadData } from '@/seo/head';
import { SITE_NAME, DEFAULT_OG_IMAGE, absoluteUrl, organizationJsonLd } from '@/seo/site';

interface SeoProps {
  title: string;
  description: string;
  // Unlocalized path, e.g. "/services/reiestraciya-tov".
  path: string;
  // Languages this page exists in (defaults to both).
  langs?: Lang[];
  image?: string;
  type?: 'website' | 'article';
  jsonLd?: object[];
  noindex?: boolean;
  publishedTime?: string;
  // Home page titles already lead with the brand.
  rawTitle?: boolean;
}

export function Seo({
  title,
  description,
  path,
  langs = LANGS,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  jsonLd = [],
  noindex,
  publishedTime,
  rawTitle,
}: SeoProps) {
  const { lang } = useLang();
  const collector = useContext(SeoCollectorContext);

  const alternates = langs.length > 1
    ? [
        ...langs.map((l) => ({ hreflang: l, href: absoluteUrl(localizePath(path, l)) })),
        { hreflang: 'x-default', href: absoluteUrl(localizePath(path, 'uk')) },
      ]
    : [];

  const data: HeadData = {
    title: rawTitle ? title : `${title} | ${SITE_NAME}`,
    description,
    canonical: absoluteUrl(localizePath(path, lang)),
    lang,
    alternates,
    image: absoluteUrl(image),
    type,
    jsonLd: [organizationJsonLd(lang), ...jsonLd],
    noindex,
    publishedTime,
  };

  if (collector) collector.data = data;

  const key = JSON.stringify(data);
  useEffect(() => {
    applyHead(JSON.parse(key));
  }, [key]);

  return null;
}
