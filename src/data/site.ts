// Site-wide facts. Anything in [SQUARE_BRACKETS] is a placeholder — see PLACEHOLDERS.md.

export const site = {
  url: 'https://web.numanxstudio.com',
  brand: 'NumanX Studio',
  person: 'Muhammad Numan',
  city: 'Quetta',
  region: 'Balochistan',
  country: 'PK',

  // WhatsApp & direct phone in international format
  whatsapp: '923368983061',
  whatsappDisplay: '+92 336 8983061',
  telHref: 'tel:+923368983061',
  vcardHref: '/numanx-studio.vcf',
  replySla: '15–60 min (9 AM–11 PM PKT)',

  social: {
    handle: '@numanxstudio',
    facebook: 'https://www.facebook.com/numanxstudio',
    instagram: 'https://www.instagram.com/numanxstudio',
  },

  // Live products that prove Numan can build things
  proof: [
    {
      name: 'NumanX Converter',
      url: 'https://converter.numanxstudio.com',
      what: 'Free file converter that runs in your browser.',
    },
    {
      name: 'NumanX ToolsHub',
      url: 'https://toolshub.numanxstudio.com',
      what: '70+ free online tools running 100% in your browser.',
    },
    {
      name: 'NumanX CableSpec',
      url: 'https://cablespec.numanxstudio.com',
      what: 'Display dock, cable and bandwidth compatibility checker.',
    },
  ],

  // Promises. Keep these honest — only what you can always deliver.
  // Fastest delivery, in days: Starter takes 4–5 (Business 7–8, Signature 10–14, see packages.ts).
  // Always say "from" with this number, never a range, so no package is promised faster than it is.
  deliveryDays: '4',
  demoHours: '24',
  referralReward: '1 month free care plan',
  paymentMethods: ['JazzCash', 'Easypaisa', 'Bank transfer'],

  // Cloudflare Web Analytics token (Cloudflare dashboard → Web Analytics → web.numanxstudio.com)
  cfAnalyticsToken: '4f381bdbf1354d81a438b09fd84307d0',
} as const;

export const areas = [
  'Jinnah Road',
  'Satellite Town',
  'Samungli Road',
  'Cantt',
  'Brewery Road',
  'Other (Quetta)',
  'Karachi / Lahore / Islamabad',
  'Other Pakistan',
  'UAE / Saudi / Gulf',
  'UK / Europe / US / Other',
] as const;

/** True when a value is still an unfilled [PLACEHOLDER]. */
export const isPlaceholder = (v: string) => /^\[.+\]$/.test(v);
