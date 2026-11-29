import data from '../data/groups.json';
import { canonical, type Lang } from './site';
import { copy } from '../i18n/copy';

export const groups = data;

export const TURNSTILE_SITE_KEY = '1x00000000000000000000AA';

export function groupMenuSchema(lang: Lang) {
  const t = copy(lang).groups;
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': `${canonical('groups', lang)}#menu`,
    name: t.menusTitle,
    url: canonical('groups', lang),
    inLanguage: lang,
    hasMenuSection: [
      {
        '@type': 'MenuSection',
        name: t.menusTitle,
        hasMenuItem: groups.menus.map((menu) => {
          const entry = menu.id === 'roma' ? t.menus.roma : t.menus.completa;
          return {
            '@type': 'MenuItem',
            name: entry.name,
            description: entry.desc,
            offers: {
              '@type': 'Offer',
              price: menu.price.toFixed(2),
              priceCurrency: 'EUR',
              eligibleQuantity: {
                '@type': 'QuantitativeValue',
                minValue: groups.minGuests,
                maxValue: groups.maxGuests,
              },
            },
          };
        }),
      },
    ],
  };
}

export function groupFaqSchema(lang: Lang) {
  const t = copy(lang).groups;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${canonical('groups', lang)}#faq`,
    inLanguage: lang,
    mainEntity: t.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function groupBreadcrumbSchema(lang: Lang) {
  const t = copy(lang).groups;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${canonical('groups', lang)}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: copy(lang).nav.home,
        item: canonical('home', lang),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: t.breadcrumb,
        item: canonical('groups', lang),
      },
    ],
  };
}
