// Packages and add-ons. Prices are placeholders until you set them (see PLACEHOLDERS.md).
// "billing" drives the one-time vs monthly vs yearly labels everywhere.

export type Billing = 'one-time' | 'monthly' | 'yearly' | 'quote';

export interface Package {
  id: string;
  name: string;
  nameUr: string;
  price: string; // shown as-is; "[STARTER_PRICE]" until filled
  billing: Billing;
  forWho: string;
  popular?: boolean;
  features: string[];
  cta: string;
}

export const packages: Package[] = [
  {
    id: 'starter',
    name: 'Starter',
    nameUr: 'اسٹارٹر',
    price: '[STARTER_PRICE]',
    billing: 'one-time',
    forWho: 'For a small shop or service that needs to be found.',
    features: [
      'One-page website, made for phones',
      'WhatsApp button on every screen',
      'Google Maps location',
      'Your timings, services and contact details',
      'Fast loading, even on slow internet',
    ],
    cta: 'Start with Starter',
  },
  {
    id: 'business',
    name: 'Business',
    nameUr: 'بزنس',
    price: '[BUSINESS_PRICE]',
    billing: 'one-time',
    forWho: 'For businesses that want more customers from Google.',
    popular: true,
    features: [
      'Up to 5 pages',
      'Urdu + English',
      'Google Business Profile setup',
      'Contact or booking form that sends to WhatsApp',
      'Menu, services, gallery or product list',
      'Everything in Starter',
    ],
    cta: 'Choose Business',
  },
  {
    id: 'custom',
    name: 'Custom',
    nameUr: 'کسٹم',
    price: "Let's talk",
    billing: 'quote',
    forWho: 'For bigger plans: selling online, bookings, staff logins.',
    features: [
      'Online store',
      'Booking system',
      'Admin panel to manage your own content',
      'Built around how your business works',
    ],
    cta: "Let's talk",
  },
];

export const carePlan = {
  id: 'care',
  name: 'Monthly care plan',
  nameUr: 'ماہانہ دیکھ بھال',
  price: '[CARE_PRICE]',
  billing: 'monthly' as Billing,
  features: [
    { title: 'Hosting', text: 'Your site stays online and fast. No server headaches.' },
    { title: 'Edits', text: 'New prices, new photos, new timings. Send it on WhatsApp, I update it. [CARE_EDITS_LIMIT]' },
    { title: 'Backups', text: 'Regular copies of your site, so nothing is ever lost.' },
    { title: 'Updates', text: 'Security and software updates, done for you.' },
  ],
};

export interface AddOn {
  id: string;
  name: string;
  price: string;
  billing: Billing;
  note?: string;
}

export const addOns: AddOn[] = [
  { id: 'domain', name: 'Domain name (yourbusiness.com or .pk)', price: '[DOMAIN_PRICE]', billing: 'yearly', note: 'Registered in your name. Domain renewal is yearly.' },
  { id: 'logo', name: 'Logo design', price: '[LOGO_PRICE]', billing: 'one-time' },
  { id: 'banners', name: 'Social media banners (Facebook, Instagram, WhatsApp)', price: '[BANNERS_PRICE]', billing: 'one-time' },
  { id: 'gbp', name: 'Google Business Profile setup only (no website)', price: '[GBP_PRICE]', billing: 'one-time' },
];

export const billingLabel: Record<Billing, string> = {
  'one-time': 'one-time',
  monthly: 'per month',
  yearly: 'per year',
  quote: 'custom quote',
};

/** "25,000" → "PKR 25,000"; placeholders and words pass through untouched. */
export const formatPrice = (p: string) => (/^[\d,]+$/.test(p) ? `PKR ${p}` : p);
