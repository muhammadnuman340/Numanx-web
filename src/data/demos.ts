// Every sample site the studio shows, in one list. /work, the hero switcher, the package
// cards and the business pages all read from here.
//
// Samples, never client sites. The 28 come from the repo numanx-design-demos and are served
// from DEMO_HOST. The 3 flagships (ANGARA, ZAFRAAN, SAFA) live in public/demos/ in this repo.
//
// Order matters: inside a business type and package, the first demo is the one the hero and
// the business pages show first.
//
// Thumbnails: run `npm run demo-thumbs -- --src ../numanx-design-demos` (or `--base <url>`).

export const DEMO_HOST = 'https://demos.numanxstudio.com';

export type Tier = 'starter' | 'business' | 'signature';

export const tiers: { id: Tier; name: string; nameUr: string; folder: string }[] = [
  { id: 'starter', name: 'Starter', nameUr: 'اسٹارٹر', folder: 't1' },
  { id: 'business', name: 'Business', nameUr: 'بزنس', folder: 't2' },
  { id: 'signature', name: 'Signature', nameUr: 'سگنیچر', folder: 't3' },
];

export interface Demo {
  id: string; // t1-dhaba, angara ...
  tier: Tier;
  name: string; // the sample business's own name, as the demo shows it
  kind: string; // what kind of business, in a word or two
  place: string; // where the sample is set
  what: string; // one line, taken from the demo itself
  whatUr: string;
  features: [string, string, string]; // three things the demo really does
  slugs: string[]; // business pages it belongs to (businesses.ts slugs)
  href: string; // absolute URL for the 28, site path for the flagships
  phone: string; // 375x812 WebP
  wide: string; // 800x500 WebP
  flagship?: boolean;
}

type Raw = Omit<Demo, 'id' | 'href' | 'phone' | 'wide'> & { folder: string };

