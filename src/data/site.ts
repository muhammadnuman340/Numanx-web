// Site-wide facts. Anything in [SQUARE_BRACKETS] is a placeholder — see PLACEHOLDERS.md.

export const site = {
  url: 'https://web.numanxstudio.com',
  brand: 'NumanX Studio',
  person: 'Muhammad Numan',
  city: 'Quetta',
  region: 'Balochistan',
  country: 'PK',

  // WhatsApp number in international format, digits only (wa.me format)
  whatsapp: '923368983061',
  whatsappDisplay: '+92 336 8983061',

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
      what: 'A free file converter that runs in your browser.',
    },
    {
      name: 'NumanX Tools',
      url: '[NUMANX_TOOLS_URL]',
      what: 'A collection of free online tools.',
    },
  ],

  // Promises. Keep these honest — only what you can always deliver.
  deliveryDays: '[DELIVERY_DAYS]', // e.g. "7"
  demoHours: '48',
  referralReward: '[REFERRAL_REWARD]',
  paymentMethods: ['JazzCash', 'Easypaisa', 'Bank transfer'],

  // Cloudflare Web Analytics token (Cloudflare dashboard → Web Analytics → add site)
  cfAnalyticsToken: '[CF_ANALYTICS_TOKEN]',
} as const;

export const areas = [
  'Jinnah Road',
  'Satellite Town',
  'Samungli Road',
  'Cantt',
  'Brewery Road',
  'Other',
] as const;

/** True when a value is still an unfilled [PLACEHOLDER]. */
export const isPlaceholder = (v: string) => /^\[.+\]$/.test(v);
