// Packages and add-ons. Prices are placeholders until you set them (see PLACEHOLDERS.md).
// "billing" drives the one-time vs monthly vs yearly labels everywhere.

export type Billing = 'one-time' | 'monthly' | 'yearly' | 'quote';

export interface Package {
  id: string;
  name: string;
  nameUr: string;
  price: string; // shown as-is
  billing: Billing;
  delivery: string;
  forWho: string;
  forWhoUr: string;
  popular?: boolean; // highlighted and labelled "Recommended" (no clients yet, so never "Most popular")
  features: string[];
  featuresUr: string[]; // same order as features
  ctaUr: string;
  cta: string;
}

export const packages: Package[] = [
  {
    id: 'starter',
    name: 'Starter',
    nameUr: 'اسٹارٹر',
    price: '12,000',
    billing: 'one-time',
    delivery: '4–5 days',
    forWho: 'For a small shop or service that needs to be found.',
    forWhoUr: 'چھوٹی دکان یا سروس کے لیے جسے گاہک ڈھونڈ سکیں۔',
    features: [
      'One-page website, made for phones',
      'WhatsApp button on every screen',
      'Google Maps location',
      'Your timings, services and contact details',
      'Fast loading, even on slow internet',
    ],
    featuresUr: [
      'ایک صفحے کی ویب سائٹ، موبائل کے لیے بنی',
      'ہر اسکرین پر واٹس ایپ بٹن',
      'گوگل میپ پر لوکیشن',
      'آپ کے اوقات، سروسز اور رابطے کی تفصیل',
      'کمزور انٹرنیٹ پر بھی تیز',
    ],
    cta: 'Start with Starter',
    ctaUr: 'اسٹارٹر سے شروع کریں',
  },
  {
    id: 'business',
    name: 'Business',
    nameUr: 'بزنس',
    price: '25,000',
    billing: 'one-time',
    delivery: '7–8 days',
    forWho: 'For businesses that want more customers from Google.',
    forWhoUr: 'ان کاروباروں کے لیے جو گوگل سے زیادہ گاہک چاہتے ہیں۔',
    popular: true,
    features: [
      'Up to 5 pages',
      'Urdu + English',
      'Google Business Profile setup',
      'Contact or booking form that sends to WhatsApp',
      'Menu, services, gallery or product list',
      'Everything in Starter',
    ],
    featuresUr: [
      '5 صفحات تک',
      'اردو اور انگریزی',
      'گوگل بزنس پروفائل کی سیٹ اپ',
      'رابطہ یا بکنگ فارم جو واٹس ایپ پر آئے',
      'مینو، سروسز، گیلری یا پروڈکٹ لسٹ',
      'اسٹارٹر کی ہر چیز',
    ],
    cta: 'Choose Business',
    ctaUr: 'بزنس پیکج چنیں',
  },
  {
    id: 'signature',
    name: 'Signature',
    nameUr: 'پریمیم / سگنیچر',
    price: '45,000+',
    billing: 'one-time',
    delivery: '10–14 days',
    forWho: 'Like our ANGARA, ZAFRAAN & SAFA demos: bespoke interactive brand sites.',
    forWhoUr: 'ANGARA اور SAFA جیسی خاص، انٹرایکٹو برانڈ ویب سائٹس۔',
    features: [
      'Custom art direction & bespoke animations',
      'Interactive menu, order or care-plan builder & digital passes',
      'Booking system or admin panel to manage content',
      'Built around your brand from scratch',
      'Everything in Business',
    ],
    featuresUr: [
      'آپ کے برانڈ کا الگ ڈیزائن اور اینیمیشن',
      'انٹرایکٹو مینو، آرڈر یا پلان بنانے کا ٹول اور ڈیجیٹل پاس',
      'بکنگ سسٹم یا مواد بدلنے کا ایڈمن پینل',
      'شروع سے آپ کے برانڈ کے مطابق',
      'بزنس کی ہر چیز',
    ],
    cta: 'Ask about Signature',
    ctaUr: 'سگنیچر کے بارے میں پوچھیں',
  },
];

export const carePlan = {
  id: 'care',
  name: 'Monthly care plan',
  nameUr: 'ماہانہ دیکھ بھال',
  price: '2,500',
  billing: 'monthly' as Billing,
  features: [
    { title: 'Hosting', text: 'Your site stays online and fast. No server headaches.' },
    { title: 'Edits', text: 'New prices, new photos, new timings: send them on WhatsApp and I update your site. Up to 2 small edits a month. Adding a new page is charged separately based on your package.' },
    { title: 'Backups', text: 'Regular copies of your site, so nothing is ever lost.' },
    { title: 'Updates', text: 'Security and software updates, done for you.' },
  ],
};

export const carePrepaid = [
  { label: '6 months', price: '12,500', note: 'Save 2,500 PKR (1 month free)' },
  { label: '12 months', price: '24,000', note: 'Save 6,000 PKR + includes yearly domain renewal' },
] as const;

export interface AddOn {
  id: string;
  name: string;
  price: string;
  billing: Billing;
  note?: string;
}

export const addOns: AddOn[] = [
  { id: 'domain', name: 'Domain name (yourbusiness.com or .pk)', price: '4,500', billing: 'yearly', note: 'Registered in your name. Domain renewal is yearly.' },
  { id: 'logo', name: 'Logo design', price: '3,500', billing: 'one-time' },
  { id: 'banners', name: 'Social media banners (Facebook, Instagram, WhatsApp)', price: '2,500', billing: 'one-time' },
  { id: 'gbp', name: 'Google Business Profile setup only (no website)', price: '4,000', billing: 'one-time', note: '100% credited toward any website package within 30 days.' },
  { id: 'extra-page', name: 'Adding a new page to an existing site', price: 'Per package', billing: 'quote', note: 'Up to 2 small edits/month are included in the care plan; adding a new page is priced as per your package.' },
];

export const billingLabel: Record<Billing, string> = {
  'one-time': 'one-time',
  monthly: 'per month',
  yearly: 'per year',
  quote: 'custom quote',
};

/** Trim price strings; callers render "PKR" alongside numeric prices. */
export const formatPrice = (p: string) => p.trim();
