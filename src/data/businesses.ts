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
  pain: { title: string; text: string; ur: string };
  features: Feature[];
  /** accent: the sample site's own brand colour in the mock phone (display only, white text sits on it). */
  sample: { label: string; tagline: string; sections: string[]; cta: string; accent: string };
  waMessage: string;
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
  },
];

export const getBusiness = (slug: string) => businesses.find((b) => b.slug === slug);