const raw: Raw[] = [
  // ---------- Starter (t1) ----------
  {
    folder: 't1/dhaba', tier: 'starter', name: 'Ustad Khan Dhaba', kind: 'Dhaba', place: 'Quetta',
    what: 'Tap dishes on the menu board and send the order ticket on WhatsApp.',
    whatUr: 'مینو بورڈ پر کھانا چنیں اور آرڈر کی پرچی واٹس ایپ پر بھیجیں۔',
    features: ['Tap-to-order menu board', 'Running order ticket with total', 'Order sent on WhatsApp'],
    slugs: ['restaurants'],
  },
  {
    folder: 't1/fast-food', tier: 'starter', name: 'Smash Stop', kind: 'Burger joint', place: 'Lahore',
    what: 'An order builder, delivery areas with fees and times, cash on delivery and WhatsApp orders.',
    whatUr: 'آرڈر خود بنائیں، ڈیلیوری ایریا، فیس اور وقت دیکھیں، کیش آن ڈیلیوری۔',
    features: ['Order builder with running total', 'Delivery areas, fees and times', 'Cash on delivery'],
    slugs: ['restaurants'],
  },
  {
    folder: 't1/cafe', tier: 'starter', name: 'Gully Bean', kind: 'Café', place: 'Islamabad',
    what: 'Suggests a drink and a bake for the time of day and takes pickup orders on WhatsApp.',
    whatUr: 'دن کے وقت کے حساب سے مشروب اور بیکری کی تجویز، پک اپ آرڈر واٹس ایپ پر۔',
    features: ['Suggestion for the time of day', 'Pickup orders', 'Order on WhatsApp'],
    slugs: ['restaurants'],
  },
  {
    folder: 't1/bakery', tier: 'starter', name: 'Meethi Oven Bakers', kind: 'Bakery', place: 'Karachi',
    what: 'The cake is drawn as you choose it, with the price, and the order goes out on WhatsApp.',
    whatUr: 'کیک آپ کی پسند کے ساتھ بنتا دکھائی دیتا ہے، قیمت کے ساتھ، اور آرڈر واٹس ایپ پر۔',
    features: ['Cake drawn as you choose it', 'Price updates as you go', 'Order on WhatsApp'],
    slugs: ['restaurants'],
  },
  {
    folder: 't1/gp-clinic', tier: 'starter', name: 'Northgate Family Clinic', kind: 'GP clinic', place: 'Karachi',
    what: "Doctors' timings, fees and an appointment request on WhatsApp.",
    whatUr: 'ڈاکٹروں کے اوقات، فیس، اور واٹس ایپ پر اپائنٹمنٹ کی درخواست۔',
    features: ["Doctors' timings and fees", 'Appointment request on WhatsApp', 'Emergency line at the top'],
    slugs: ['clinics'],
  },
  {
    folder: 't1/lab', tier: 'starter', name: 'Meridian Diagnostics', kind: 'Diagnostic lab', place: 'Lahore',
    what: 'Type a test and see its price, fasting rule and report time, then book a home sample.',
    whatUr: 'ٹیسٹ کا نام لکھیں، قیمت، خالی پیٹ کی شرط اور رپورٹ کا وقت دیکھیں، پھر گھر سے سیمپل بک کریں۔',
    features: ['Test search', 'Price, fasting rule and report time', 'Home sample booking'],
    slugs: ['clinics'],
  },
  {
    folder: 't1/physio', tier: 'starter', name: 'Movewell Physiotherapy', kind: 'Physiotherapy', place: 'Islamabad',
    what: 'Tap where it hurts and see the session, the physio and the fee, then ask for a time on WhatsApp.',
    whatUr: 'جہاں درد ہے وہاں ٹیپ کریں، سیشن، فزیو اور فیس دیکھیں، پھر واٹس ایپ پر وقت مانگیں۔',
    features: ['Tap where it hurts', 'Session, physio and fee', 'Time request on WhatsApp'],
    slugs: ['clinics'],
  },
  {
    folder: 't1/academy', tier: 'starter', name: 'Brightpath Academy', kind: 'Tuition academy', place: 'Satellite Town',
    what: 'A weekly timetable that filters by class and subject, with the first class booked free on WhatsApp.',
    whatUr: 'کلاس اور مضمون کے حساب سے ہفتہ وار ٹائم ٹیبل، اور پہلی کلاس مفت، واٹس ایپ پر بک۔',
    features: ['Weekly timetable', 'Filter by class and subject', 'First class booked free'],
    slugs: ['academies'],
  },
  {
    folder: 't1/mobile-shop', tier: 'starter', name: 'Signal Mobiles', kind: 'Mobile shop', place: 'Saddar Road',
    what: "Today's price board, PTA status on every phone, a side-by-side comparison, repair prices and monthly plans.",
    whatUr: 'آج کے ریٹ، ہر فون کا PTA اسٹیٹس، دو فونز کا موازنہ اور ریپیئر کی قیمتیں۔',
    features: ["Today's price board", 'PTA status on every phone', 'Compare two phones'],
    slugs: ['shops'],
  },
  {
    folder: 't1/barber', tier: 'starter', name: 'Ustad Barbers', kind: 'Barber shop', place: 'Lahore',
    what: 'Shows the next free chair and books a service, barber and time in one go on WhatsApp.',
    whatUr: 'اگلی خالی کرسی دیکھیں، اور سروس، باربر اور وقت ایک ساتھ واٹس ایپ پر بک کریں۔',
    features: ['Next free chair', 'Service, barber and time in one go', 'Booked on WhatsApp'],
    slugs: ['salons'],
  },
  {
    folder: 't1/pharmacy', tier: 'starter', name: 'CarePlus Pharmacy', kind: '24-hour pharmacy', place: 'Peshawar',
    what: 'An order pad for your medicines, saved on your phone for refills and sent on WhatsApp.',
    whatUr: 'دواؤں کی آرڈر لسٹ، دوبارہ منگوانے کے لیے فون میں محفوظ، اور واٹس ایپ پر بھیجیں۔',
    features: ['Medicine order pad', 'Saved on the phone for refills', 'Sent on WhatsApp'],
    slugs: ['pharmacies'],
  },
  {
    folder: 't1/home-services', tier: 'starter', name: 'FixPro Home Services', kind: 'Home repairs', place: 'Karachi',
    what: 'Tap what needs fixing, see the price, pick a slot and book on WhatsApp.',
    whatUr: 'جو خراب ہے اس پر ٹیپ کریں، قیمت دیکھیں، وقت چنیں اور واٹس ایپ پر بک کریں۔',
    features: ['Tap what needs fixing', 'Price before you book', 'Pick a time slot'],
    slugs: ['contractors'],
  },

  // ---------- Business (t2) ----------
  {
    folder: 't2/restaurant', tier: 'business', name: 'Saffron House', kind: 'Desi restaurant', place: 'Lahore',
    what: 'Plans your dastarkhwan for your guests and budget, then books the table on WhatsApp.',
    whatUr: 'مہمانوں اور بجٹ کے حساب سے دسترخوان تیار کریں، پھر واٹس ایپ پر ٹیبل بک کریں۔',
    features: ['Dastarkhwan planner for guests and budget', 'Table booking on WhatsApp', 'English and Urdu'],
    slugs: ['restaurants'],
  },
  {
    folder: 't2/dental', tier: 'business', name: 'Aster Dental', kind: 'Dental clinic', place: 'Karachi',
    what: "Asks what's bothering you, then shows the right visit, its price and the first free slot.",
    whatUr: 'تکلیف پوچھ کر صحیح وزٹ، اس کی فیس اور پہلا خالی وقت دکھاتا ہے۔',
    features: ["\u201cWhat's bothering you?\u201d guide", 'Visit, price and first free slot', 'English and Urdu'],
    slugs: ['clinics'],
  },
  {
    folder: 't2/skin-clinic', tier: 'business', name: 'Gulmohar Skin Clinic', kind: 'Skin clinic', place: 'Islamabad',
    what: 'Pick a skin concern and see the treatment, the number of sessions and the full price before you book.',
    whatUr: 'جلد کا مسئلہ چنیں اور بکنگ سے پہلے علاج، سیشنز کی تعداد اور پوری قیمت دیکھیں۔',
    features: ['Pick a skin concern', 'Treatment, sessions and full price', 'English and Urdu'],
    slugs: ['clinics'],
  },
  {
    folder: 't2/school', tier: 'business', name: 'The Crescent School', kind: 'Private school', place: 'Islamabad',
    what: 'A countdown to admissions and a fee calculator for your own children.',
    whatUr: 'داخلوں کی الٹی گنتی، اور اپنے بچوں کی فیس کا حساب۔',
    features: ['Admissions countdown', 'Fee calculator for your children', 'English and Urdu'],
    slugs: ['schools'],
  },
  {
    folder: 't2/dry-fruit', tier: 'business', name: 'Khyber Meva', kind: 'Dry fruit shop', place: 'Peshawar',
    what: "This week's dry fruit prices, and a gift box you fill yourself, sent cash on delivery anywhere in Pakistan.",
    whatUr: 'اس ہفتے کے ڈرائی فروٹ ریٹ، اور اپنی پسند کا گفٹ باکس، پورے پاکستان میں کیش آن ڈیلیوری۔',
    features: ["This week's prices", 'Fill your own gift box', 'Cash on delivery'],
    slugs: ['shops', 'ecommerce'],
  },
  {
    folder: 't2/salon', tier: 'business', name: 'Rose & Mehndi', kind: 'Ladies salon', place: 'Rawalpindi',
    what: 'Enter the wedding date and see every bridal visit dated, from the first facial to the walima, with the price.',
    whatUr: 'شادی کی تاریخ ڈالیں، اور پہلے فیشل سے ولیمے تک دلہن کی ہر وزٹ کی تاریخ اور قیمت دیکھیں۔',
    features: ['Wedding date planner', 'Every bridal visit dated', 'Price for the whole plan'],
    slugs: ['salons'],
  },
  {
    folder: 't2/hotel', tier: 'business', name: 'Kundal Pines', kind: 'Mountain lodge', place: 'Galiyat',
    what: 'Pick your dates and room to see the exact price for each night, with a month-by-month guide.',
    whatUr: 'تاریخیں اور کمرہ چنیں اور ہر رات کی اصل قیمت دیکھیں، ساتھ میں مہینہ وار گائیڈ۔',
    features: ['Dates and room picker', 'Exact price for each night', 'Month-by-month guide'],
    slugs: ['hotels'],
  },
  {
    folder: 't2/umrah', tier: 'business', name: 'Rahat Umrah', kind: 'Umrah packages', place: 'Islamabad',
    what: 'Set your family once, then compare two Umrah packages by hotel, walking distance and the total for everyone.',
    whatUr: 'ایک بار فیملی بتائیں، پھر دو عمرہ پیکجز کا ہوٹل، فاصلے اور سب کی کل قیمت سے موازنہ کریں۔',
    features: ['Set your family once', 'Compare two packages', 'Total for everyone'],
    slugs: ['hotels'],
  },
  {
    folder: 't2/solar', tier: 'business', name: 'SunCraft Solar', kind: 'Rooftop solar', place: 'Multan',
    what: 'Put in your monthly bill and watch panels fill a drawing of your roof, with the saving and a rough price.',
    whatUr: 'اپنا ماہانہ بل ڈالیں اور چھت کی تصویر پر پینل لگتے دیکھیں، بچت اور اندازاً قیمت کے ساتھ۔',
    features: ['Sized from your bill', 'Panels drawn on your roof', 'Saving and rough price'],
    slugs: ['contractors'],
  },

  // ---------- Signature (t3) ----------
  {
    folder: 't3/restaurant', tier: 'signature', name: 'Ember & Salt', kind: 'Tasting counter', place: 'Karachi',
    what: 'Scroll through seven courses as the light goes from dusk to coals, then make your own reservation pass.',
    whatUr: 'شام سے انگاروں تک سات کورسز کا سفر، پھر اپنا ریزرویشن پاس بنائیں۔',
    features: ['Seven courses, one scroll', 'Light from dusk to coals', 'Downloadable reservation pass'],
    slugs: ['restaurants'],
  },
  {
    folder: 't3/roastery', tier: 'signature', name: 'Kahwa Roasters', kind: 'Coffee roastery', place: 'Karachi',
    what: 'Turn the roast dial from light to dark and see the colour, the taste and how to brew it change.',
    whatUr: 'روسٹ کو ہلکے سے گہرا کریں اور رنگ، ذائقہ اور بنانے کا طریقہ بدلتا دیکھیں۔',
    features: ['Roast dial, light to dark', 'Taste and brew guide', 'Downloadable subscription card'],
    slugs: ['restaurants'],
  },
  {
    folder: 't3/aesthetic-clinic', tier: 'signature', name: 'Lumière Aesthetics', kind: 'Aesthetic clinic', place: 'Lahore',
    what: "Pick what you'd like help with and see a six-month treatment plan fill in, then book a consultation.",
    whatUr: 'جس چیز میں مدد چاہیے وہ چنیں، چھ مہینے کا علاج کا پلان بنتا دیکھیں، پھر مشاورت بک کریں۔',
    features: ['Six-month plan that fills in', 'Consultation booking', 'Downloadable consultation pass'],
    slugs: ['clinics'],
  },
  {
    folder: 't3/hotel-group', tier: 'signature', name: 'Haveli Collection', kind: 'Heritage hotels', place: 'Peshawar to Bahawalpur',
    what: 'Four restored havelis, one chapter each, and a stay plan across the houses you choose.',
    whatUr: 'چار بحال کی گئی حویلیاں، ہر ایک کا الگ باب، اور آپ کی پسند کی حویلیوں میں قیام کا پلان۔',
    features: ['Four houses, four chapters', 'Stay plan across houses', 'Downloadable stay plan'],
    slugs: ['hotels'],
  },
  {
    folder: 't3/real-estate', tier: 'signature', name: 'Keystone Property Advisors', kind: 'Property agency', place: 'Islamabad',
    what: "Opens each listing's file, shows every check made, and compares two listings on one sheet.",
    whatUr: 'ہر پراپرٹی کی فائل کھولیں، ہر چیک دیکھیں، اور دو پراپرٹیز کا ایک شیٹ پر موازنہ کریں۔',
    features: ['Listing file with every check', 'Compare two listings', 'Downloadable comparison sheet'],
    slugs: ['real-estate'],
  },
  {
    folder: 't3/perfume', tier: 'signature', name: 'Oudh & Amber', kind: 'Perfume house', place: 'Lahore',
    what: 'Follow a perfume through twelve hours on a clock, find the scent that suits you and order cash on delivery.',
    whatUr: 'گھڑی پر خوشبو کے بارہ گھنٹے دیکھیں، اپنی خوشبو ڈھونڈیں اور کیش آن ڈیلیوری پر منگوائیں۔',
    features: ['Twelve-hour scent clock', 'Downloadable scent match card', 'Cash on delivery'],
    slugs: ['shops', 'ecommerce'],
  },
  {
    folder: 't3/carpets', tier: 'signature', name: 'Kilim House', kind: 'Rug shop', place: 'Lahore',
    what: 'Put in your room size and see the rug drawn to scale beside a sofa, priced by the square foot.',
    whatUr: 'کمرے کا سائز ڈالیں اور قالین کو صوفے کے ساتھ اصل پیمانے پر دیکھیں، مربع فٹ کے حساب سے قیمت۔',
    features: ['Rug drawn to scale in your room', 'Priced by the square foot', 'Downloadable size card'],
    slugs: ['shops', 'ecommerce'],
  },
];

