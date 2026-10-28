import { useParams } from 'react-router-dom';
import { Link } from '@/components/LangLink';
import { ArrowUpRight, Check } from 'lucide-react';
import { useLang } from '@/context/lang';
import { Reveal } from '@/components/Reveal';
import { BackLink } from '@/components/PageHeader';
import { ServiceCard } from '@/components/ServiceCard';
import { practices } from '@/data/content';
import { servicesByPractice } from '@/data/services';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { Seo } from '@/seo/Seo';
import { absoluteUrl, breadcrumbJsonLd, orgRef } from '@/seo/site';

export function PracticeDetailPage() {
  const { slug } = useParams();
  const { lang, t, lp } = useLang();
  const practice = practices.find((p) => p.slug === slug);

  if (!practice) return <NotFoundPage />;

  const otherPractices = practices.filter((p) => p.slug !== slug);
  const relatedServices = servicesByPractice(practice.id);
  const path = `/practices/${practice.slug}`;

  return (
    <>
      <Seo
        title={t(`${practice.title.uk} — юристи у Львові`, `${practice.title.en} Lawyers in Ukraine`)}
        description={`${practice.description[lang]} ${practice.services.map((s) => s[lang]).slice(0, 4).join(', ')}.`}
        path={path}
        jsonLd={[
          breadcrumbJsonLd([
            { name: t('Головна', 'Home'), path: lp('/') },
            { name: t('Практики', 'Practices'), path: lp('/practices') },
            { name: practice.title[lang], path: lp(path) },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: practice.title[lang],
            description: practice.description[lang],
            url: absoluteUrl(lp(path)),
            provider: orgRef,
            areaServed: { '@type': 'Country', name: 'Ukraine' },
          },
        ]}
      />
      <section className="bg-ink text-ivory pt-40 pb-20 lg:pt-52 lg:pb-28">
        <div className="mx-auto max-w-editorial px-6 lg:px-12">
          <BackLink to="/practices" label={t('Усі практики', 'All practices')} />
          <Reveal>
            <span className="text-sm font-mono text-cobalt mb-6 block">{practice.number}</span>
            <h1 className="text-display font-extrabold tracking-ultra-tight text-balance max-w-4xl mb-8">
              {practice.title[lang]}
            </h1>
            <p className="text-lg lg:text-xl text-silver max-w-xl leading-relaxed">
              {practice.description[lang]}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 lg:py-32">
        <div className="mx-auto max-w-editorial px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <h2 className="label-lg mb-6">{t('Напрямки роботи', 'What we do')}</h2>
            </Reveal>
            <div className="lg:col-span-8">
              <ul className="divide-y divide-ink/10">
                {practice.services.map((service, i) => (
                  <Reveal key={i} delay={i * 0.05}>
                    <li className="flex items-center gap-4 py-5 group">
                      <span className="text-xs font-mono text-silver w-8">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base lg:text-lg font-medium flex-1 group-hover:text-cobalt transition-colors">
                        {service[lang]}
                      </span>
                      <Check className="w-4 h-4 text-cobalt opacity-0 group-hover:opacity-100 transition-opacity" />
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="bg-ivory pb-20 lg:pb-32">
          <div className="mx-auto max-w-editorial px-6 lg:px-12">
            <Reveal>
              <h2 className="label-lg mb-8">{t('Послуги з фіксованою вартістю', 'Fixed-price services')}</h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10 border border-ink/10">
              {relatedServices.map((service, i) => (
                <Reveal key={service.slug} delay={(i % 3) * 0.06}>
                  <ServiceCard service={service} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other practices */}
      <section className="bg-ivory-200 py-20 lg:py-32 border-t border-ink/10">
        <div className="mx-auto max-w-editorial px-6 lg:px-12">
          <Reveal>
            <p className="label-lg mb-8">{t('Інші практики', 'Other practices')}</p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink/10">
            {otherPractices.slice(0, 4).map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06}>
                <Link
                  to={`/practices/${p.slug}`}
                  className="group block bg-ivory-200 p-8 hover:bg-ink transition-colors duration-500"
                >
                  <span className="text-xs font-mono text-silver group-hover:text-cobalt transition-colors">
                    {p.number}
                  </span>
                  <h3 className="text-xl font-bold mt-3 group-hover:text-ivory transition-colors">
                    {p.title[lang]}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-ivory py-20 lg:py-32">
        <div className="mx-auto max-w-editorial px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <h2 className="text-2xl lg:text-4xl font-bold tracking-tight max-w-xl">
                {t(
                  'Маєте питання з цієї практики?',
                  'Have a question about this practice area?'
                )}
              </h2>
              <Link
                to="/contacts"
                className="inline-flex items-center gap-2 text-base font-semibold px-8 py-4 bg-cobalt text-ivory hover:bg-cobalt-dark transition-colors"
              >
                {t('Обговорити справу', 'Discuss a matter')}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
