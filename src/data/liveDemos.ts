// Clickable live sample designs built by NumanX Studio.
// Clearly labelled as sample concepts, never real client sites.

export interface LiveDemo {
  id: string;
  slug: string; // matches businesses.ts slug
  name: string;
  category: string;
  tier: string;
  ur: string;
  summary: string;
  href: string;
}

export const liveDemos: LiveDemo[] = [
  {
    id: 'zafraan',
    slug: 'restaurants',
    name: 'ZAFRAAN — Royal Silk-Route Kitchen',
    category: 'Restaurant',
    tier: 'Custom showcase',
    ur: 'کوئٹہ کے فائن ڈائننگ ریسٹورنٹ کا انٹرایکٹو ڈیمو',
    summary:
      'Quetta Dum Pukht fine-dining concept with interactive menu book, Dastarkhwan order builder, table booking and VIP pass.',
    href: '/demos/zafraan.html',
  },
  {
    id: 'angara',
    slug: 'restaurants',
    name: 'ANGARA — Pakistani Fire Kitchen',
    category: 'Restaurant',
    tier: 'Custom showcase',
    ur: 'سجی اور باربی کیو ریسٹورنٹ کا لائیو ڈیمو',
    summary:
      'Balochi Lamb Sajji and BBQ fire-kitchen concept with interactive Dastarkhwan builder, chai & sharbat menu and table reservations.',
    href: '/demos/angara.html',
  },
  {
    id: 'safa',
    slug: 'clinics',
    name: 'SAFA — Dental & Aesthetics Studio',
    category: 'Dental clinic',
    tier: 'Custom showcase',
    ur: 'ڈینٹل کلینک کا جدید انٹرایکٹو ڈیمو',
    summary:
      'Dental and aesthetics clinic concept with care-plan builder, procedure guide, consultation booking and downloadable appointment pass.',
    href: '/demos/safa.html',
  },
  {
    id: 'sukoon-clinic',
    slug: 'clinics',
    name: 'Sukoon Family Clinic',
    category: 'Family clinic',
    tier: 'Business showcase',
    ur: 'اردو اور انگریزی میں فیملی کلینک کا سادہ اور تیز ڈیمو',
    summary:
      'Fast bilingual Urdu + English general physician clinic sample with doctor timings, fees, Google Maps and WhatsApp booking.',
    href: '/demos/sukoon-clinic.html',
  },
];
