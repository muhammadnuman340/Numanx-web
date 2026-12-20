// JSON-LD builders. Only facts we know are true — no invented ratings, reviews or addresses.

import { site } from '../data/site';
import type { Faq } from '../data/faq';

const strip = (s: string) => s.replace(/\s*\[[A-Z_]+\]\s*/g, ' ').replace(/\s+/g, ' ').trim();

export function professionalService() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${site.url}/#business`,
    name: site.brand,
    description:
      'Website design for small businesses in Quetta: restaurants, clinics, schools, shops, salons, pharmacies, academies and real estate agents.',
    url: site.url,
    telephone: `+${site.whatsapp}`,
    image: `${site.url}/og/default.png`,
    founder: { '@type': 'Person', name: site.person },
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    areaServed: [
      { '@type': 'City', name: 'Quetta' },
      { '@type': 'State', name: 'Balochistan' },
    ],
    knowsLanguage: ['en', 'ur'],
    sameAs: [site.social.facebook, site.social.instagram],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${site.whatsapp}`,
      contactType: 'sales',
      availableLanguage: ['English', 'Urdu'],
    },
  };
}

export function globalProfessionalService() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${site.url}/global#business`,
    name: `${site.brand} — Global Studio`,
    description:
      'Ultra-fast static websites in USD, GBP, and AED for international brands. Free 24-hour live preview before payment, direct developer access, and Wise/Payoneer milestone billing.',
    url: `${site.url}/global`,
    telephone: `+${site.whatsapp}`,
    image: `${site.url}/og/global.png`,
    priceRange: '$299–$1,199+',
    founder: { '@type': 'Person', name: site.person },
    areaServed: [
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'Saudi Arabia' },
      'Worldwide',
    ],
    knowsLanguage: ['en', 'ur'],
    sameAs: [site.social.facebook, site.social.instagram],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${site.whatsapp}`,
      contactType: 'sales',
      availableLanguage: ['English', 'Urdu'],
    },
  };
}

export function faqPage(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: strip(f.a) },
    })),
  };
}

export function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${site.url}${t.path === '/' ? '' : t.path}`,
    })),
  };
}

/** One Service per business page: what is sold, where, by whom, and the three package prices. */
export function tradeService(b: { slug: string; name: string; seo: { description: string } }, pkgs: { name: string; price: string }[]) {
  const amount = (p: string) => Number(p.replace(/[^\d]/g, ''));
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${site.url}/${b.slug}#service`,
    name: `${b.name} website design in ${site.city}`,
    serviceType: 'Website design',
    description: b.seo.description,
    url: `${site.url}/${b.slug}`,
    provider: { '@id': `${site.url}/#business` },
    areaServed: { '@type': 'City', name: site.city },
    offers: pkgs.map((p) => ({
      '@type': 'Offer',
      name: `${p.name} package`,
      priceCurrency: 'PKR',
      // "45,000+" is a starting price, so it is a minimum, not a fixed price.
      ...(p.price.trim().endsWith('+')
        ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: amount(p.price), priceCurrency: 'PKR' } }
        : { price: amount(p.price) }),
    })),
  };
}
