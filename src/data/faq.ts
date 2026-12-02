// FAQ in English + Urdu. "short: true" items also show on business-type pages.
// Answers must stay true. [PRICE]-style tokens are filled automatically from
// site.ts and packages.ts, so you set each price or number in ONE place.

import { site, isPlaceholder } from './site';
import { packages, carePlan, addOns } from './packages';

export interface Faq {
  q: string;
  qUr: string;
  a: string;
  aUr: string;
  short?: boolean;
}

const rawFaqs: Faq[] = [
  {
    q: 'How much does a website cost?',
    qUr: 'ویب سائٹ کتنے کی بنتی ہے؟',
    a: 'Starter is [STARTER_PRICE] PKR, Business is [BUSINESS_PRICE] PKR, and Signature (interactive brand sites like ANGARA or SAFA) starts from [SIGNATURE_PRICE] PKR, paid once. The care plan is [CARE_PRICE] PKR a month if you want me to host and update it. The demo is free.',
    aUr: 'اسٹارٹر [STARTER_PRICE] روپے، بزنس [BUSINESS_PRICE] روپے، اور سگنیچر (ANGARA اور SAFA جیسے پریمیم ڈیزائن) [SIGNATURE_PRICE] روپے سے شروع، ایک بار کی ادائیگی۔ ماہانہ دیکھ بھال [CARE_PRICE] روپے مہینہ۔ ڈیمو بالکل مفت ہے۔',
    short: true,
  },
  {
    q: 'What if I don’t like the demo?',
    qUr: 'اگر ڈیمو پسند نہ آئے تو؟',
    a: 'Then you don’t pay anything. Tell me what to change and I’ll fix it, or simply walk away. No payment is taken before you approve.',
    aUr: 'تو آپ کچھ بھی ادا نہیں کریں گے۔ بتائیں کیا بدلنا ہے، میں ٹھیک کر دوں گا، یا آپ بغیر کسی پیسے کے چھوڑ سکتے ہیں۔',
    short: true,
  },
  {
    q: 'How long does it take?',
    qUr: 'کتنے دن لگتے ہیں؟',
    a: 'You get a free demo within 24 hours of sending your details. After you approve and pay, Starter goes live in 4–5 days, Business in 7–8 days, and Signature (ANGARA/SAFA style) in 10–14 days.',
    aUr: 'تفصیلات بھیجنے کے 24 گھنٹے میں مفت ڈیمو۔ منظوری اور ادائیگی کے بعد اسٹارٹر 4 سے 5 دن میں، بزنس 7 سے 8 دن میں، اور سگنیچر ویب سائٹ 10 سے 14 دن میں لائیو ہوتی ہے۔',
    short: true,
  },
  {
    q: 'I already have a Facebook page. Why do I need a website?',
    qUr: 'میرا فیس بک پیج ہے، ویب سائٹ کیوں چاہیے؟',
    a: 'Keep your Facebook page. A website works alongside it. Google shows websites when people search “near me”, your posts don’t get buried, and the site belongs to you, not to Facebook.',
    aUr: 'فیس بک پیج رکھیں۔ ویب سائٹ اس کے ساتھ کام کرتی ہے۔ گوگل پر لوگ ویب سائٹ ڈھونڈتے ہیں، پوسٹیں نیچے نہیں جاتیں، اور ویب سائٹ آپ کی اپنی ہوتی ہے۔',
    short: true,
  },
  {
    q: 'Who will update the site later?',
    qUr: 'بعد میں ویب سائٹ کون اپڈیٹ کرے گا؟',
    a: 'I will. With the monthly care plan, you send changes on WhatsApp (new prices, photos, timings) and I update the site for you. You never need to touch anything technical.',
    aUr: 'میں کروں گا۔ ماہانہ پلان میں آپ واٹس ایپ پر تبدیلی بھیجیں، میں ویب سائٹ اپڈیٹ کر دوں گا۔ آپ کو کچھ تکنیکی کرنے کی ضرورت نہیں۔',
    short: true,
  },
  {
    q: 'What about the domain and hosting?',
    qUr: 'ڈومین اور ہوسٹنگ کا کیا ہوگا؟',
    a: 'The domain (yourbusiness.com or .pk) is registered in your name and renews every year: [DOMAIN_PRICE] PKR per year. Hosting is included in the monthly care plan.',
    aUr: 'ڈومین آپ کے نام پر رجسٹر ہوگا اور ہر سال رینیو ہوتا ہے: [DOMAIN_PRICE] روپے سالانہ۔ ہوسٹنگ ماہانہ پلان میں شامل ہے۔',
  },
  {
    q: 'Who owns the website?',
    qUr: 'ویب سائٹ کس کی ملکیت ہوگی؟',
    a: 'You do. The domain is in your name, and the content, photos and design are yours once you have paid.',
    aUr: 'آپ کی۔ ڈومین آپ کے نام پر ہوگا، اور ادائیگی کے بعد مواد، تصاویر اور ڈیزائن آپ کے ہیں۔',
  },
  {
    q: 'How do I pay?',
    qUr: 'ادائیگی کیسے کروں؟',
    a: 'JazzCash, Easypaisa or bank transfer. You pay only after you approve the demo: 50% after you approve the demo, and 50% when your site goes live.',
    aUr: 'جاز کیش، ایزی پیسہ یا بینک ٹرانسفر۔ ڈیمو منظور ہونے پر 50% اور ویب سائٹ لائیو ہونے پر باقی 50%۔',
  },
  {
    q: 'What do I need to give you?',
    qUr: 'مجھے کیا دینا ہوگا؟',
    a: 'Your business name, phone number, location, a few photos, and your menu, services or price list. No logo? That’s fine, I can make one (add-on) or use a clean text logo.',
    aUr: 'کاروبار کا نام، فون نمبر، پتہ، چند تصاویر، اور مینو یا سروسز کی فہرست۔ لوگو نہیں ہے؟ کوئی بات نہیں۔',
  },
  {
    q: 'Can I change things after the site is live?',
    qUr: 'لائیو ہونے کے بعد تبدیلی ہو سکتی ہے؟',
    a: 'Yes. Up to 2 small edits a month are included in the monthly care plan. Adding a new page is priced according to your package. Without the plan, I quote each change before doing it.',
    aUr: 'جی ہاں۔ ماہانہ پلان میں ہر مہینے 2 چھوٹی تبدیلیاں شامل ہیں۔ نیا صفحہ شامل کرنے کی قیمت آپ کے پیکج کے مطابق ہوتی ہے۔ پلان کے بغیر ہر تبدیلی کی قیمت پہلے بتاؤں گا۔',
  },
];

const values: Record<string, string> = {
  STARTER_PRICE: packages.find((p) => p.id === 'starter')!.price,
  BUSINESS_PRICE: packages.find((p) => p.id === 'business')!.price,
  SIGNATURE_PRICE: packages.find((p) => p.id === 'signature')!.price,
  CARE_PRICE: carePlan.price,
  DOMAIN_PRICE: addOns.find((a) => a.id === 'domain')!.price,
  DELIVERY_DAYS: site.deliveryDays,
};

/** Swap [TOKEN] for its real value once it has been filled in; otherwise leave the token visible. */
const fill = (s: string) =>
  s.replace(/\[([A-Z_]+)\]/g, (token, key: string) => (values[key] && !isPlaceholder(values[key]) ? values[key] : token));

export const faqs: Faq[] = rawFaqs.map((f) => ({ ...f, a: fill(f.a), aUr: fill(f.aUr) }));
