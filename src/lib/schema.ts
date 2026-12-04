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
