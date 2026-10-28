import { useLang } from '@/context/lang';
import { Reveal } from '@/components/Reveal';
import { PageHeader } from '@/components/PageHeader';
import { ServiceCard } from '@/components/ServiceCard';
import { services, serviceGroups } from '@/data/services';
import { Seo } from '@/seo/Seo';
import { absoluteUrl, breadcrumbJsonLd, orgRef } from '@/seo/site';
import { localizePath } from '@/lib/i18n';

export function ServicesPage() {
  const { lang, t, lp } = useLang();

  return (
    <>
      <Seo
        title={t('Юридичні послуги та ціни', 'Legal Services and Prices')}
        description={t(
          'Реєстрація ТОВ і ФОП, торговельні марки, договори ІВ, абонентське обслуговування, податкові консультації, компанії в Делавері та Великій Британії. Прозорі ціни.',
          'LLC and sole proprietor registration, trademarks, IP agreements, legal subscription, tax consulting, Delaware and UK companies. Transparent prices.'
        )}
        path="/services"
        jsonLd={[
          breadcrumbJsonLd([
            { name: t('Головна', 'Home'), path: lp('/') },
            { name: t('Послуги', 'Services'), path: lp('/services') },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: services.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: absoluteUrl(localizePath(`/services/${s.slug}`, lang)),
              name: s.title[lang],
            })),
          },
          { '@context': 'https://schema.org', '@type': 'WebPage', about: orgRef },
        ]}
      />

      <PageHeader
        label={t('Послуги', 'Services')}
        title={t('Послуги та ціни', 'Services & prices')}
        subtitle={t(
          'Фіксовані пакети для типових задач бізнесу — з прозорою вартістю. Для складних справ готуємо індивідуальну пропозицію.',
          'Fixed packages for typical business needs, with transparent pricing. For complex matters we prepare an individual proposal.'
        )}
      />

      <section className="bg-ivory py-20 lg:py-32">
        <div className="mx-auto max-w-editorial px-6 lg:px-12 space-y-20 lg:space-y-28">
          {serviceGroups.map((group) => (
            <div key={group.id}>
              <Reveal>
                <h2 className="text-2xl lg:text-3xl font-bold tracking-tight mb-10">
                  {group.title[lang]}
                </h2>
              </Reveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10 border border-ink/10">
                {services
                  .filter((s) => s.group === group.id)
                  .map((service, i) => (
                    <Reveal key={service.slug} delay={i * 0.06}>
                      <ServiceCard service={service} />
                    </Reveal>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
