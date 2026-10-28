import { useParams } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from '@/components/LangLink';
import { useLang } from '@/context/lang';
import { Reveal } from '@/components/Reveal';
import { BackLink } from '@/components/PageHeader';
import { ServiceCard } from '@/components/ServiceCard';
import { practices } from '@/data/content';
import { services } from '@/data/services';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { Seo } from '@/seo/Seo';
import { absoluteUrl, breadcrumbJsonLd, orgRef } from '@/seo/site';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { lang, t, lp } = useLang();
  const service = services.find((s) => s.slug === slug);

  if (!service) return <NotFoundPage />;

  const practice = practices.find((p) => p.id === service.practiceId);
  const related = services
    .filter((s) => s.slug !== service.slug && s.group === service.group)
    .concat(services.filter((s) => s.slug !== service.slug && s.group !== service.group))
    .slice(0, 3);
  const path = `/services/${service.slug}`;
  const orderLink = `/contacts?service=${encodeURIComponent(service.slug)}`;

  return (
    <>
      <Seo
        title={service.seoTitle[lang]}
        description={service.seoDescription[lang]}
        path={path}
        jsonLd={[
          breadcrumbJsonLd([
            { name: t('Головна', 'Home'), path: lp('/') },
            { name: t('Послуги', 'Services'), path: lp('/services') },
            { name: service.title[lang], path: lp(path) },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title[lang],
            description: service.seoDescription[lang],
            url: absoluteUrl(lp(path)),
            serviceType: service.title[lang],
            provider: orgRef,
            areaServed: { '@type': 'Country', name: 'Ukraine' },
            ...(service.offer && {
              offers: {
                '@type': 'Offer',
                price: service.offer.price,
                priceCurrency: service.offer.currency,
                url: absoluteUrl(lp(path)),
              },
            }),
          },
        ]}
      />

      <section className="bg-ink text-ivory pt-40 pb-20 lg:pt-52 lg:pb-28">
        <div className="mx-auto max-w-editorial px-6 lg:px-12">
          <BackLink to="/services" label={t('Усі послуги', 'All services')} />
          <Reveal>
            {practice && (
              <Link
                to={`/practices/${practice.slug}`}
                className="text-sm font-mono text-cobalt-light hover:text-ivory transition-colors mb-6 inline-block"
              >
                {practice.title[lang]}
              </Link>
            )}
            <h1 className="text-display font-extrabold tracking-ultra-tight text-balance max-w-4xl mb-8">
              {service.title[lang]}
            </h1>
            <p className="text-lg lg:text-xl text-silver max-w-2xl leading-relaxed">
              {service.intro[lang]}
            </p>
            {service.price && (
              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6">
                <p className="text-3xl font-extrabold">
                  <span className="text-xs font-medium uppercase tracking-label text-silver block mb-2">
                    {t('Вартість', 'Price')}
                  </span>
                  {service.price[lang]}
                </p>
                <Link
                  to={orderLink}
                  className="inline-flex items-center justify-center gap-2 text-base font-semibold px-8 py-4 bg-cobalt text-ivory hover:bg-cobalt-dark transition-colors sm:ml-8"
                >
                  {t('Замовити послугу', 'Request service')}
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {service.includes.length > 0 && (
        <section className="bg-ivory py-20 lg:py-32">
          <div className="mx-auto max-w-editorial px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <Reveal className="lg:col-span-4">
                <h2 className="label-lg mb-6">{t('Послуга включає', 'The service includes')}</h2>
              </Reveal>
              <div className="lg:col-span-8">
                <ul className="divide-y divide-ink/10">
                  {service.includes.map((item, i) => (
                    <Reveal key={i} delay={i * 0.05}>
                      <li className="flex items-start gap-4 py-5">
                        <span className="text-xs font-mono text-silver w-8 pt-1.5">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-base lg:text-lg font-medium flex-1">{item[lang]}</span>
                        <Check className="w-4 h-4 text-cobalt mt-1.5" />
                      </li>
                    </Reveal>
                  ))}
                </ul>
                {service.priceNote && (
                  <p className="mt-6 text-sm text-silver">{service.priceNote[lang]}</p>
                )}

                {service.extra && (
                  <Reveal>
                    <div className="mt-12 border border-ink/10 bg-ivory-200 p-8 lg:p-10">
                      <h3 className="text-xl font-bold tracking-tight mb-3">{service.extra.title[lang]}</h3>
                      <p className="text-ink/70 mb-6">{service.extra.text[lang]}</p>
                      <ul className="space-y-2 mb-6">
                        {service.extra.includes.map((item, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm">
                            <Check className="w-4 h-4 text-cobalt" />
                            {item[lang]}
                          </li>
                        ))}
                      </ul>
                      <p className="font-semibold">
                        {t('Вартість', 'Price')}: <span className="text-cobalt">{service.extra.price[lang]}</span>
                      </p>
                    </div>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {service.plans && (
        <section className="bg-ivory py-20 lg:py-32">
          <div className="mx-auto max-w-editorial px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-ink/10 border border-ink/10">
              {service.plans.map((plan, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="flex flex-col h-full bg-ivory p-8 lg:p-10">
                    <h2 className="label-lg mb-4">{plan.name[lang]}</h2>
                    <p className="text-2xl lg:text-3xl font-extrabold tracking-tight">{plan.price[lang]}</p>
                    {plan.hours && <p className="text-sm text-silver mt-2">{plan.hours[lang]}</p>}
                    <ul className="mt-8 space-y-3 flex-1">
                      {plan.features.map((f, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm text-ink/80">
                          <Check className="w-4 h-4 text-cobalt mt-0.5 flex-shrink-0" />
                          {f[lang]}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={orderLink}
                      className="mt-10 inline-flex items-center justify-center gap-2 text-sm font-semibold px-6 py-3 bg-cobalt text-ivory hover:bg-cobalt-dark transition-colors"
                    >
                      {t('Обрати пакет', 'Choose plan')}
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-ivory-200 py-20 lg:py-32 border-t border-ink/10">
        <div className="mx-auto max-w-editorial px-6 lg:px-12">
          <Reveal>
            <h2 className="label-lg mb-8">{t('Інші послуги', 'Other services')}</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/10 border border-ink/10">
            {related.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-ivory py-20 lg:py-32">
        <div className="mx-auto max-w-editorial px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <h2 className="text-2xl lg:text-4xl font-bold tracking-tight max-w-xl">
                {t('Залишились питання щодо послуги?', 'Have questions about this service?')}
              </h2>
              <Link
                to={orderLink}
                className="inline-flex items-center gap-2 text-base font-semibold px-8 py-4 bg-cobalt text-ivory hover:bg-cobalt-dark transition-colors"
              >
                {t('Отримати консультацію', 'Get a consultation')}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