// The three original Signature samples, hosted in this repo.
const flagships: Demo[] = [
  {
    id: 'angara', tier: 'signature', flagship: true, name: 'ANGARA', kind: 'Fire kitchen', place: 'Quetta',
    what: 'Balochi sajji and BBQ, with a Dastarkhwan builder, chai and sharbat menu and table reservations.',
    whatUr: 'سجی اور باربی کیو ریسٹورنٹ: دسترخوان بنائیں، چائے اور شربت کا مینو، اور ٹیبل بکنگ۔',
    features: ['Dastarkhwan builder', 'Chai and sharbat menu', 'Table reservations'],
    slugs: ['restaurants'],
    href: '/demos/angara.html', phone: '/demos/thumbs/angara-phone.webp', wide: '/demos/thumbs/angara-wide.webp',
  },
  {
    id: 'zafraan', tier: 'signature', flagship: true, name: 'ZAFRAAN', kind: 'Fine dining', place: 'Quetta',
    what: 'Dum pukht fine dining with a menu book, a Dastarkhwan order builder, table booking and a VIP pass.',
    whatUr: 'دم پخت فائن ڈائننگ: مینو بک، دسترخوان آرڈر، ٹیبل بکنگ اور وی آئی پی پاس۔',
    features: ['Silk-Route menu book', 'Dastarkhwan order builder', 'Downloadable VIP table pass'],
    slugs: ['restaurants'],
    href: '/demos/zafraan.html', phone: '/demos/thumbs/zafraan-phone.webp', wide: '/demos/thumbs/zafraan-wide.webp',
  },
  {
    id: 'safa', tier: 'signature', flagship: true, name: 'SAFA Dental & Aesthetics', kind: 'Dental studio', place: 'Quetta',
    what: 'A care-plan builder, procedure guide, consultation booking and a downloadable appointment pass.',
    whatUr: 'ڈینٹل کلینک: علاج کا پلان، طریقہ علاج کی گائیڈ، مشاورت کی بکنگ اور اپائنٹمنٹ پاس۔',
    features: ['Care-plan builder', 'Procedure guide', 'Downloadable appointment pass'],
    slugs: ['clinics'],
    href: '/demos/safa.html', phone: '/demos/thumbs/safa-phone.webp', wide: '/demos/thumbs/safa-wide.webp',
  },
];

const fromRaw = (r: Raw): Demo => {
  const { folder, ...rest } = r;
  const id = folder.replace('/', '-');
  return {
    ...rest,
    id,
    href: `${DEMO_HOST}/${folder}/`,
    phone: `/demos/thumbs/x/${id}-phone.webp`,
    wide: `/demos/thumbs/x/${id}-wide.webp`,
  };
};

const built = raw.map(fromRaw);

// Quetta flagships lead their business type in the Signature row.
export const demos: Demo[] = [
  ...built.filter((d) => d.tier !== 'signature'),
  flagships[0],
  flagships[2],
  ...built.filter((d) => d.tier === 'signature'),
  flagships[1],
];

/** The folder path inside numanx-design-demos, for the 28 (used by the thumbnail script). */
export const demoFolders = raw.map((r) => ({ id: r.folder.replace('/', '-'), folder: r.folder }));

export const tierOf = (id: Tier) => tiers.find((t) => t.id === id)!;

export const demosFor = (slug?: string, tier?: Tier) =>
  demos.filter((d) => (!slug || d.slugs.includes(slug)) && (!tier || d.tier === tier));

/** True for samples hosted on the demos site (they open in a new tab). */
export const isExternal = (d: Demo) => d.href.startsWith('http');
