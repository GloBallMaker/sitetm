import type { Lang } from '@/data/content';
import { firmInfo } from '@/data/content';
import { localizePath } from '@/lib/i18n';

export const SITE_URL = 'https://tmlaw.com.ua';
export const SITE_NAME = 'T&M Partners';
export const DEFAULT_OG_IMAGE = '/og-image.jpg';

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`;

const ORG_ID = `${SITE_URL}/#organization`;

export function organizationJsonLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': ORG_ID,
    name: 'T&M Boutique Law Firm',
    alternateName: ['T&M Partners', 'АО «Танасишин, Михалевський і Партнери»'],
    legalName: 'Адвокатське об’єднання «Танасишин, Михалевський і Партнери»',
    description:
      lang === 'uk'
        ? 'Бутикова юридична фірма у Львові: супровід бізнесу, інтелектуальна власність, податки та митниця, судові спори. З 2014 року.'
        : 'Boutique law firm in Lviv, Ukraine: business and corporate law, intellectual property, tax and customs, disputes. Since 2014.',
    url: absoluteUrl(localizePath('/', lang)),
    logo: absoluteUrl('/logo.webp'),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    telephone: '+380681009910',
    email: firmInfo.email,
    foundingDate: String(firmInfo.established),
    priceRange: '₴₴',
    address: {
      '@type': 'PostalAddress',
      streetAddress: lang === 'uk' ? 'вул. Стрийська, 148, офіс 73' : '148 Stryiska St., Office 73',
      addressLocality: lang === 'uk' ? 'Львів' : 'Lviv',
      postalCode: '79031',
      addressCountry: 'UA',
    },
    contactPoint: firmInfo.phones.map((phone) => ({
      '@type': 'ContactPoint',
      telephone: phone.replace(/[^\d+]/g, ''),
      contactType: 'customer service',
      availableLanguage: ['uk', 'en'],
    })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    areaServed: { '@type': 'Country', name: 'Ukraine' },
    sameAs: Object.values(firmInfo.social),
  };
}

export const orgRef = { '@id': ORG_ID };

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
