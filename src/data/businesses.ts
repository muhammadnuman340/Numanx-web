// One entry per business-type page. src/pages/[slug].astro renders all of them.
// To add a new business type: copy an entry, change the slug and copy. Nothing else.

import type { IconName } from '../lib/icons';

export interface Feature {
  icon: IconName;
  title: string;
  ur: string; // short Urdu title
  text: string;
}

export interface Business {
  slug: string;
  name: string; // plural, used in nav and grid: "Restaurants"
  nameUr: string;
  noun: string; // singular, used in sentences: "restaurant"
  icon: IconName;
  examples: string; // who this page is for
  seo: { title: string; description: string };
  h1: string;
  h1Ur: string;
  intro: string;
  introUr: string;
  pain: { title: string; text: string; ur: string };
  features: Feature[];
  /** accent: the sample site's own brand colour in the mock phone (display only, white text sits on it). */
  sample: { label: string; tagline: string; sections: string[]; cta: string; accent: string };
  waMessage: string;
  faqs: TradeFaq[]; // 3 to 5 questions only this kind of business asks, in English and Urdu
}

export interface TradeFaq {
  q: string;
  qUr: string;
  a: string;
  aUr: string;
}

export const businesses: Business[] = [
  {
    slug: 'restaurants',
    name: 'Restaurants',
    nameUr: 'ریسٹورنٹ',
    noun: 'restaurant',
    icon: 'utensils',
    examples: 'Restaurants, cafes, bakeries, karahi and BBQ points, fast food',
    seo: {
      title: 'Restaurant Website Quetta | Menu + WhatsApp Orders | NumanX Studio',
      description:
        'Restaurant, cafe and bakery websites in Quetta. Your menu online, orders straight to WhatsApp, Google Maps setup. Free demo first, pay only if you like it.',
    },
    h1: 'Restaurant website in Quetta: your menu online, orders on WhatsApp',
    h1Ur: 'آپ کا مینو آن لائن، آرڈر سیدھے واٹس ایپ پر',
    intro:
      'Hungry customers search Google before they order. Show them your menu, your prices and a button that sends their order to your WhatsApp.',
    pain: {
      title: 'At 9pm, people search “karahi near me”. They order from whoever shows up.',
      text: 'If your menu, number and location are not online, a hungry customer will not wait. They pick the place they can see.',
      ur: 'رات کو لوگ گوگل پر کھانا ڈھونڈتے ہیں۔ اگر آپ کا مینو اور نمبر آن لائن نہیں، تو وہ کسی اور سے آرڈر کر لیتے ہیں۔',
    },
    features: [
      { icon: 'menu-list', title: 'Online menu with prices', ur: 'قیمتوں کے ساتھ آن لائن مینو', text: 'Every dish, deal and family package in one clean list. Prices change? Send me a message and I update it.' },
      { icon: 'whatsapp', title: 'Order on WhatsApp', ur: 'واٹس ایپ پر آرڈر', text: 'Customers tap a button and their order arrives on your WhatsApp. No app, no commission.' },
      { icon: 'map-pin', title: 'Google Maps + opening hours', ur: 'گوگل میپ اور اوقات', text: 'Your location, delivery areas and timings, so people find you and know when you are open.' },
      { icon: 'image', title: 'Photos of your food', ur: 'آپ کے کھانے کی تصاویر', text: 'Good photos sell food. Your best dishes, front and centre.' },
    ],
    sample: {
      label: 'Family Restaurant',
      tagline: 'Karahi · BBQ · Family hall',
      sections: ['Menu', 'Deals', 'Order on WhatsApp', 'Location'],
      cta: 'Order now',
      accent: '#a93a1c',
    },
    waMessage: 'Hi Numan, I saw your Restaurants page. I want a free demo for my restaurant.',
    introUr: "بھوکے گاہک آرڈر سے پہلے گوگل پر ڈھونڈتے ہیں۔ انہیں اپنا مینو، قیمتیں اور ایک بٹن دکھائیں جو آرڈر سیدھا آپ کے واٹس ایپ پر بھیجے۔",
    faqs: [
      { q: "Can customers order food from the website?", qUr: "کیا گاہک ویب سائٹ سے کھانا آرڈر کر سکتے ہیں؟", a: "Yes. They pick dishes and the order arrives on your WhatsApp with the total. You confirm it and deliver the way you do now. No app and no commission.", aUr: "جی ہاں۔ گاہک کھانا چنتے ہیں اور آرڈر کل رقم کے ساتھ آپ کے واٹس ایپ پر آ جاتا ہے۔ آپ تصدیق کریں اور پہلے کی طرح ڈیلیور کریں۔ نہ کوئی ایپ، نہ کمیشن۔" },
      { q: "Can I change menu prices later?", qUr: "کیا بعد میں مینو کی قیمتیں بدل سکتا ہوں؟", a: "Yes. Send the new prices on WhatsApp and I update the site. The care plan includes up to 2 small edits a month.", aUr: "جی ہاں۔ نئی قیمتیں واٹس ایپ پر بھیجیں، میں ویب سائٹ اپڈیٹ کر دوں گا۔ ماہانہ پلان میں ہر مہینے 2 چھوٹی تبدیلیاں شامل ہیں۔" },
      { q: "Can people book a table?", qUr: "کیا لوگ ٹیبل بک کر سکتے ہیں؟", a: "Yes, on Business and Signature. A booking form sends the date, time and number of guests to your WhatsApp, and you confirm it yourself.", aUr: "جی ہاں، بزنس اور سگنیچر پیکج میں۔ بکنگ فارم تاریخ، وقت اور مہمانوں کی تعداد آپ کے واٹس ایپ پر بھیجتا ہے، اور تصدیق آپ خود کرتے ہیں۔" },
    ],
  },
  {
    slug: 'clinics',
    name: 'Clinics & labs',
    nameUr: 'کلینک اور لیبارٹری',
    noun: 'clinic',
    icon: 'stethoscope',
    examples: 'Clinics, dental clinics, diagnostic labs, physiotherapy centres',
    seo: {
      title: 'Clinic Website Quetta | Doctor & Lab Websites with Booking | NumanX Studio',
      description:
        'Websites for clinics and labs in Quetta. Doctor timings, services, appointment booking on WhatsApp and Google Maps. Free demo first, pay only if you approve.',
    },
    h1: 'Clinic and lab websites in Quetta, with appointment booking',
    h1Ur: 'مریض آپ کو آسانی سے ڈھونڈیں اور وقت لیں',
    intro:
      'Patients want three things: your timings, your location and an easy way to book. Give them all three on one page.',
    pain: {
      title: 'Patients call again and again just to ask your timings.',
      text: 'New patients choose the clinic they can find on Google, with timings, fees and a map. If you are not there, they go elsewhere.',
      ur: 'مریض بار بار فون کر کے اوقات پوچھتے ہیں۔ نئے مریض وہی کلینک چنتے ہیں جو گوگل پر نظر آئے۔',
    },
    features: [
      { icon: 'calendar', title: 'Appointment booking', ur: 'اپائنٹمنٹ بکنگ', text: 'Patients pick a doctor and a time, and the request comes to your WhatsApp. You confirm it.' },
      { icon: 'clock', title: 'Doctor timings', ur: 'ڈاکٹر کے اوقات', text: 'Each doctor’s days and hours, always up to date. Fewer “are you open?” calls.' },
      { icon: 'clipboard', title: 'Services, tests and fees', ur: 'سروسز، ٹیسٹ اور فیس', text: 'List your services or lab tests clearly so patients know what you offer before they come.' },
      { icon: 'map-pin', title: 'Google Maps + directions', ur: 'گوگل میپ اور راستہ', text: 'One tap opens directions to your clinic. No more explaining the way on the phone.' },
    ],
    sample: {
      label: 'Family Clinic',
      tagline: 'General physician · Lab tests',
      sections: ['Doctors', 'Timings', 'Book appointment', 'Location'],
      cta: 'Book appointment',
      accent: '#0b6b80',
    },
    waMessage: 'Hi Numan, I saw your Clinics page. I want a free demo for my clinic.',
    introUr: "مریض تین چیزیں چاہتے ہیں: آپ کے اوقات، آپ کی جگہ، اور وقت لینے کا آسان طریقہ۔ تینوں ایک صفحے پر دیں۔",
    faqs: [
      { q: "Can patients book appointments online?", qUr: "کیا مریض آن لائن اپائنٹمنٹ لے سکتے ہیں؟", a: "Yes. They choose a doctor or service and a time, and the request comes to your WhatsApp. You confirm it, so the schedule stays in your hands.", aUr: "جی ہاں۔ مریض ڈاکٹر یا سروس اور وقت چنتے ہیں، اور درخواست آپ کے واٹس ایپ پر آتی ہے۔ تصدیق آپ کرتے ہیں، اس لیے شیڈول آپ کے ہاتھ میں رہتا ہے۔" },
      { q: "Can the site show each doctor's timings and fee?", qUr: "کیا ویب سائٹ پر ہر ڈاکٹر کے اوقات اور فیس دکھ سکتی ہے؟", a: "Yes. Each doctor's days, hours and fee are listed, and I update them when they change.", aUr: "جی ہاں۔ ہر ڈاکٹر کے دن، اوقات اور فیس لکھی ہوتی ہے، اور بدلنے پر میں اپڈیٹ کر دیتا ہوں۔" },
      { q: "Can a lab list its tests and prices?", qUr: "کیا لیبارٹری اپنے ٹیسٹ اور قیمتیں دکھا سکتی ہے؟", a: "Yes. Tests can be listed with the price, fasting rule and report time, like the Meridian Diagnostics sample.", aUr: "جی ہاں۔ ٹیسٹ قیمت، خالی پیٹ کی شرط اور رپورٹ کے وقت کے ساتھ لکھے جا سکتے ہیں، جیسے Meridian Diagnostics کے نمونے میں۔" },
    ],
  },
  {
    slug: 'schools',
    name: 'Schools',
    nameUr: 'اسکول',
    noun: 'school',
    icon: 'graduation',
    examples: 'Private schools, colleges, Montessori and pre-schools',
    seo: {
      title: 'School Website Quetta | Admission Form + Fee Info | NumanX Studio',
      description:
        'School websites in Quetta with an online admission form, fee structure, notices and gallery. Urdu + English. Free demo first, pay only if you approve.',
    },
    h1: 'School websites in Quetta, with an online admission form',
    h1Ur: 'والدین آپ کے اسکول کو آن لائن دیکھیں اور داخلہ لیں',
    intro:
      'Parents compare schools on their phone before they visit. Show them your campus, your teachers and an easy admission form.',
    pain: {
      title: 'Parents compare schools online before they ever visit.',
      text: 'A school with no website looks smaller than it really is. Parents trust what they can see.',
      ur: 'والدین داخلے سے پہلے آن لائن اسکول دیکھتے ہیں۔ ویب سائٹ کے بغیر آپ کا اسکول نظر ہی نہیں آتا۔',
    },
    features: [
      { icon: 'form', title: 'Online admission form', ur: 'آن لائن داخلہ فارم', text: 'Parents fill in the form on their phone. The details come to your WhatsApp, ready to follow up.' },
      { icon: 'wallet', title: 'Fee structure', ur: 'فیس کی تفصیل', text: 'Clear class-wise fees, so parents don’t have to call to ask.' },
      { icon: 'megaphone', title: 'Notices and events', ur: 'نوٹس اور تقریبات', text: 'Holidays, results day, admissions open. One link you can share in every parents’ group.' },
      { icon: 'image', title: 'Campus gallery', ur: 'کیمپس کی تصاویر', text: 'Classrooms, labs, sports day. Let parents see the school before they visit.' },
    ],
    sample: {
      label: 'Model School',
      tagline: 'Playgroup to Matric',
      sections: ['Admissions', 'Fee structure', 'Notices', 'Gallery'],
      cta: 'Apply for admission',
      accent: '#1d4f91',
    },
    waMessage: 'Hi Numan, I saw your Schools page. I want a free demo for my school.',
    introUr: "والدین اسکول جانے سے پہلے فون پر اسکولوں کا موازنہ کرتے ہیں۔ انہیں اپنا کیمپس، اساتذہ اور داخلے کا آسان فارم دکھائیں۔",
    faqs: [
      { q: "Can parents apply for admission online?", qUr: "کیا والدین آن لائن داخلے کی درخواست دے سکتے ہیں؟", a: "Yes. The admission form sends the child's name, class and the parent's number to your WhatsApp. Your office follows up as usual.", aUr: "جی ہاں۔ داخلہ فارم بچے کا نام، کلاس اور والدین کا نمبر آپ کے واٹس ایپ پر بھیجتا ہے۔ آپ کا دفتر پہلے کی طرح رابطہ کرتا ہے۔" },
      { q: "Can the website show our fee structure?", qUr: "کیا ویب سائٹ پر فیس کا ڈھانچہ دکھ سکتا ہے؟", a: "Yes. Fees can be listed by class, and a Business site can include a fee calculator like The Crescent School sample.", aUr: "جی ہاں۔ کلاس کے حساب سے فیس لکھی جا سکتی ہے، اور بزنس ویب سائٹ میں The Crescent School کے نمونے جیسا فیس کیلکولیٹر بھی ہو سکتا ہے۔" },
      { q: "Can we post notices and holidays?", qUr: "کیا ہم نوٹس اور چھٹیوں کا اعلان لگا سکتے ہیں؟", a: "Yes. Send them to me on WhatsApp and I add them. The care plan includes up to 2 small edits a month.", aUr: "جی ہاں۔ واٹس ایپ پر بھیجیں، میں لگا دوں گا۔ ماہانہ پلان میں ہر مہینے 2 چھوٹی تبدیلیاں شامل ہیں۔" },
    ],
  },
  {
    slug: 'shops',
    name: 'Shops',
    nameUr: 'دکانیں',
    noun: 'shop',
    icon: 'store',
    examples: 'Dry fruit, handicraft, carpet, mobile and electronics shops',
    seo: {
      title: 'Shop Website Quetta | Dry Fruit, Handicraft & Mobile Shops | NumanX Studio',
      description:
        'Product catalogue websites for Quetta shops: dry fruit, handicrafts, carpets, mobile phones. Orders on WhatsApp, sell beyond Quetta. Free demo first.',
    },
    h1: 'Shop websites in Quetta: your products online, orders on WhatsApp',
    h1Ur: 'آپ کی دکان، پورے پاکستان کے لیے کھلی',
    intro:
      'Show your products with photos and prices. Customers in Quetta, Karachi or Dubai can order with one tap on WhatsApp.',
    pain: {
      title: 'People across Pakistan want Quetta’s dry fruit and handicrafts. They can’t find your shop.',
      text: 'Customers check prices online before they buy, even from inside Quetta. If your shop isn’t there, the sale goes to someone who is.',
      ur: 'کراچی، لاہور اور بیرون ملک لوگ کوئٹہ کا ڈرائی فروٹ اور ہینڈی کرافٹ چاہتے ہیں، مگر آپ کی دکان انہیں ملتی نہیں۔',
    },
    features: [
      { icon: 'shopping-bag', title: 'Product catalogue', ur: 'پروڈکٹ کیٹلاگ', text: 'Photos, prices and short descriptions, arranged by category. Easy to browse on a phone.' },
      { icon: 'whatsapp', title: 'Order on WhatsApp', ur: 'واٹس ایپ پر آرڈر', text: 'Each product has an order button. The customer’s message arrives with the product name already in it.' },
      { icon: 'truck', title: 'Delivery and payment info', ur: 'ڈیلیوری اور ادائیگی', text: 'Cash on delivery, courier to other cities, JazzCash or Easypaisa. Spell it out once, answer fewer questions.' },
      { icon: 'globe', title: 'Sell beyond Quetta', ur: 'کوئٹہ سے باہر بیچیں', text: 'A link you can share anywhere. Customers in other cities can order without visiting.' },
    ],
    sample: {
      label: 'Dry Fruit House',
      tagline: 'Almonds · Pine nuts · Dried apricots',
      sections: ['Products', 'Gift boxes', 'Order on WhatsApp', 'Delivery'],
      cta: 'Order on WhatsApp',
      accent: '#8a5414',
    },
    waMessage: 'Hi Numan, I saw your Shops page. I want a free demo for my shop.',
    introUr: "اپنی چیزیں تصویروں اور قیمتوں کے ساتھ دکھائیں۔ کوئٹہ، کراچی یا دبئی کے گاہک ایک ٹیپ میں واٹس ایپ پر آرڈر کر سکتے ہیں۔",
    faqs: [
      { q: "Can customers order from my shop online?", qUr: "کیا گاہک میری دکان سے آن لائن آرڈر کر سکتے ہیں؟", a: "Yes. They pick items and the order comes to your WhatsApp. You confirm the price and the delivery.", aUr: "جی ہاں۔ گاہک چیزیں چنتے ہیں اور آرڈر آپ کے واٹس ایپ پر آتا ہے۔ قیمت اور ڈیلیوری کی تصدیق آپ کرتے ہیں۔" },
      { q: "Can I show today's prices?", qUr: "کیا میں آج کے ریٹ دکھا سکتا ہوں؟", a: "Yes. A price board like the Signal Mobiles or Khyber Meva samples. Send changes on WhatsApp and I update them.", aUr: "جی ہاں۔ Signal Mobiles یا Khyber Meva کے نمونوں جیسا ریٹ بورڈ۔ تبدیلیاں واٹس ایپ پر بھیجیں، میں اپڈیٹ کر دوں گا۔" },
      { q: "Do I need a payment gateway?", qUr: "کیا مجھے پیمنٹ گیٹ وے چاہیے؟", a: "No. Orders come to WhatsApp, and you take payment the way you already do: cash on delivery, JazzCash, Easypaisa or bank transfer.", aUr: "نہیں۔ آرڈر واٹس ایپ پر آتے ہیں، اور ادائیگی آپ پہلے کی طرح لیتے ہیں: کیش آن ڈیلیوری، جاز کیش، ایزی پیسہ یا بینک ٹرانسفر۔" },
    ],
  },
  {
    slug: 'real-estate',
    name: 'Real estate',
    nameUr: 'رئیل اسٹیٹ',
    noun: 'real estate agency',
    icon: 'building',
    examples: 'Property dealers, real estate agents, builders',
    seo: {
      title: 'Real Estate Website Quetta | Property Listings for Agents | NumanX Studio',
      description:
        'Real estate websites for Quetta property dealers. Listings with photos, price and area, WhatsApp inquiry on every property. Free demo first.',
    },
    h1: 'Real estate websites in Quetta, with all your property listings',
    h1Ur: 'آپ کی ہر پراپرٹی، ایک جگہ، آپ کے نمبر کے ساتھ',
    intro:
      'Put every plot, house and shop you are selling on one page, with photos, price and area, and your WhatsApp on each listing.',
    pain: {
      title: 'Buyers scroll past dozens of Facebook posts. Your listing gets lost.',
      text: 'A website keeps every property in one place, sorted by area and price, with your number on each one. Buyers come back to it.',
      ur: 'فیس بک پر آپ کی پوسٹ چند گھنٹوں میں نیچے چلی جاتی ہے۔ ویب سائٹ پر ہر پراپرٹی ہمیشہ سامنے رہتی ہے۔',
    },
    features: [
      { icon: 'home', title: 'Property listings', ur: 'پراپرٹی کی فہرست', text: 'Photos, price, size and area for every plot, house or shop. Sold ones come off in minutes.' },
      { icon: 'map-pin', title: 'Sorted by area', ur: 'علاقے کے حساب سے', text: 'Satellite Town, Cantt, Samungli Road, Jinnah Town. Buyers find what they want quickly.' },
      { icon: 'whatsapp', title: 'Inquiry on every listing', ur: 'ہر پراپرٹی پر رابطہ', text: 'The buyer taps “Ask about this” and you get a WhatsApp message with the property name in it.' },
      { icon: 'badge-check', title: 'Your agency profile', ur: 'آپ کی ایجنسی کا تعارف', text: 'Who you are, how long you have worked, where your office is. Buyers deal with people they trust.' },
    ],
    sample: {
      label: 'Property Advisors',
      tagline: 'Plots · Houses · Commercial',
      sections: ['Listings', 'By area', 'Ask on WhatsApp', 'About us'],
      cta: 'Ask about this property',
      accent: '#2f4a5f',
    },
    waMessage: 'Hi Numan, I saw your Real Estate page. I want a free demo for my property business.',
    introUr: "جو پلاٹ، مکان اور دکانیں آپ بیچ رہے ہیں، سب ایک صفحے پر رکھیں، تصویر، قیمت اور علاقے کے ساتھ، اور ہر لسٹنگ پر آپ کا واٹس ایپ۔",
    faqs: [
      { q: "Can I list plots and houses?", qUr: "کیا میں پلاٹ اور مکان لسٹ کر سکتا ہوں؟", a: "Yes. Each listing gets photos, size, price and location, with a WhatsApp button that names the listing.", aUr: "جی ہاں۔ ہر لسٹنگ میں تصاویر، سائز، قیمت اور جگہ ہوتی ہے، اور واٹس ایپ بٹن جو اسی لسٹنگ کا نام بھیجتا ہے۔" },
      { q: "Can buyers compare two listings?", qUr: "کیا خریدار دو لسٹنگز کا موازنہ کر سکتے ہیں؟", a: "On a Signature site, yes. Buyers can put two listings side by side on one sheet, like the Keystone Property Advisors sample.", aUr: "سگنیچر ویب سائٹ میں جی ہاں۔ خریدار دو لسٹنگز ایک شیٹ پر ساتھ ساتھ دیکھ سکتے ہیں، جیسے Keystone Property Advisors کے نمونے میں۔" },
      { q: "Who adds new listings?", qUr: "نئی لسٹنگز کون لگائے گا؟", a: "I do. Send the photos and details on WhatsApp. The care plan includes up to 2 small edits a month, and I tell you the price of anything bigger first.", aUr: "میں لگاؤں گا۔ تصاویر اور تفصیل واٹس ایپ پر بھیجیں۔ ماہانہ پلان میں ہر مہینے 2 چھوٹی تبدیلیاں شامل ہیں، اور بڑے کام کی قیمت پہلے بتاؤں گا۔" },
    ],
  },
  {
    slug: 'salons',
    name: 'Salons',
    nameUr: 'سیلون اور پارلر',
    noun: 'salon',
    icon: 'scissors',
    examples: 'Beauty parlours, barber shops, bridal makeup studios',
    seo: {
      title: 'Salon Website Quetta | Beauty Parlour & Barber Websites | NumanX Studio',
      description:
        'Websites for salons and beauty parlours in Quetta. Price list, photos of your work and booking on WhatsApp. Free demo first, pay only if you approve.',
    },
    h1: 'Salon and parlour websites in Quetta, with booking on WhatsApp',
    h1Ur: 'آپ کا کام دکھائیں، بکنگ واٹس ایپ پر لیں',
    intro:
      'New customers want to see your work and your prices before they book. Show both, and let them book with one tap.',
    pain: {
      title: 'Your best work gets buried under new Instagram posts.',
      text: 'New customers want photos and a price list before they book. A website keeps your best work and your rates in one place.',
      ur: 'نئے کسٹمر بکنگ سے پہلے آپ کا کام اور ریٹ دیکھنا چاہتے ہیں۔ ویب سائٹ پر سب کچھ ایک جگہ ہوتا ہے۔',
    },
    features: [
      { icon: 'menu-list', title: 'Services and price list', ur: 'سروسز اور ریٹ', text: 'Hair, makeup, bridal packages, facials. Clear prices mean fewer “how much?” messages.' },
      { icon: 'calendar', title: 'Booking on WhatsApp', ur: 'واٹس ایپ پر بکنگ', text: 'Customers choose a service and a day, and the request comes to your WhatsApp.' },
      { icon: 'image', title: 'Gallery of your work', ur: 'آپ کے کام کی تصاویر', text: 'Your best looks, all in one place. Nothing gets buried.' },
      { icon: 'clock', title: 'Timings and location', ur: 'اوقات اور پتہ', text: 'Opening hours, ladies-only times and a map to your door.' },
    ],
    sample: {
      label: 'Beauty Lounge',
      tagline: 'Hair · Makeup · Bridal',
      sections: ['Services', 'Price list', 'Book on WhatsApp', 'Gallery'],
      cta: 'Book your slot',
      accent: '#a8385f',
    },
    waMessage: 'Hi Numan, I saw your Salons page. I want a free demo for my salon.',
    introUr: "نئے گاہک بکنگ سے پہلے آپ کا کام اور قیمتیں دیکھنا چاہتے ہیں۔ دونوں دکھائیں، اور ایک ٹیپ میں بکنگ کرنے دیں۔",
    faqs: [
      { q: "Can clients book online?", qUr: "کیا گاہک آن لائن بکنگ کر سکتے ہیں؟", a: "Yes. They choose a service and a time, and the booking request comes to your WhatsApp for you to confirm.", aUr: "جی ہاں۔ گاہک سروس اور وقت چنتے ہیں، اور بکنگ کی درخواست آپ کے واٹس ایپ پر آتی ہے، تصدیق آپ کرتے ہیں۔" },
      { q: "Can I show bridal packages with prices?", qUr: "کیا میں برائیڈل پیکج قیمتوں کے ساتھ دکھا سکتی ہوں؟", a: "Yes. Like the Rose & Mehndi sample, a bride can enter her wedding date and see each visit with its price.", aUr: "جی ہاں۔ Rose & Mehndi کے نمونے کی طرح دلہن شادی کی تاریخ ڈال کر ہر وزٹ اور اس کی قیمت دیکھ سکتی ہے۔" },
      { q: "Will it suit a ladies-only salon?", qUr: "کیا یہ صرف خواتین کے سیلون کے لیے ٹھیک ہے؟", a: "Yes. The site can say ladies only, mention female staff and use photos without faces. You decide what is shown.", aUr: "جی ہاں۔ ویب سائٹ پر صرف خواتین اور خاتون عملہ لکھا جا سکتا ہے، اور تصاویر بغیر چہرے کے۔ کیا دکھانا ہے، یہ آپ طے کرتی ہیں۔" },
    ],
  },
  {
    slug: 'pharmacies',
    name: 'Pharmacies',
    nameUr: 'فارمیسی اور میڈیکل اسٹور',
    noun: 'pharmacy',
    icon: 'pill',
    examples: 'Pharmacies, medical stores, surgical stores',
    seo: {
      title: 'Pharmacy Website Quetta | Medical Store Websites | NumanX Studio',
      description:
        'Websites for pharmacies and medical stores in Quetta. Opening hours, Google Maps, and orders on WhatsApp with a prescription photo. Free demo first.',
    },
    h1: 'Pharmacy websites in Quetta: easy to find, easy to order',
    h1Ur: 'لوگ آپ کا میڈیکل اسٹور ڈھونڈیں اور واٹس ایپ پر دوا منگوائیں',
    intro:
      'When someone needs medicine, they search for the nearest open pharmacy. Make sure it is yours, with your hours and a WhatsApp order button.',
    pain: {
      title: 'At night, people search “pharmacy open near me”. Does Google show yours?',
      text: 'If your timings and number are not online, they call the store that does show up, even if you are closer.',
      ur: 'رات کو لوگ گوگل پر کھلا میڈیکل اسٹور ڈھونڈتے ہیں۔ اگر آپ کا نمبر اور اوقات آن لائن نہیں، تو وہ کسی اور کو فون کرتے ہیں۔',
    },
    features: [
      { icon: 'whatsapp', title: 'Order on WhatsApp', ur: 'واٹس ایپ پر آرڈر', text: 'Customers send a photo of their prescription on WhatsApp. You confirm stock and price.' },
      { icon: 'clock', title: 'Opening hours', ur: 'اوقات', text: 'Open late or 24 hours? Say it clearly. That is what people search for.' },
      { icon: 'truck', title: 'Home delivery areas', ur: 'ہوم ڈیلیوری', text: 'List the areas you deliver to, so customers know before they ask.' },
      { icon: 'map-pin', title: 'Google Maps setup', ur: 'گوگل میپ', text: 'Show up when people search for a pharmacy near them, with directions in one tap.' },
    ],
    sample: {
      label: 'Medical Store',
      tagline: 'Medicines · Surgical · Baby care',
      sections: ['Order on WhatsApp', 'Timings', 'Delivery areas', 'Location'],
      cta: 'Send prescription',
      accent: '#17703f',
    },
    waMessage: 'Hi Numan, I saw your Pharmacies page. I want a free demo for my pharmacy.',
    introUr: "جب کسی کو دوا چاہیے تو وہ قریب کی کھلی فارمیسی ڈھونڈتا ہے۔ یقینی بنائیں کہ وہ آپ کی ہو، اوقات اور واٹس ایپ آرڈر بٹن کے ساتھ۔",
    faqs: [
      { q: "Can customers order medicines online?", qUr: "کیا گاہک آن لائن دوائیں منگوا سکتے ہیں؟", a: "They make a list and send it to your WhatsApp. Your pharmacist checks it and confirms the price before delivery, like the CarePlus Pharmacy sample.", aUr: "گاہک لسٹ بنا کر آپ کے واٹس ایپ پر بھیجتے ہیں۔ آپ کا فارماسسٹ چیک کر کے ڈیلیوری سے پہلے قیمت کی تصدیق کرتا ہے، جیسے CarePlus Pharmacy کے نمونے میں۔" },
      { q: "What about prescriptions?", qUr: "نسخے کا کیا ہوگا؟", a: "A website link cannot attach a photo to a WhatsApp message, so the site asks customers to send the prescription photo in the WhatsApp chat.", aUr: "ویب سائٹ کا لنک واٹس ایپ میسج کے ساتھ تصویر نہیں لگا سکتا، اس لیے ویب سائٹ گاہک کو کہتی ہے کہ نسخے کی تصویر واٹس ایپ چیٹ میں بھیجیں۔" },
      { q: "Can I show 24-hour timings and delivery areas?", qUr: "کیا میں 24 گھنٹے کے اوقات اور ڈیلیوری ایریا دکھا سکتا ہوں؟", a: "Yes. Your timings, delivery areas and number are listed clearly, with a call button and a WhatsApp button.", aUr: "جی ہاں۔ آپ کے اوقات، ڈیلیوری ایریا اور نمبر صاف لکھے ہوتے ہیں، کال اور واٹس ایپ بٹن کے ساتھ۔" },
    ],
  },
  {
    slug: 'academies',
    name: 'Academies',
    nameUr: 'اکیڈمی',
    noun: 'academy',
    icon: 'book',
    examples: 'Tuition academies, coaching centres, computer and language institutes',
    seo: {
      title: 'Academy Website Quetta | Tuition & Coaching Centre Websites | NumanX Studio',
      description:
        'Websites for tuition academies and coaching centres in Quetta. Courses, batch timings, fees and online registration. Free demo first, pay only if you approve.',
    },
    h1: 'Tuition academy websites in Quetta, with online registration',
    h1Ur: 'طلبہ آپ کی اکیڈمی ڈھونڈیں اور آن لائن رجسٹر ہوں',
    intro:
      'Students and parents search by subject and area. Show your courses, batch timings and fees, and let them register on their phone.',
    pain: {
      title: 'Without a website, your batches fill by word of mouth only.',
      text: 'Students search for “MDCAT academy Quetta” or “FSc tuition Satellite Town”. The academies they find get the admissions.',
      ur: 'طلبہ گوگل پر مضمون اور علاقے کے حساب سے اکیڈمی ڈھونڈتے ہیں۔ جو نظر آتی ہے، داخلے وہیں ہوتے ہیں۔',
    },
    features: [
      { icon: 'book', title: 'Courses and subjects', ur: 'کورسز اور مضامین', text: 'Matric, FSc, MDCAT, ECAT, computer or English courses. Each with what it covers.' },
      { icon: 'clock', title: 'Batch timings and fees', ur: 'کلاس کے اوقات اور فیس', text: 'Morning and evening batches, start dates and fees. Clear, so fewer calls.' },
      { icon: 'form', title: 'Online registration', ur: 'آن لائن رجسٹریشن', text: 'Students register on their phone. The details arrive on your WhatsApp.' },
      { icon: 'users', title: 'Your teachers', ur: 'آپ کے اساتذہ', text: 'Introduce your teachers and their subjects. Parents choose teachers they trust.' },
    ],
    sample: {
      label: 'Science Academy',
      tagline: 'Matric · FSc · MDCAT prep',
      sections: ['Courses', 'Batch timings', 'Register', 'Teachers'],
      cta: 'Register now',
      accent: '#0d6b63',
    },
    waMessage: 'Hi Numan, I saw your Academies page. I want a free demo for my academy.',
    introUr: "طلبہ اور والدین مضمون اور علاقے سے ڈھونڈتے ہیں۔ اپنے کورس، بیچ کے اوقات اور فیس دکھائیں، اور فون سے رجسٹریشن ہونے دیں۔",
    faqs: [
      { q: "Can students see the timetable?", qUr: "کیا طلبہ ٹائم ٹیبل دیکھ سکتے ہیں؟", a: "Yes. A weekly timetable that filters by class and subject, like the Brightpath Academy sample.", aUr: "جی ہاں۔ کلاس اور مضمون کے حساب سے ہفتہ وار ٹائم ٹیبل، جیسے Brightpath Academy کے نمونے میں۔" },
      { q: "Can students register online?", qUr: "کیا طلبہ آن لائن رجسٹر ہو سکتے ہیں؟", a: "Yes. The registration or free-class request comes to your WhatsApp with the student's class and subject.", aUr: "جی ہاں۔ رجسٹریشن یا مفت کلاس کی درخواست طالب علم کی کلاس اور مضمون کے ساتھ آپ کے واٹس ایپ پر آتی ہے۔" },
      { q: "Can I post new batches and timings?", qUr: "کیا میں نئے بیچ اور اوقات لگا سکتا ہوں؟", a: "Yes. Send them on WhatsApp and I add them. The care plan includes up to 2 small edits a month.", aUr: "جی ہاں۔ واٹس ایپ پر بھیجیں، میں لگا دوں گا۔ ماہانہ پلان میں ہر مہینے 2 چھوٹی تبدیلیاں شامل ہیں۔" },
    ],
  },
  {
    slug: 'ecommerce',
    name: 'E-Commerce & COD',
    nameUr: 'آن لائن اسٹور',
    noun: 'online store',
    icon: 'shopping-bag',
    examples: 'Online brands, clothing, perfumes, gadgets and COD sellers',
    seo: {
      title: 'E-Commerce & COD Website Pakistan | WhatsApp Orders | NumanX Studio',
      description:
        'Fast Cash-on-Delivery storefront websites with product categories, clear prices and instant WhatsApp checkout. No monthly USD platform fees. Free demo first.',
    },
    h1: 'Online store websites with instant COD orders on WhatsApp',
    h1Ur: 'آپ کا آن لائن اسٹور، مکمل کیش آن ڈیلیوری آرڈرز واٹس ایپ پر',
    intro:
      'Skip expensive monthly Shopify bills and messy Instagram DMs. Show your products cleanly and collect complete COD orders straight on WhatsApp.',
    pain: {
      title: 'Customers leave Instagram DMs when they cannot see sizes, prices and delivery rules clearly.',
      text: 'Repeating prices and courier charges in chat loses buyers. A fast product catalogue sends you ready-to-ship orders with name, city and address.',
      ur: 'انسٹاگرام پر بار بار قیمت اور ڈیلیوری چارجز بتانے میں کسٹمر ٹوٹ جاتے ہیں۔ ویب سائٹ پر ہر پروڈکٹ کی قیمت اور آرڈر کی تفصیل ایک ساتھ ملتی ہے۔',
    },
    features: [
      { icon: 'shopping-bag', title: 'Filterable product catalogue', ur: 'کیٹیگری کے مطابق پروڈکٹس', text: 'Photos, prices, sizes and bundles arranged by category so buyers browse effortlessly on mobile.' },
      { icon: 'whatsapp', title: 'Pre-filled COD checkout', ur: 'واٹس ایپ پر مکمل آرڈر', text: 'Customers enter name, phone, city and address once — the full COD order lands neatly on your WhatsApp.' },
      { icon: 'truck', title: 'Delivery & return clarity', ur: 'ڈیلیوری اور واپسی کی پالیسی', text: 'Cash on delivery, nationwide courier timelines, JazzCash or Easypaisa details shown upfront.' },
      { icon: 'shield', title: 'Zero monthly USD platform fees', ur: 'ماہانہ ڈالر فیس سے آزادی', text: 'Pay once for your storefront and own it outright, without recurring dollar subscriptions.' },
    ],
    sample: {
      label: 'Heritage Store',
      tagline: 'Apparel · Perfumes · Nationwide COD',
      sections: ['Collections', 'Best sellers', 'COD order', 'Shipping policy'],
      cta: 'Order COD',
      accent: '#1e3a5f',
    },
    waMessage: 'Hi Numan, I saw your E-Commerce & COD page. I want a free demo for my online store.',
    introUr: "مہنگے ماہانہ بلوں اور انسٹاگرام کے الجھے میسجز سے بچیں۔ اپنی چیزیں صاف دکھائیں اور مکمل کیش آن ڈیلیوری آرڈر سیدھے واٹس ایپ پر لیں۔",
    faqs: [
      { q: "Does it work with cash on delivery?", qUr: "کیا یہ کیش آن ڈیلیوری کے ساتھ چلتا ہے؟", a: "Yes. The order comes to your WhatsApp with the items, the city and the address, and you confirm before sending. The Khyber Meva and Oudh & Amber samples both take cash on delivery.", aUr: "جی ہاں۔ آرڈر چیزوں، شہر اور پتے کے ساتھ آپ کے واٹس ایپ پر آتا ہے، اور بھیجنے سے پہلے آپ تصدیق کرتے ہیں۔ Khyber Meva اور Oudh & Amber کے نمونے دونوں کیش آن ڈیلیوری لیتے ہیں۔" },
      { q: "Do I need a payment gateway?", qUr: "کیا مجھے پیمنٹ گیٹ وے چاہیے؟", a: "No. You take payment the way you already do: cash on delivery, JazzCash, Easypaisa or bank transfer.", aUr: "نہیں۔ ادائیگی آپ پہلے کی طرح لیتے ہیں: کیش آن ڈیلیوری، جاز کیش، ایزی پیسہ یا بینک ٹرانسفر۔" },
      { q: "Can I add products myself?", qUr: "کیا میں خود پروڈکٹس لگا سکتا ہوں؟", a: "With the admin panel on a Signature site, yes. Otherwise send them to me on WhatsApp and I add them.", aUr: "سگنیچر ویب سائٹ کے ایڈمن پینل سے جی ہاں۔ ورنہ واٹس ایپ پر بھیجیں، میں لگا دوں گا۔" },
    ],
  },
  {
    slug: 'hotels',
    name: 'Hotels & Travel',
    nameUr: 'ہوٹل اور ٹریول',
    noun: 'hotel or travel agency',
    icon: 'building',
    examples: 'Hotels, guest houses, tour operators and Umrah travel agencies',
    seo: {
      title: 'Hotel & Travel Website | Direct Bookings on WhatsApp | NumanX Studio',
      description:
        'Websites for hotels, guest houses, tour operators and travel agencies. Room photos, package rates and direct WhatsApp booking without heavy commission apps.',
    },
    h1: 'Hotel and travel websites with direct WhatsApp bookings',
    h1Ur: 'ہوٹل اور ٹریول پیکجز کی براہ راست بکنگ، بغیر کمیشن',
    intro:
      'Out-of-city guests and travelers check Google before booking a room or tour. Show real room photos, clear package rates and direct booking on WhatsApp.',
    pain: {
      title: 'Third-party booking apps take 15–20% commission on every room you sell.',
      text: 'Without your own website, travelers cannot verify your rooms, amenities or official number, so they book through middlemen or choose a competitor.',
      ur: 'بکنگ ایپس ہر کمرے پر بھاری کمیشن کاٹتی ہیں۔ اپنی ویب سائٹ سے مسافر براہ راست آپ کے کمرے اور پیکیج دیکھ کر واٹس ایپ پر بکنگ کرتے ہیں۔',
    },
    features: [
      { icon: 'calendar', title: 'Availability & date inquiry', ur: 'تاریخ اور کمرے کی بکنگ', text: 'Guests pick check-in dates, room type or tour package and send a structured request to your WhatsApp.' },
      { icon: 'image', title: 'Room & destination gallery', ur: 'کمروں اور سفر کی تصاویر', text: 'Show clean photos of rooms, family suites, dining areas or Umrah/Ziarat itineraries.' },
      { icon: 'wallet', title: 'Transparent package rates', ur: 'واضح ریٹ اور پیکجز', text: 'Nightly room rates, seasonal family packages and what is included, all in one readable table.' },
      { icon: 'map-pin', title: 'Google Maps & landmarks', ur: 'گوگل میپ اور قریبی مقامات', text: 'One-tap directions to your hotel or office, plus distance from airport, bazaar or main highway.' },
    ],
    sample: {
      label: 'Serene Residency',
      tagline: 'Family Suites · Tours · Direct Booking',
      sections: ['Rooms', 'Packages', 'Book dates', 'Location'],
      cta: 'Check availability',
      accent: '#6b4423',
    },
    waMessage: 'Hi Numan, I saw your Hotels & Travel page. I want a free demo for my hotel or travel business.',
    introUr: "شہر سے باہر کے مہمان کمرہ یا ٹور بک کرنے سے پہلے گوگل دیکھتے ہیں۔ اصل کمروں کی تصاویر، واضح ریٹ اور واٹس ایپ پر سیدھی بکنگ دکھائیں۔",
    faqs: [
      { q: "Can guests see the price for their dates?", qUr: "کیا مہمان اپنی تاریخوں کی قیمت دیکھ سکتے ہیں؟", a: "Yes. Like the Kundal Pines sample, guests pick dates and a room and see the price for each night.", aUr: "جی ہاں۔ Kundal Pines کے نمونے کی طرح مہمان تاریخیں اور کمرہ چن کر ہر رات کی قیمت دیکھتے ہیں۔" },
      { q: "Do I pay commission on bookings?", qUr: "کیا بکنگ پر کمیشن دینا ہوگا؟", a: "No. Booking requests come straight to your WhatsApp, so there is no booking-site commission.", aUr: "نہیں۔ بکنگ کی درخواستیں سیدھی آپ کے واٹس ایپ پر آتی ہیں، اس لیے کسی بکنگ سائٹ کا کمیشن نہیں۔" },
      { q: "Can I show different prices by season?", qUr: "کیا میں موسم کے حساب سے الگ قیمتیں دکھا سکتا ہوں؟", a: "Yes. Prices can change by month or season, and I update them when you send new rates.", aUr: "جی ہاں۔ قیمتیں مہینے یا موسم کے حساب سے بدل سکتی ہیں، اور نئے ریٹ بھیجنے پر میں اپڈیٹ کر دیتا ہوں۔" },
    ],
  },
  {
    slug: 'contractors',
    name: 'Contractors & Solar',
    nameUr: 'کنٹریکٹرز اور سولر',
    noun: 'service business',
    icon: 'wrench',
    examples: 'Solar installers, AC technicians, builders, plumbers and workshops',
    seo: {
      title: 'Contractor & Solar Website | Call & Quote Requests | NumanX Studio',
      description:
        'Websites for solar installers, contractors, HVAC technicians and repair workshops. Completed project photos, free quote form and 1-tap call or WhatsApp.',
    },
    h1: 'Contractor and solar websites built for calls and site-visit leads',
    h1Ur: 'سولر، تعمیر اور مرمت کے کام کے لیے براہ راست کال اور کوٹیشن',
    intro:
      'One solar installation or renovation project pays for your website many times over. Show completed jobs, service areas and a fast quote request form.',
    pain: {
      title: 'Homeowners searching “solar installer near me” call the business they can trust.',
      text: 'Without photos of real finished projects and a clear service list, high-value customers assume you are too small or call another contractor.',
      ur: 'لوگ کام دینے سے پہلے آپ کے مکمل شدہ پروجیکٹس اور نمبر دیکھنا چاہتے ہیں۔ ویب سائٹ نہ ہونے سے بڑے آرڈر کسی اور کو مل جاتے ہیں۔',
    },
    features: [
      { icon: 'image', title: 'Completed projects proof', ur: 'مکمل شدہ کام کی تصاویر', text: 'Showcase real solar setups, renovations or workshop jobs with area names so homeowners trust your team.' },
      { icon: 'form', title: 'Site-visit & quote form', ur: 'سائٹ وزٹ اور ریٹ فارم', text: 'Customers pick service type, area and preferred day; their full inquiry arrives on your WhatsApp.' },
      { icon: 'clock', title: 'Direct call & urgent response', ur: 'فوری کال اور اوقات', text: 'One-tap Call and WhatsApp buttons on every screen for urgent repair or installation inquiries.' },
      { icon: 'map-pin', title: 'Service areas & warranty', ur: 'سروس کے علاقے اور گارنٹی', text: 'List the areas you cover, starting estimates and workmanship warranty clearly in Urdu and English.' },
    ],
    sample: {
      label: 'Apex Solar & Build',
      tagline: 'Hybrid Solar · Civil Work · Maintenance',
      sections: ['Services', 'Projects', 'Free quote', 'Areas'],
      cta: 'Request quote',
      accent: '#165b33',
    },
    waMessage: 'Hi Numan, I saw your Contractors & Solar page. I want a free demo for my service business.',
    introUr: "سولر یا مرمت کا ایک کام ہی ویب سائٹ کی قیمت کئی گنا پوری کر دیتا ہے۔ مکمل کیے ہوئے کام، سروس ایریا اور تیز کوٹیشن فارم دکھائیں۔",
    faqs: [
      { q: "Can customers ask for a quote?", qUr: "کیا گاہک کوٹیشن مانگ سکتے ہیں؟", a: "Yes. They pick the job, see a starting price and send a request with a time slot to your WhatsApp, like the FixPro Home Services sample.", aUr: "جی ہاں۔ گاہک کام چنتے ہیں، شروع کی قیمت دیکھتے ہیں اور وقت کے ساتھ درخواست آپ کے واٹس ایپ پر بھیجتے ہیں، جیسے FixPro Home Services کے نمونے میں۔" },
      { q: "Can I show my past work?", qUr: "کیا میں اپنا پچھلا کام دکھا سکتا ہوں؟", a: "Yes. Photos of your real jobs, with the area and the type of work. Only your own photos, never stock pictures passed off as yours.", aUr: "جی ہاں۔ آپ کے اصل کاموں کی تصاویر، علاقے اور کام کی قسم کے ساتھ۔ صرف آپ کی اپنی تصاویر۔" },
      { q: "Can a solar company show savings?", qUr: "کیا سولر کمپنی بچت دکھا سکتی ہے؟", a: "Yes. Like the SunCraft Solar sample, a customer enters their monthly bill and sees a rough system size and saving, clearly marked as an estimate.", aUr: "جی ہاں۔ SunCraft Solar کے نمونے کی طرح گاہک ماہانہ بل ڈال کر سسٹم کا اندازاً سائز اور بچت دیکھتا ہے، صاف لکھا ہوتا ہے کہ یہ اندازہ ہے۔" },
    ],
  },
];

export const getBusiness = (slug: string) => businesses.find((b) => b.slug === slug);
