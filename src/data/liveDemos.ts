// Clickable live sample designs built by NumanX Studio.
// Clearly labelled as sample concepts, never real client sites.

export interface LiveDemo {
  id: string;
  tab: string;
  slug: string; // matches businesses.ts slug
  name: string;
  headline: string;
  kicker: string;
  tagline: string;
  category: string;
  tier: string;
  ur: string;
  summary: string;
  href: string;
  thumb: string; // portrait WebP preview for Hero phone (390x608)
  wideThumb: string; // widescreen 16:10 WebP preview for Samples cards (800x500)
  theme: { bg: string; fg: string; accent: string; muted: string; panel: string };
  highlights: string[];
  heroFeatured?: boolean;
}

export const liveDemos: LiveDemo[] = [
  {
    id: 'angara',
    tab: 'ANGARA',
    slug: 'restaurants',
    name: 'ANGARA — Pakistani Fire Kitchen',
    headline: 'Balochi Lamb Sajji',
    kicker: 'Quetta · Fire Kitchen',
    tagline: 'Ancient fire, honest salt, interactive Dastarkhwan builder',
    category: 'Restaurant',
    tier: 'Signature showcase',
    ur: 'سجی اور باربی کیو ریسٹورنٹ کا لائیو ڈیمو',
    summary:
      'Balochi Lamb Sajji and BBQ fire-kitchen concept with interactive Dastarkhwan builder, chai & sharbat menu and table reservations.',
    href: '/demos/angara.html',
    thumb: '/demos/thumbs/angara-phone.webp',
    wideThumb: '/demos/thumbs/angara-wide.webp',
    theme: { bg: '#0B0908', fg: '#F5EFE6', accent: '#D4A359', muted: '#A99C8E', panel: '#1A1513' },
    highlights: ['Live Fire Hero', 'Set Your Dastarkhwan', 'Chai & Sharbat', 'Reserve Table'],
    heroFeatured: true,
  },
  {
    id: 'zafraan',
    tab: 'ZAFRAAN',
    slug: 'restaurants',
    name: 'ZAFRAAN — Royal Silk-Route Kitchen',
    headline: 'Quetta Zafrani Dum Pukht',
    kicker: 'Quetta · Royal Dining',
    tagline: 'Silk-Route menu book, Royal Dastarkhwan & VIP table pass',
    category: 'Restaurant',
    tier: 'Signature showcase',
    ur: 'کوئٹہ کے فائن ڈائننگ ریسٹورنٹ کا انٹرایکٹو ڈیمو',
    summary:
      'Quetta Dum Pukht fine-dining concept with interactive menu book, Dastarkhwan order builder, table booking and VIP pass.',
    href: '/demos/zafraan.html',
    thumb: '/demos/thumbs/zafraan-phone.webp',
    wideThumb: '/demos/thumbs/zafraan-wide.webp',
    theme: { bg: '#100C0A', fg: '#F6EFE6', accent: '#D8A852', muted: '#B2A391', panel: '#1C1511' },
    highlights: ['Break the Dum Seal', 'Silk-Route Menu Book', 'Majlis Booking', 'VIP Pass PNG'],
    heroFeatured: true,
  },
  {
    id: 'safa',
    tab: 'SAFA',
    slug: 'clinics',
    name: 'SAFA — Dental & Aesthetics Studio',
    headline: 'Precision Restorative Dentistry',
    kicker: 'Quetta · Dental Studio',
    tagline: '3D dental scan view, care-plan builder & appointment pass',
    category: 'Dental clinic',
    tier: 'Signature showcase',
    ur: 'ڈینٹل کلینک کا جدید انٹرایکٹو ڈیمو',
    summary:
      'Dental and aesthetics clinic concept with care-plan builder, procedure guide, consultation booking and downloadable appointment pass.',
    href: '/demos/safa.html',
    thumb: '/demos/thumbs/safa-phone.webp',
    wideThumb: '/demos/thumbs/safa-wide.webp',
    theme: { bg: '#F7F5F0', fg: '#151514', accent: '#7A5A00', muted: '#5C5C58', panel: '#ECE9E1' },
    highlights: ['3D Dental Scan View', 'Build Your Care Plan', 'Shade Comparison', 'Appointment Pass'],
    heroFeatured: true,
  },
  {
    id: 'zarghoon-estates',
    tab: 'Zarghoon',
    slug: 'real-estate',
    name: 'Zarghoon Estates — Quetta Property Portal',
    headline: 'Verified Plots & Houses',
    kicker: 'Quetta · Real Estate',
    tagline: 'Area & type filters, Marla/installment calculator & property pass',
    category: 'Real estate',
    tier: 'Signature showcase',
    ur: 'کوئٹہ کے پراپرٹی ڈیلرز کے لیے پلاٹس اور مکانات کا لائیو ڈیمو',
    summary:
      'Quetta property portal concept with Buy/Rent & area filters (DHA Quetta, Jinnah Town, Satellite Town), Marla & installment calculator and downloadable property pass.',
    href: '/demos/zarghoon-estates.html',
    thumb: '/demos/thumbs/zarghoon-estates-phone.webp',
    wideThumb: '/demos/thumbs/zarghoon-estates-wide.webp',
    theme: { bg: '#FAF8F4', fg: '#121417', accent: '#0E5A43', muted: '#585C63', panel: '#F2EFE8' },
    highlights: ['DHA & Jinnah Town', 'Buy / Rent Filter', 'Marla Calculator', 'Property Pass PNG'],
    heroFeatured: true,
  },
  {
    id: 'sukoon-clinic',
    tab: 'Sukoon',
    slug: 'clinics',
    name: 'Sukoon Family Clinic',
    headline: 'Sukoon Family Clinic',
    kicker: 'Jinnah Road · Quetta',
    tagline: 'Fast bilingual Urdu + English clinic with WhatsApp booking',
    category: 'Family clinic',
    tier: 'Business showcase',
    ur: 'اردو اور انگریزی میں فیملی کلینک کا سادہ اور تیز ڈیمو',
    summary:
      'Fast bilingual Urdu + English general physician clinic sample with doctor timings, fees, Google Maps and WhatsApp booking.',
    href: '/demos/sukoon-clinic.html?v=3',
    thumb: '/demos/thumbs/sukoon-clinic-phone.webp?v=3',
    wideThumb: '/demos/thumbs/sukoon-clinic-wide.webp?v=3',
    theme: { bg: '#FFFFFF', fg: '#111111', accent: '#1F6B3A', muted: '#5C5C5C', panel: '#F4F7F5' },
    highlights: ['Doctor Timings & Fee', 'Urdu + English', 'Google Maps Pin', 'WhatsApp Booking'],
    heroFeatured: true,
  },
  {
    id: 'iqra-school',
    tab: 'Iqra School',
    slug: 'schools',
    name: 'Iqra Model School — Bilingual Admissions Portal',
    headline: 'Playgroup to Matric',
    kicker: 'Satellite Town · Quetta',
    tagline: 'Class-wise fee structure, notices & 3-step admission form',
    category: 'School',
    tier: 'Business showcase',
    ur: 'کوئٹہ کے اسکول کا آن لائن داخلہ اور فیس پورٹل',
    summary:
      'Bilingual Urdu + English school admissions portal with class-wise fee tabs, notices board, campus map and 3-step WhatsApp admission form.',
    href: '/demos/iqra-school.html?v=3',
    thumb: '/demos/thumbs/iqra-school-phone.webp?v=3',
    wideThumb: '/demos/thumbs/iqra-school-wide.webp?v=3',
    theme: { bg: '#F7FAFC', fg: '#102A43', accent: '#1D4F91', muted: '#486581', panel: '#EBF4FF' },
    highlights: ['Admission Stepper', 'Fee Structure Tabs', 'Notices Board', 'Campus Map'],
    heroFeatured: false,
  },
  {
    id: 'zarghoon-bazaar',
    tab: 'Quetta Bazaar',
    slug: 'ecommerce',
    name: 'Quetta Bazaar — Dry Fruit & Organic Store',
    headline: 'Chiltan Pine Nuts & Honey',
    kicker: 'Nationwide COD · Quetta',
    tagline: 'Category filters, weight variants & WhatsApp COD cart',
    category: 'E-Commerce',
    tier: 'Signature showcase',
    ur: 'ڈرائی فروٹ اور آرگینک اشیاء کا کیش آن ڈیلیوری اسٹور',
    summary:
      'Quetta dry fruit and organic storefront with category filters, weight/pack selector, live COD order bag and 1-tap WhatsApp checkout.',
    href: '/demos/zarghoon-bazaar.html?v=3',
    thumb: '/demos/thumbs/zarghoon-bazaar-phone.webp?v=3',
    wideThumb: '/demos/thumbs/zarghoon-bazaar-wide.webp?v=3',
    theme: { bg: '#FAF8F4', fg: '#16120E', accent: '#1E3A5F', muted: '#5C574F', panel: '#EFECE6' },
    highlights: ['Category Filter', 'Weight Variants', 'Live COD Cart', 'WhatsApp Checkout'],
    heroFeatured: false,
  },
  {
    id: 'noor-salon',
    tab: 'Noor Studio',
    slug: 'salons',
    name: 'Noor Bridal & Skin Studio',
    headline: 'Bridal & Skin Aesthetics',
    kicker: 'Jinnah Road · Quetta',
    tagline: 'Before/after scrubber, clear rate list & slot booking',
    category: 'Salon',
    tier: 'Business showcase',
    ur: 'برائیڈل میک اپ، ریٹ لسٹ اور واٹس ایپ بکنگ',
    summary:
      'Bridal and skin studio sample with interactive before/after look scrubber, filterable rate list, ladies-only timings and slot booking.',
    href: '/demos/noor-salon.html?v=3',
    thumb: '/demos/thumbs/noor-salon-phone.webp?v=3',
    wideThumb: '/demos/thumbs/noor-salon-wide.webp?v=3',
    theme: { bg: '#FFF8F7', fg: '#1E1417', accent: '#A8385F', muted: '#6D565E', panel: '#FCECEF' },
    highlights: ['Before/After Scrubber', 'Clear Rate List', 'Bridal Packages', 'Slot Booking'],
    heroFeatured: false,
  },
];
