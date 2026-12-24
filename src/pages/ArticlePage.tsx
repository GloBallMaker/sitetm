import { useParams, Navigate } from 'react-router-dom';
import Markdown, { type Components } from 'react-markdown';
import { Clock, ArrowUpRight } from 'lucide-react';
import { Link } from '@/components/LangLink';
import { useLang } from '@/context/lang';
import { Reveal } from '@/components/Reveal';
import { BackLink } from '@/components/PageHeader';
import { sortedInsights, hasEnglish, loc } from '@/data/articles';
import { readArticleBody } from '@/data/articleBodies';
import { formatDate } from '@/lib/date';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { Seo } from '@/seo/Seo';
import { absoluteUrl, breadcrumbJsonLd, orgRef } from '@/seo/site';

export function ArticlePage() {
  const { slug } = useParams();
  const { lang, t, lp } = useLang();
  const article = sortedInsights.find((a) => a.slug === slug);

  if (!article) return <NotFoundPage />;
  // Ukrainian-only articles have no /en version.
  if (lang === 'en' && !hasEnglish(article)) return <Navigate to={`/blog/${article.slug}`} replace />;

  const path = `/blog/${article.slug}`;
  const title = loc(article.title, lang);
  const related = sortedInsights
    .filter((a) => a.slug !== slug && (lang === 'uk' || hasEnglish(a)))
    .slice(0, 2);

  return (
    <>
      <Seo
        title={title}
        description={loc(article.excerpt, lang)}
        path={path}
        langs={hasEnglish(article) ? ['uk', 'en'] : ['uk']}
        type="article"
        publishedTime={article.date}
        jsonLd={[
          breadcrumbJsonLd([
            { name: t('Головна', 'Home'), path: lp('/') },
            { name: t('Блог', 'Blog'), path: lp('/blog') },
            { name: title, path: lp(path) },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: title,
            description: loc(article.excerpt, lang),
            datePublished: article.date,
            inLanguage: lang,
            mainEntityOfPage: absoluteUrl(lp(path)),
            image: absoluteUrl('/og-image.jpg'),
            author: article.author
              ? { '@type': 'Person', name: article.author[lang], worksFor: orgRef }
              : orgRef,
            publisher: orgRef,
          },
        ]}
      />

      <section className="bg-ink text-ivory pt-40 pb-16 lg:pt-52 lg:pb-24">
        <div className="mx-auto max-w-prose px-6">
          <BackLink to="/blog" label={t('Усі статті', 'All articles')} />
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 mb-6 text-xs text-silver">
              <span className="font-mono text-cobalt-light">{article.category[lang]}</span>
              <span>·</span>
              <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {article.readingTime} {t('хв читання', 'min read')}
              </span>
              {article.author && (
                <>
                  <span>·</span>
                  <span>{article.author[lang]}</span>
                </>
              )}
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold tracking-tight text-balance leading-tight">
              {title}
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 lg:py-32">
        <article className="mx-auto max-w-prose px-6">
          <p className="text-lg lg:text-xl text-ink/80 leading-relaxed mb-12 font-light">
            {loc(article.excerpt, lang)}
          </p>
          <ArticleBody text={loc(readArticleBody(article.slug), lang)} />

          <div className="mt-16 border-t border-ink/10 pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-lg font-semibold max-w-sm">
              {t('Потрібна консультація з цього питання?', 'Need advice on this topic?')}
            </p>
            <Link
              to="/contacts"
              className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 bg-cobalt text-ivory hover:bg-cobalt-dark transition-colors"
            >
              {t('Звернутися до юриста', 'Contact a lawyer')}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </article>
      </section>

      {/* Related */}
      <section className="bg-ivory-200 py-20 lg:py-32 border-t border-ink/10">
        <div className="mx-auto max-w-editorial px-6 lg:px-12">
          <Reveal>
            <h2 className="label-lg mb-12">{t('Пов\'язані статті', 'Related articles')}</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08}>
                <Link to={`/blog/${a.slug}`} className="group block">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-mono text-cobalt">{a.category[lang]}</span>
                    <span className="text-xs text-silver">·</span>
                    <span className="text-xs text-silver">{formatDate(a.date, lang)}</span>
                  </div>
                  <h3 className="text-lg lg:text-xl font-bold tracking-tight mb-3 group-hover:text-cobalt transition-colors leading-snug">
                    {loc(a.title, lang)}
                  </h3>
                  <p className="text-sm text-ink/70 leading-relaxed mb-3">
                    {loc(a.excerpt, lang)}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt">
                    {t('Читати', 'Read')}
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// Article text is Markdown written in the CMS. Raw HTML is not rendered.
const markdownComponents: Components = {
  // The page already has its h1.
  h1: ({ children }) => <h2 className="text-xl lg:text-2xl font-bold tracking-tight pt-6">{children}</h2>,
  h2: ({ children }) => <h2 className="text-xl lg:text-2xl font-bold tracking-tight pt-6">{children}</h2>,
  h3: ({ children }) => <h3 className="text-lg lg:text-xl font-bold tracking-tight pt-4">{children}</h3>,
  p: ({ children }) => <p className="text-base lg:text-lg text-ink/70 leading-relaxed">{children}</p>,
  ul: ({ children }) => (
    <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-ink/70 leading-relaxed">{children}</ul>
  ),
  ol: ({ children, start }) => (
    <ol start={start} className="list-decimal pl-6 space-y-2 text-base lg:text-lg text-ink/70 leading-relaxed">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-cobalt pl-6 space-y-4">{children}</blockquote>
  ),
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  a: ({ children, href }) => (
    <a
      href={href}
      className="text-cobalt underline underline-offset-2 hover:text-cobalt-dark"
      {...(/^https?:/.test(href ?? '') && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
    </a>
  ),
  img: ({ src, alt }) => <img src={src} alt={alt ?? ''} loading="lazy" className="w-full h-auto" />,
};

function ArticleBody({ text }: { text: string }) {
  return (
    <div className="space-y-6">
      <Markdown components={markdownComponents}>{text}</Markdown>
    </div>
  );
}
