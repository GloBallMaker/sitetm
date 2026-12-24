import { Link } from '@/components/LangLink';
import { Clock, ArrowUpRight } from 'lucide-react';
import { useLang } from '@/context/lang';
import { Reveal } from '@/components/Reveal';
import { PageHeader } from '@/components/PageHeader';
import { sortedInsights, hasEnglish, loc, type InsightArticle } from '@/data/articles';
import { formatDate } from '@/lib/date';
import { Seo } from '@/seo/Seo';

export function InsightsPage() {
  const { lang, t } = useLang();

  // English visitors see English articles first; Ukrainian-only ones follow, marked "UA".
  const articles = lang === 'en'
    ? [...sortedInsights.filter(hasEnglish), ...sortedInsights.filter((a) => !hasEnglish(a))]
    : sortedInsights;
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <>
      <Seo
        title={t('Блог: правові новини та поради для бізнесу', 'Blog: Legal Insights for Business')}
        description={t(
          'Статті юристів T&M Partners: податкові перевірки, CRS та обмін податковою інформацією, податкові накладні, торговельні марки, реєстрація компаній.',
          'Articles by T&M Partners lawyers: tax audits, CRS, trademarks, company formation and customs disputes in Ukraine.'
        )}
        path="/blog"
      />

      <PageHeader
        label={t('Блог', 'Blog')}
        title={t('Правовий контекст для бізнесу', 'Legal context for business')}
        subtitle={t(
          'Практичні матеріали, правові оновлення та коментарі для тих, хто приймає рішення.',
          'Practical articles, legal updates, and commentary for decision-makers.'
        )}
      />

      <section className="bg-ivory py-20 lg:py-32">
        <div className="mx-auto max-w-editorial px-6 lg:px-12">
          {/* Featured article */}
          <Reveal>
            <ArticleLink
              article={featured}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 mb-16 border-b border-ink/10"
            >
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] bg-ink relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span aria-hidden="true" className="text-8xl font-extrabold text-ivory/5 tracking-ultra-tight">
                      01
                    </span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-mono text-cobalt-light bg-ink/80 px-2 py-1">
                      {featured.category[lang]}
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col justify-center">
                <Meta article={featured} />
                <h2 className="text-2xl lg:text-4xl font-bold tracking-tight mb-4 group-hover:text-cobalt transition-colors leading-snug">
                  {loc(featured.title, lang)}
                </h2>
                <p className="text-base lg:text-lg text-ink/70 leading-relaxed mb-6 max-w-lg">
                  {loc(featured.excerpt, lang)}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt">
                  {t('Читати статтю', 'Read article')}
                  <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                </span>
              </div>
            </ArticleLink>
          </Reveal>

          {/* Article grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {rest.map((article, i) => (
              <Reveal key={article.slug} delay={(i % 3) * 0.08}>
                <ArticleLink article={article} className="group block">
                  <div className="aspect-[4/3] bg-ink relative overflow-hidden mb-6">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span aria-hidden="true" className="text-6xl font-extrabold text-ivory/5 tracking-ultra-tight">
                        {String(i + 2).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-mono text-cobalt-light bg-ink/80 px-2 py-1">
                        {article.category[lang]}
                      </span>
                    </div>
                  </div>
                  <Meta article={article} />
                  <h3 className="text-lg font-bold tracking-tight mb-3 group-hover:text-cobalt transition-colors leading-snug">
                    {loc(article.title, lang)}
                  </h3>
                  <p className="text-sm text-ink/70 leading-relaxed">
                    {loc(article.excerpt, lang)}
                  </p>
                </ArticleLink>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ArticleLink({
  article,
  className,
  children,
}: {
  article: InsightArticle;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={`/blog/${article.slug}`}
      locale={hasEnglish(article) ? undefined : 'uk'}
      className={className}
    >
      {children}
    </Link>
  );
}

function Meta({ article }: { article: InsightArticle }) {
  const { lang, t } = useLang();
  return (
    <div className="flex flex-wrap items-center gap-3 mb-3 text-xs text-silver">
      <span>{formatDate(article.date, lang)}</span>
      <span>·</span>
      <span className="flex items-center gap-1">
        <Clock className="w-3 h-3" />
        {article.readingTime} {t('хв', 'min')}
      </span>
      {article.author && (
        <>
          <span>·</span>
          <span>{article.author[lang]}</span>
        </>
      )}
      {lang === 'en' && !hasEnglish(article) && (
        <span className="font-mono text-cobalt border border-cobalt/30 px-1.5">UA</span>
      )}
    </div>
  );
}
