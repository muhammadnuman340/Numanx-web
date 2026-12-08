# NumanX Studio — Client Delivery, Onboarding & Sales Handbook

> **Owner:** Muhammad Numan (`NumanX Studio`) — Quetta, Balochistan, Pakistan  
> **Website:** `https://web.numanxstudio.com` | **WhatsApp / Call:** `+92 336 8983061` (`wa.me/923368983061`) | **Socials:** `@numanxstudio`  
> **Live Proof Apps:** `toolshub.numanxstudio.com` (70+ browser tools) · `converter.numanxstudio.com` · `cablespec.numanxstudio.com`  
> **Live Showcase Demos:** `ANGARA` · `ZAFRAAN` · `SAFA` · `Zarghoon Estates` · `Sukoon Family Clinic` (`/demos/*.html`)  
> **Design System & Demo Factory:** `Numanx-design-` (`css/themes.css` + `builder.html#r1`–`#r49`)

---

## Official NumanX Studio Pricing & Promise Reference (Source of Truth)

Keep every quote and WhatsApp message 100% consistent with `src/data/packages.ts` and `src/data/site.ts`:

| Offer / Item | Official Site Price | Billing / Terms | Delivery |
|---|---:|---|---|
| **Free Interactive Demo** | **0 PKR** | Zero advance payment, zero obligation | **Within 24 hours** |
| **Starter** (`اسٹارٹر`) | **12,000 PKR** | One-time (50% on demo approval, 50% at launch) | **4–5 days** |
| **Business** (`بزنس` — *Popular*) | **25,000 PKR** | One-time (50% on demo approval, 50% at launch) | **7–8 days** |
| **Signature** (`پریمیم / سگنیچر`) | **45,000+ PKR** | One-time (50% on demo approval, 50% at launch) | **10–14 days** |
| **Monthly Care Plan** (`ماہانہ دیکھ بھال`) | **2,500 PKR/mo** | Monthly (Hosting, backups, security/updates, up to 2 small edits/mo) | Ongoing |
| **Add-on: Domain Name** | **4,500 PKR/yr** | Yearly (`.com` or `.pk`, **registered in client's name**) | At launch |
| **Add-on: Logo Design** | **3,500 PKR** | One-time | Before build |
| **Add-on: Social Media Banners** | **2,500 PKR** | One-time (Facebook, Instagram, WhatsApp) | With launch |
| **Add-on: GBP Setup Only** | **4,000 PKR** | One-time (Google Business Profile setup, no website) | 2–3 days |
| **Add-on: Adding a New Page** | **Per package** | Custom quote (beyond 2 small edits/month in Care Plan) | 1–2 days |
| **Referral Reward** | **1 month free Care Plan** | Credited when referred business goes live with a paid package | At referral launch |
| **Payment Methods** | **JazzCash · Easypaisa · Bank transfer** | 50% after demo approval · 50% when site goes live | — |

---

## Part 1: What Every Type of Client Website Needs (12-Niche Blueprint)

Use this table whenever you scope a demo or paid build. Every `Numanx-design-` theme (`css/themes.css`) and `builder.html#rN` recipe (`js/recipes.js`) listed below is verified against the `Numanx-design-` repository.

### 1A. Master Blueprint Table: Current 8 NumanX Niches (`src/data/businesses.ts`)

| # | Niche | Must-Have Pages / Sections | Top Conversion Features | `Numanx-design-` Theme & `builder.html` Recipe Match | Recommended Tier & Pricing | #1 Selling Point (Hook) |
|---|---|---|---|---|---|---|
| 1 | **Restaurants** (`restaurants` — Karahi, BBQ, Sajji, Cafes, Bakeries) | Hero + Signature Dish, Online Menu with Prices, Deals & Family Packages, Order on WhatsApp, Food Photo Gallery, Google Maps + Opening Hours + Delivery Areas | Price board / menu tabs, 1-tap WhatsApp order pre-filled with dish/deal name, interactive Dastarkhwan order builder (Signature), table/majlis reservation | **Themes:** `heritage` (desi/karahi/dum pukht), `cafe` (bakeries/tea/modern), `luxe` (fine dining like ANGARA/ZAFRAAN), `fresh` (juice/healthy), Signboard (dhabas).<br>**Recipes:** `#r4` (Heritage T2), `#r12` (Fresh T2), `#r22` (Signboard T2), `#r38` (Cafe T2), `#r45` (Cafe T2); Signature T3: `#r1`, `#r2`, `#r3`, `#r10`, `#r18`, `#r24`, `#r25`, `#r31`, `#r32`, `#r37`, `#r39`, `#r46`. | **Business (25,000 PKR)** or **Signature (45,000+ PKR)** for ANGARA/ZAFRAAN level | *"Zero 25–30% app commissions — hungry customers search Google at 9pm, browse your menu cleanly on their phone, and send orders straight to your WhatsApp."* |
| 2 | **Clinics & Labs** (`clinics` — GP, Dental, Diagnostic Labs, Physio) | Hero with Timings & Fee (`.facts`), Doctors & Qualifications, Services / Lab Tests & Fee Table, WhatsApp Appointment Booking, Patient Prep/FAQ, Google Maps Directions | Day + time slot picker (`.slots`), doctor/service selector sending structured WhatsApp booking, clear fees & timings, Bilingual Urdu + English (`lang="ur" dir="rtl"`) | **Theme:** `clinic` (Teal `#0b7a84`, white ground, Inter 800 — note `recipes.md` restricts medical clinics to calm static/split/mosaic/quickbar heroes); `luxe` for cosmetic dental (`SAFA` style).<br>**Recipes:** `#r6`, `#r13`, `#r20`, `#r27`, `#r34`, `#r41`, `#r48` (all Clinic T2). Also pair with single-file `window.PREVIEW` template (`sukoon-clinic.html`). | **Business (25,000 PKR)** (Sukoon style) or **Signature (45,000+ PKR)** (SAFA style) | *"Stop answering 'what are your timings and fees?' 30 times a day — patients find you on Google Maps and book directly on WhatsApp."* |
| 3 | **Schools** (`schools` — Private Schools, Colleges, Montessori) | Welcome / Principal Message, Online Admission Form, Class-Wise Fee Structure, Notices & Events Board, Campus/Lab Gallery, Teachers & Facilities, Map | 3-step Online Admission form (`form.stepper`) routed to WhatsApp, clear Playgroup-to-Matric fee table, Bilingual Urdu + English for parents | **Themes:** `clinic` (academic trust), Signboard (clear local offer), `heritage` (established college).<br>**Recipes:** `#r41` (Clinic mosaic + price board + stepper), `#r43` (Signboard mosaic + filter + stepper), `#r29` (Signboard tabs + bento + masonry), `#r36` (Signboard split + cards + form). | **Business (25,000 PKR)** | *"Parents compare schools on their phone before visiting — show your campus, clear fee structure, and an admission form they can fill in 60 seconds."* |
| 4 | **Shops** (`shops` — Dry Fruit, Handicrafts, Carpets, Mobiles, Electronics) | Hero + Best Sellers, Category Product Catalogue with Prices, Gift Boxes / Bundles, Delivery & COD/JazzCash Rules, About Shop & Map | Category filter chips (`.chips[data-filter]`), per-item `"Order on WhatsApp"` button pre-filled with product name, nationwide courier + COD/JazzCash/Easypaisa clarity | **Themes:** `heritage` (dry fruit/carpets/crafts), Signboard (mobiles/electronics/local), `fresh` (organic almonds/honey).<br>**Recipes:** `#r11` (Heritage poster + filter + masonry), `#r19` (Fresh quickbar + price board + bento), `#r25` (Heritage action bar + filter + stack), `#r36` (Signboard split + hover cards + form), `#r47` (Fresh split + price board). | **Starter (12,000 PKR)** for single-page showcase, **Business (25,000 PKR)** for multi-category catalogue | *"Sell Quetta's dry fruit, handicrafts, or electronics beyond one street — buyers in Karachi, Lahore, and Dubai order directly on WhatsApp."* |
| 5 | **Real Estate** (`real-estate` — Property Dealers, Builders, Schemes) | Hero + Buy/Rent & Area Filter, Verified Property Listings (Photos, Price, Size, Area), Area Guides (DHA Quetta, Satellite Town, Jinnah Town, Cantt), Agency Profile & Office Map | Buy/Rent + Area filter chips (`.chips`), `"Ask about this property"` WhatsApp inquiry on every listing, Marla/Installment calculator & Property Pass PNG (Zarghoon Estates style) | **Themes:** `luxe` (DHA/Cantt high-ticket), `clinic` (clean advisory), Signboard (local dealers).<br>**Recipes:** `#r9` (Luxe static split + form), `#r16` (Luxe action bar + cards + drawer), `#r30` (Luxe split + filter + quote + stepper), `#r44` (Luxe filter + stack + drawer); or Zarghoon Estates custom layout. | **Business (25,000 PKR)** or **Signature (45,000+ PKR)** | *"Facebook posts get buried in 4 hours; a website keeps every plot and house sorted by area and price with your WhatsApp on each listing."* |
| 6 | **Salons & Parlours** (`salons` — Beauty Parlours, Bridal Studios, Barbers) | Hero + Bridal/Signature Look, Services & Clear Price List, Work Gallery + Before/After Transformations, Ladies-Only / Branch Timings, WhatsApp Booking | Before/After scrubber (`.ba-scrub` — allowed for beauty in `recipes.md`), step-by-step slot booking (`form.stepper`), masonry lookbook (`#r21`) | **Themes:** `blush` (Rose `#a8345a`, Blush `#fff8f7`, Cormorant Garamond 700), `luxe` (upscale studio).<br>**Recipes:** `#r7` (Blush quickbar + stepper), `#r14` (Blush tabs + fan + stepper), `#r21` (Blush before/after + masonry + drawer), `#r28` (Blush mosaic + filter + drawer), `#r35` (Blush filter + bridal stack + form), `#r42` (Blush price board + form), `#r49` (Blush mosaic + before/after + stepper). | **Business (25,000 PKR)** | *"Stop answering 'rates kya hain?' in Instagram DMs — keep your best bridal work and clear rate list in one place with 1-tap booking."* |
| 7 | **Pharmacies** (`pharmacies` — Medical & Surgical Stores) | Hero + Open/24h Status (`.facts`), Send Prescription Photo on WhatsApp CTA, Opening Hours & Night Shift, Home Delivery Zones, Categories (Medicines, Surgical, Baby Care), Map | Sticky `.action-bar` (Call + WhatsApp Prescription + Directions), 1-tap `"Send Prescription"` pre-filled button, clear delivery area list | **Themes:** `clinic` (Teal `#0b7a84`), `fresh` (Leaf green `#2e7d32`), Signboard (24h local store).<br>**Recipes:** `#r6` (Clinic quickbar + filter + form), `#r13` (Clinic sticky bar + static split + tabs), `#r20` (Clinic action bar + quickbar + filter + stepper). | **Starter (12,000 PKR)** or **Business (25,000 PKR)** | *"At 11pm people search 'pharmacy open near me' — show up first with your hours, 1-tap directions, and WhatsApp prescription orders."* |
| 8 | **Academies** (`academies` — Tuition, MDCAT/ECAT, Computer & English Institutes) | Hero + Next Batch Date, Courses & Subjects Breakdown, Morning/Evening Batch Timings & Fees, Online Student Registration Form, Teachers & Results, Map | Subject/track `.tabs` (`Matric`, `FSc`, `MDCAT`, `IT/English`), batch registration `form.stepper` or `.slots` sending student details to WhatsApp, teacher profile cards | **Themes:** Signboard (clear offer & urgency), `clinic` (IT/IELTS/testing institutes).<br>**Recipes:** `#r8` (Signboard photo + tabs + stepper), `#r15` (Signboard quickbar + accordion + stacking fee plans + stepper), `#r29` (Signboard tabs + bento + masonry + slots), `#r43` (Signboard mosaic + filter + stepper). | **Business (25,000 PKR)** | *"Fill Matric, FSc, and MDCAT batches from Google searches all season instead of relying only on street banners and word of mouth."* |

### 1B. Master Blueprint Table: 4 High-Value Expansion Niches (Pakistan-Wide & International)

| # | Expansion Niche | Must-Have Pages / Sections | Top Conversion Features | `Numanx-design-` Theme & Recipe Match | Recommended Tier & Pricing | #1 Selling Point (Hook) |
|---|---|---|---|---|---|---|
| 9 | **E-Commerce / COD Stores** (Apparel, Perfumes, Watches, Organic Honey, Gadgets) | Storefront Hero, Category Collections, Product Cards with Variants & Prices, COD Order Form (Name, City, Phone, Address -> WhatsApp), Shipping & Return Policy | Category `.chips[data-filter]`, `.masonry` product zoom lightbox, pre-filled COD order summary (`form.stepper` or WhatsApp checkout), nationwide COD + open-parcel trust badges | **Themes:** `luxe` (perfumes/watches), `blush` (women's fashion), `fresh` (honey/organic), Signboard (deals/gadgets).<br>**Recipes:** `#r14` (Blush tabs + fan + stepper), `#r19` (Fresh board + bento + fan), `#r25` (Heritage filter + stack + pinned), `#r35` (Blush filter + stack + WhatsApp form). | **Business (25,000 PKR)** (WhatsApp COD) or **Signature (45,000+ PKR)** (or **$299–$599** Global) | *"Zero monthly Shopify USD fees and zero messy IG DM orders — every customer sends a complete COD order (item, size, city, address) straight to WhatsApp."* |
| 10 | **Hotels, Guest Houses & Travel Agencies** (Quetta/Ziarat/Swat, Umrah/Hajj) | Hero + Availability Inquiry Bar, Room Types / Tour & Umrah Packages with Rates, Photo Gallery (Rooms/Views), Amenities & Itinerary Accordion, Location Map | `.quickbar` booking bar (Check-in / Guests / Package -> WhatsApp), `.split-sticky` itinerary showcase, `.masonry` room lightbox, PKR/USD/AED pricing option | **Themes:** `luxe` (boutique hotels, executive Umrah), `heritage` (cultural lodges), `cafe` (tour/adventure).<br>**Recipes:** `#r2` (Luxe kinetic + board + booking bar + masonry), `#r16` (Luxe action bar + photo + cards + drawer), `#r23` (Luxe accordion + day/time slots), `#r37` (Luxe bento + card fan + drawer). | **Business (25,000 PKR)** or **Signature (45,000+ PKR)** (**$599–$1,199+** Global/GCC) | *"Direct website bookings save 15–20% OTA commissions and build instant credibility with out-of-city and overseas guests."* |
| 11 | **Contractors & Local Services** (Solar Installers, AC/HVAC, Construction, Auto Workshops) | Hero + Service Areas & Emergency Call, Services with Starting Estimates, Before/After Completed Projects Gallery, Free Site Survey / Quote Form, Warranty Badges | Sticky `.action-bar` (`Call` + `WhatsApp` + `Directions`), `.slots` survey day/time picker, `.ba-scrub` before/after project proof, 3-step quote estimator (`form.stepper`) | **Themes:** Signboard (high-visibility local trade), `fresh` (solar/clean energy), `clinic` (clean engineering).<br>**Recipes:** `#r15` (Signboard quickbar + masonry + stepper), `#r22` (Signboard poster + quote+stats + slots), `#r36` (Signboard split + cards + form), `#r43` (Signboard mosaic + filter + path-draw + stepper). | **Starter (12,000 PKR)** or **Business (25,000 PKR)** (**$299–$599** UK/US trades) | *"Just ONE solar, HVAC, or renovation job pays for the website 5x over — capture local homeowners searching Google instead of losing them to competitors."* |
| 12 | **Corporate, B2B & International** (Exporters, Marble/Mining, Logistics, Law/Accounting, GCC/UK/US Agencies) | Executive Hero, Company Profile & Certifications, Core Capabilities/Services, Case Studies / Export Portfolio, Leadership, Structured RFQ / Consultation Form | `.quote-hero` + `.stats` authority strip, `.bento` capabilities grid, downloadable Company Profile PDF, Email + WhatsApp + consultation slot picker (`.slots`) | **Themes:** `luxe` (executive/legal/luxury), `clinic` (clean corporate teal, or clone theme block in `css/themes.css` with client brand hex).<br>**Recipes:** `#r9` (Luxe split + accordion + form), `#r13` (Clinic split + tabs + bar), `#r30` (Luxe split + filter + quote + stepper), `#r41` (Clinic mosaic + board + quote + stepper). | **Signature (45,000+ PKR)** Pakistan OR **$599–$1,199+** (`AED 2,200–4,400+` / `£480–£950+`) Global | *"Corporate procurement teams and overseas buyers check your domain and website before replying to any quote — look established from the first click."* |

### 1C. Mandatory Quality Rules by Category
- **Food / Restaurants:** No 5MB pinch-to-zoom PDF menus — build mobile-readable HTML text menus with prices, delivery areas, and Friday/evening hours.
- **Medical / Clinics / Pharmacies:** Use calm `clinic` layouts (never kinetic/bouncing text on clinical copy); verify doctor credentials, OPD timings, and 1-tap `tel:` + Maps directions; zero exaggerated medical claims.
- **Education:** Clear class/subject structure, transparent fee table or slip, admission deadline notice, real campus photos (no blurry vertical screenshots).
- **Shops / E-Commerce:** Exact PKR/currency prices, delivery fee & days (e.g., Quetta vs nationwide COD), payment methods clearly listed.
- **Real Estate / Contractors / Hotels:** Use only real photos or clearly labelled sample layouts — never present stock photos as a client's finished project or property.

---

## Part 2: What You Must Collect From the Client (Intake Kit)

Delays in collecting client info are the #1 reason builds stall. Send the right checklist below immediately after demo approval and 50% deposit (or even during intake for a paid custom start).

### 2A. Copy-Pasteable WhatsApp Intake Checklist (English)

```text
Assalam-o-Alaikum [Client Name]! Thank you — we are ready to build your live website. Please reply on this WhatsApp chat with:

1. Exact Business Name (English & Urdu, if you want both):
2. Short Tagline / Specialty (1–2 lines about what you do best):
3. Primary Phone & WhatsApp Number (for customer orders/calls):
4. Full Address + Google Maps Pin (tap Share Location here on WhatsApp):
5. Opening Days & Timings (include Friday prayer break or ladies-only hours if any):
6. Menu / Services / Products + Prices (typed text, clear photos of printed menu/rate list, or a voice note):
7. Delivery / Service Areas & Payment Methods (Cash, COD, JazzCash, Easypaisa, Bank):
8. Logo File (send as "Document" on WhatsApp so quality stays sharp — or tell me if you need one):
9. 5–10 Real Photos (shop/clinic front, interior, best dishes/products/work — send as "Document" if possible):
10. Preferred Website Name / Domain (2–3 choices like yourbusiness.com or yourbusiness.pk):
11. Facebook / Instagram / TikTok Links (if you have any):

Send whatever you have right now — clear photos of your printed menu or a 1-minute voice note are completely fine!
```

### 2B. Copy-Pasteable WhatsApp Intake Checklist (Urdu)

```text
السلام علیکم [نام]! آپ کی ویب سائٹ لائیو بنانے کے لیے برائے مہربانی یہ تفصیلات اسی واٹس ایپ چیٹ پر بھیج دیں:

1. کاروبار کا مکمل نام (انگریزی اور اگر اردو میں بھی چاہیے تو وہ بھی):
2. مختصر تعارف (آپ کے کاروبار کی خاص بات، 1–2 لائنیں):
3. فون اور واٹس ایپ نمبر (جس پر کسٹمر کال یا آرڈر کریں گے):
4. مکمل پتہ اور گوگل میپ لوکیشن (واٹس ایپ پر لوکیشن پن شیئر کر دیں):
5. کھلنے کے دن اور اوقات (جمعہ کے وقفے یا فیملی/لیڈیز ٹائمنگ سمیت):
6. مینو، سروسز یا پروڈکٹس کی فہرست اور قیمتیں (لکھ کر، مینو کی صاف تصویر یا وائس نوٹ):
7. ڈیلیوری کے علاقے اور ادائیگی کے طریقے (کیش، سی او ڈی، جاز کیش، ایزی پیسہ، بینک):
8. لوگو (اگر ہے تو WhatsApp پر Document کے طور پر بھیجیں، ورنہ بتا دیں):
9. 5 سے 10 اصل تصاویر (دکان/کلینک کا فرنٹ، اندر کا ماحول، بہترین پروڈکٹس یا کام — Document میں بھیجیں):
10. ویب سائٹ کے نام (ڈومین) کے لیے 2 سے 3 پسندیدہ نام (مثلاً yourname.com یا .pk):
11. فیس بک یا انسٹاگرام لنک (اگر ہے تو):

جو چیزیں ابھی موجود ہیں وہ بھیج دیں — مینو کی صاف تصویر یا 1 منٹ کا وائس نوٹ بھی بالکل کافی ہے!
```

### 2C. How to Handle Missing Client Assets (Turn Gaps Into Speed or Paid Upsells)

| What the Client Lacks | How to Keep the Build Moving (Zero Delay) | Honest Paid Upsell Opportunity |
|---|---|---|
| **No Logo** | Build a clean typographic wordmark or square monogram badge (like NumanX's `.brand` tile) using their brand colours so launch is never blocked. | **Logo Design Add-on — 3,500 PKR** (custom SVG + transparent PNG + WhatsApp profile DP). |
| **No Photos / Dark Blurry Photos** | Send a 3-line phone photo guide: *"Stand outside in daylight for 1 clean shopfront shot; take 3 close-ups near a window; send as Document."* Never fake "team" or "our shop" stock photos. | **Social Media Banners — 2,500 PKR** (clean photo framing + FB/IG/WhatsApp covers; optional in-person Quetta phone shoot quote for local clients). |
| **No Written Copy** | Ask for a 60-second Urdu/English voice note + photos of their printed pamphlet/menu; transcribe and write clean bilingual headlines yourself. | Included in Business/Signature; quote **2,000–3,000 PKR** extra only for huge catalogues (>30 items needing manual entry). |
| **No Google Business Profile / Wrong Map Pin** | Included in **Business (25,000 PKR)** & **Signature (45,000+ PKR)**; if Starter client wants it, pitch add-on. | **Google Business Profile Setup — 4,000 PKR** (or **4,500 PKR Fast-Start** bundled with Counter QR Code Poster). |

---

## Part 3: What You Must Provide & Deliver (End-to-End Provisioning & Launch SOP)

Never mark a client project "Done" until every item on this 10-step checklist passes.

### Step 1: Domain Registration (In the Client's Name)
1. Confirm spelling with the client in writing on WhatsApp before buying (`.com` via Cloudflare Registrar or `.pk` via PKNIC / trusted `.pk` registrar). Price to client: **4,500 PKR/year** (Add-on).
2. **Ownership Rule:** Register under the client's name and email (or set up a dedicated client-owned registrar/Cloudflare profile with admin credentials ready to hand over) so **"Domain registered in your name"** is 100% true.
3. Log domain, registrar, and expiry date in your Client Tracker sheet with a 30-day renewal reminder.

### Step 2: Cloudflare Pages Hosting, SSL & Security Headers
1. Deploy static output to **Cloudflare Pages** (fast global/Pakistan edge CDN, zero server maintenance).
2. Attach custom domain (`apex` + `www` 301 redirect to canonical host).
3. Verify SSL/TLS = **Full (strict)**, **Always Use HTTPS = On**, **Automatic HTTPS Rewrites = On** — test `http://` redirects cleanly to `https://`.
4. Deploy `public/_headers` with security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`) and long `immutable` cache headers for hashed assets/fonts.

### Step 3: Speed, Image Optimization & 375px Mobile QA
1. Convert all photos to **WebP/AVIF**, resize to actual layout width (max ~1200px hero, ~800px cards), add explicit `width` and `height` (CLS <= 0.1), and `loading="lazy"` below the fold.
2. Verify typography & Urdu rules: `lang="ur" dir="rtl"`, `line-height >= 2.0`, weight `400` (never faked bold 600 on Nastaliq), zero letter-spacing on Urdu.
3. Check in Chrome DevTools at **375×812 (mobile)** and **1280×800 (desktop)**:
   - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - All tap targets >= 44px height; form inputs >= 16px font (prevents iOS zoom).
   - Sticky bottom bar (`.action-bar` / `StickyBar`) does not block footer links or form submit buttons.
4. Run **Lighthouse (Mobile)** or PageSpeed Insights: target **LCP <= 2.5s**, **CLS <= 0.1**, Performance >= 90, Accessibility >= 95, SEO >= 95.

### Step 4: On-Page SEO & `LocalBusiness` JSON-LD Schema
1. Unique `<title>` (`[Niche] in [City] | [Business Name]`) and `<meta name="description">` on every page.
2. One `<h1>` per page, logical `<h2>`/`<h3>`, descriptive `alt` text on every image.
3. Canonical `<link rel="canonical">`, Open Graph `1200×630` image + Twitter summary card, `sitemap.xml`, `robots.txt`.
4. **Critical Check:** Ensure `window.PREVIEW.ON` is set to `false` (if using preview-lock template) and **no `noindex` meta tag or header** remains on any live page!
5. Add JSON-LD `LocalBusiness` (or exact subtype: `Restaurant`, `MedicalClinic`, `Dentist`, `School`, `Pharmacy`, `RealEstateAgent`, `BeautySalon`, `Store`) with **exact NAP** (Name, Address, Phone matching Google Business Profile word-for-word), `openingHoursSpecification`, `geo`, and `sameAs` social links.

### Step 5: Google Business Profile (GBP) & Google Search Console
1. **Google Business Profile (Included in Business & Signature, or 4,000 PKR Add-on):**
   - Claim/create profile using exact legal/signboard name (never stuff keywords into the name).
   - Set primary + secondary categories, exact map pin, opening hours, `tel:` phone, website URL (`?src=gbp` or clean URL), 5–10 real photos, and 3–5 services/products with PKR prices.
2. **Google Search Console:**
   - Add domain property -> verify in 60 seconds via Cloudflare DNS TXT record.
   - Submit `sitemap.xml` and run URL Inspection -> **Request Indexing** on `/` and main pages.

### Step 6: WhatsApp, Call & Maps Verification (Live Phone Test)
Test every conversion action on an actual mobile phone before announcing launch:
- Every `wa.me/` link opens the **client's exact WhatsApp number** with the right pre-filled product/booking message.
- Every `tel:` link opens the phone dialer with the **client's exact number**.
- Google Maps / Directions link opens the **client's exact pin** in Google Maps.
- Every form validates required fields and delivers the structured submission reliably.

### Step 7: Analytics & Tracking Setup
1. Add **Cloudflare Web Analytics** token (cookie-free, zero GDPR/cookie banner clutter, tracks pageviews & Core Web Vitals).
2. Enable **Cloudflare Zaraz** (optional free toggle in Cloudflare dashboard) if tracking `data-track` button clicks (WhatsApp, Call, Form submits).

### Step 8: Counter QR Code Poster (High-Perceived-Value Local Bonus)
Generate a print-ready **A4 / A5 Counter Poster (PDF + PNG)** for the client's cash counter or clinic reception desk:
- Client logo/name + crisp high-contrast QR code pointing to `https://[clientdomain]/?src=qr` (or direct menu/booking section).
- Bilingual headline: *"Scan for Menu, Prices & WhatsApp Orders / مینو، قیمتوں اور واٹس ایپ آرڈر کے لیے اسکین کریں"*.
- Small footer credit: *"Website by NumanX Studio · web.numanxstudio.com"* (free offline referral engine in every client shop).

### Step 9: Client Handoff Kit (Sent Right After Final 50% Payment Clears)
Send one structured WhatsApp/Email Handoff Package containing:
1. Live Website Link + Direct Menu/Booking Link
2. Domain Registrar Summary + Renewal Date (in client's name)
3. Google Business Profile Link + Short Google Review Link (so they can ask customers for 5-star reviews)
4. Print-ready Counter QR Code Poster (PDF/PNG sent as Document)
5. 60-second screen-recorded walkthrough video showing how to use the site, share links, and read incoming WhatsApp orders
6. Monthly Care Plan reminder (how to message edits on WhatsApp)

### Step 10: Care Plan Onboarding & Day 3 / Day 14 Testimonial + Referral Capture
- **Day 0 (Launch):** Label client `Care Plan` in WhatsApp Business; log renewal/billing date (or prepaid 6-month / 12-month end date).
- **Day 3 Check-In (WhatsApp):**
  > *"Assalam-o-Alaikum [Name]! Checking in 3 days after going live — is everything opening fast on your phone, and have you printed the Counter QR poster yet? Let me know if you want any quick wording or price tweak!"*
- **Day 14 Proof & Referral Trigger (WhatsApp):**
  > *"Assalam-o-Alaikum [Name]! Hope the new website and Google Maps listing are bringing smooth inquiries. Quick favour: if you're happy with the work, could you reply with 2 honest lines about your experience (or a 15-sec voice note) that I can feature on web.numanxstudio.com with your website link? Also remember — if any friend or fellow business owner goes live through you, you get **1 month of Care Plan (2,500 PKR) completely free**!"*
  - Once they reply with permission, add them immediately to `src/data/testimonials.ts` and `src/data/clients.ts` on `web.numanxstudio.com`!

---

## Part 4: 90-Minute Free Demo Factory SOP

Your promise is **"Free demo in 24 hours, pay only if you approve."** To stay profitable and never burn out on tire-kickers, cap every unpaid custom preview at **90 minutes max** using `Numanx-design-` and the `window.PREVIEW` lock.

### 4A. 2-Minute Qualification Gate (Before Building Anything)
Only build a custom 24-hour demo if the lead meets **all 3 criteria**:
1. **Real Business:** Verifiable business name + city/area (on Google Maps, Facebook, or in-person shop).
2. **Decision Maker:** Owner, doctor, principal, or manager — not a random inquiry asking *"rate kya hai?"* with no business details.
3. **1 Concrete Input:** At least their business name + niche + WhatsApp/phone (ideally a menu photo, Facebook link, or 2–3 service items).
- *If someone refuses to share even their business name:* Send links to your existing live samples (`/demos/angara.html`, `/demos/safa.html`, `/demos/zarghoon-estates.html`, `/demos/sukoon-clinic.html`) instead of building custom.

### 4B. The 90-Minute Timed Build Sprint

| Minutes | Phase | Exact Action |
|---|---|---|
| **0–10** | **Select Theme & Recipe** | Open `Numanx-design-/builder.html#rN` matching the niche from **Part 1** (e.g., `#r4` Heritage restaurant, `#r6` Clinic, `#r21` Blush salon, `#r30` Luxe real estate, `#r43` Signboard school/contractor) OR clone `public/demos/sukoon-clinic.html` for ultra-fast clinic/local builds. |
| **10–25** | **Pull Real Business Facts** | Grab business name, area, phone, timings, and 4–6 real menu/service items + PKR prices from their Google Maps listing, Facebook page, or WhatsApp chat. Add 2–3 clean Urdu lines (`lang="ur" dir="rtl"`). |
| **25–60** | **Customize Hero, Offer & CTAs** | Copy `#site` from `builder.html` (with `tokens.css`, `themes.css`, `numanx.css`, `motion.css`, `sections.css`). Swap brand name, tagline, menu/price board, `data-wa` / `wa.me` links, and `tel:` link. Never invent fake reviews — keep proof sections as factual feature highlights or omit review strips until real reviews exist. |
| **60–75** | **Attach Preview Lock + 375px Check** | Enable the `window.PREVIEW` script (`ON: true`, `EXPIRES: "<+7 days YYYY-MM-DD>"`, `ALLOWED_HOSTS: ["demo.numanxstudio.com"]`, `STUDIO_WHATSAPP: "923368983061"`). Verify at **375×812** in DevTools: zero horizontal scroll, readable Urdu, working WhatsApp button. |
| **75–90** | **Deploy & Send 45-Sec Video** | Publish to preview URL (e.g. `demo.numanxstudio.com/<slug>` or Cloudflare Pages preview URL). Record a **45-second mobile screen video** tapping through *their* business name and WhatsApp order button. Send **both the video + preview link** on WhatsApp! |

### 4C. Guardrails Against Unpaid Exploitation
- Never put an unpaid demo on the client's own domain. Always host on your preview subdomain with `window.PREVIEW` (`ON: true` + `noindex, nofollow` + 7-day expiry).
- Once 50% deposit clears, flip `ON: false` (or build out the full multi-page Business/Signature site) and begin full Part 3 production delivery.

---

## Part 5: Pricing, Scope Rules, Payment Terms & Upsell Ladder

### 5A. Scope Boundary Matrix (Preventing Scope Creep)

| Package | Price | Strictly Included | Strictly Out of Scope (Extra Quote Required) |
|---|---|---|---|
| **Starter** (`12,000 PKR`) | 12,000 PKR | 1 single page, mobile-first, WhatsApp & Call buttons, Google Maps embed, timings & core info, 1 pre-launch revision round. | Extra pages, full Urdu translation toggle, Google Business Profile setup, logo design, >15 products/menu items. |
| **Business** (`25,000 PKR`) | 25,000 PKR | Up to 5 pages, Urdu + English, Google Business Profile setup, WhatsApp booking/contact form, up to 25 menu/service/product items, 2 pre-launch revision rounds. | Custom interactive calculators/passes, admin login/CMS, >25 SKU uploads, paid ads management, custom photography. |
| **Signature** (`45,000+ PKR`) | 45,000+ PKR | Custom art direction, interactive builders (Dastarkhwan/Care Plan/Marla calculator), downloadable PNG passes, booking flow or lightweight CMS, 3 revision rounds. | Native iOS/Android apps, POS/ERP hardware sync, ad spend, continuous daily content posting. |
| **Care Plan** (`2,500 PKR/mo`) | 2,500 PKR/mo | Managed Cloudflare hosting, SSL/uptime checks, backups, **up to 2 small edits/month** (price, photo, text, timing updates via WhatsApp). | **Adding a new page** (explicitly priced per package), complete redesigns, >2 edit batches/month. |

### 5B. Payment Milestones & Rails
- **Local (Pakistan):** **JazzCash, Easypaisa, or Bank Transfer** — **0 PKR** for demo -> **50% deposit** immediately on demo approval (before full build & domain purchase) -> **50% final balance** upon staging QA approval, **before pointing live DNS or handing over GBP/source files**.
- **International (GCC / UK / US):** 50% upfront / 50% pre-launch via **Payoneer, Wise, Remitly, or bank wire** in USD / AED / GBP.

### 5C. Anti-Scope-Creep Script & Copy-Pasteable WhatsApp Agreement

**Polite Out-of-Scope Script:**
> *"That's a great idea and will definitely help your customers! Since our agreed [Starter / Business] package covers [list core items], adding [extra page / custom feature] falls outside the original scope. I can add it for [X,XXX PKR] (adds [1–2] days to delivery). Should we include it as an add-on, or launch the current scope first and add it next?"*

**WhatsApp Project Agreement Template (Send BEFORE Taking 50% Deposit):**
```text
*NumanX Studio — Project Summary & Agreement*
Client: [Client Name] — [Business Name]
Package: [Starter 12,000 / Business 25,000 / Signature XX,000] PKR
Domain Add-on: [4,500 PKR/yr (Registered in your name) / Already owned]
Other Add-ons: [Logo 3,500 / Banners 2,500 / None]
Total Fee: [XX,XXX] PKR
Payment Terms (JazzCash / Easypaisa / Bank):
• 50% ([X,XXX] PKR) now upon demo approval to start full build
• 50% ([X,XXX] PKR) when completed site is tested & approved, before live domain DNS launch
Revisions: [1 / 2 / 3] rounds before launch. New pages or extra features are quoted separately before work begins.
Timeline: [4–5 / 7–8 / 10–14] days after all intake photos & menu details are received.
Post-Launch Care Plan (Optional): 2,500 PKR/month (hosting, backups, up to 2 small edits/month).

Please reply "Agreed" and send the 50% deposit screenshot to begin!
```

### 5D. 3-Engine Monetization & Upsell Ladder (Local + Recurring + Global)

1. **Engine 1 — Foot-in-the-Door Cash Wedge + Core PKR Packages:**
   - If a Quetta prospect hesitates at 12,000–25,000 PKR, offer **Google Business Profile Setup (`4,000 PKR` per `packages.ts`, or `4,500 PKR` bundled with a Counter QR Code Poster)** delivered in 48 hours — with **100% credited toward Starter or Business if they upgrade within 14 days**.
   - **Pre-Launch Add-On Stack:** Logo (`3,500 PKR`) + Social Banners (`2,500 PKR`) + Domain (`4,500 PKR/yr`).
2. **Engine 2 — Recurring & Prepaid Care Plan Pitch:**
   - Pitch **Monthly Care Plan (`2,500 PKR/mo`)** as *"83 PKR/day — less than one cup of chai — so you never touch anything technical; just voice-note price or photo changes on WhatsApp."*
   - Offer **Prepaid Cash Bundles** at launch for instant cashflow:
     - **6-Month Prepaid Care:** `12,500 PKR` (pay for 5 months, get 1 month free — saves 2,500 PKR).
     - **12-Month Prepaid Care:** `24,000 PKR` (2+ months free, or bundle annual domain renewal).
     - **Growth Care (5,000 PKR/mo)** for busy restaurants/real estate needing up to 6 updates/mo + 2 GBP posts/mo.
3. **Engine 3 — International Upsell Ladder (GCC / UK / US via `/global` or Direct Outreach):**
   - Never mix PKR rates into international pitches; benchmark against Dubai/London agency prices:
     - **LaunchPad (1-Page Lead Site):** **$299** / **AED 1,100** / **£240** (4–5 days)
     - **Business Growth (Up to 5 Pages, EN + AR/UR):** **$599** / **AED 2,200** / **£480** (7–8 days)
     - **Signature Interactive (`ANGARA`/`SAFA` level):** **$1,199+** / **AED 4,400+** / **£950+** (10–14 days)
     - **Global Care Retainer:** **$49/mo** / **AED 180/mo** / **£39/mo**

---

## Part 6: Outreach, Closing & Objection-Handling Playbook (English + Urdu)

### 6A. 24/7 Reachability Setup on WhatsApp Business (`+92 336 8983061`)
Configure these 4 tools in WhatsApp Business so zero overnight or busy-hour leads slip away:
1. **Greeting Message (24/7 First Contact):**
   > Assalam-o-Alaikum! Thanks for messaging **NumanX Studio** (Muhammad Numan, Quetta). I reply personally within **15–30 minutes** (9 AM–11 PM PKT). To get your **FREE 24-hour website demo**, reply with: (1) Business Name & City, (2) Business Type, (3) Menu/Services photo or short list. Live samples: `web.numanxstudio.com/#samples` *(اردو میں بھی میسج کر سکتے ہیں!)*
2. **Away Message (11:01 PM – 8:59 AM PKT):**
   > Assalam-o-Alaikum! You caught me outside live hours (9 AM–11 PM PKT). Your message gets **first priority at 9:00 AM**. Drop your Business Name + Type + 3–4 photos/prices right now and I'll start your free preview first thing in the morning!
3. **Quick Replies (`/` shortcuts):** `/samples` (5 live demo links + `toolshub.numanxstudio.com`), `/prices` (Starter 12k / Business 25k / Signature 45k+ / Care 2.5k), `/intl` (USD/AED/GBP tiers), `/pay` (JazzCash / Easypaisa / Bank IBAN), `/intake` (Part 2 checklist), `/meet` (Quetta in-person 15-min tea demo).
4. **Catalog Items:** Free 24h Demo (`0 PKR`), GBP Setup (`4,000 PKR`), Starter (`12,000 PKR`), Business (`25,000 PKR`), Care Plan (`2,500 PKR/mo`).

### 6B. Ready-to-Send Outreach Scripts (English + Urdu)

#### Script 1: Google Maps "No Website" Prospect (WhatsApp / DM)
- **English:**
  > Assalam-o-Alaikum [Business Name] team! I found **[Business Name]** on Google Maps — great reviews, though your **"Website"** button is empty so people searching at night can't see your [menu/services/timings] or tap to order on WhatsApp. I'm Muhammad Numan (`web.numanxstudio.com`), a web developer in Quetta. Here's a live sample of what we build: [link to closest demo e.g. `angara.html` or `safa.html`]. Want me to send a **free custom preview with your real name & prices in 24 hours**? Zero advance payment — pay only if you love it.
- **Urdu:**
  > السلام علیکم [کاروبار کا نام]، میں نے گوگل میپ پر آپ کا **[کاروبار کا نام]** دیکھا — ماشاءاللہ ریویوز بہت اچھے ہیں، لیکن وہاں آپ کی ویب سائٹ لنک موجود نہیں، جس کی وجہ سے نئے کسٹمرز کو آپ کا مینو/سروسز اور واٹس ایپ بٹن نہیں ملتا۔ میرا نام محمد نعمان ہے، میں کوئٹہ میں بزنس ویب سائٹس بناتا ہوں (`web.numanxstudio.com`)۔ ایک لائیو نمونہ دیکھیں: [ڈیمو لنک]۔ اگر آپ کہیں تو میں **۲۴ گھنٹے میں آپ کے نام اور ریٹ کے ساتھ مفت ڈیمو** بنا کر بھیج دوں؟ پسند نہ آئے تو ایک روپیہ بھی نہیں دینا ہوگا۔

#### Script 2: Quetta In-Person "Phone-in-Hand" Walk-In (Roman Urdu — 90 Seconds)
> *"Assalam-o-Alaikum bhai / doctor sahib. Mera naam Muhammad Numan hai, University of Balochistan se IT kar raha hoon aur Quetta ke businesses ke liye websites banata hoon. Maine Google Maps par aapka [clinic/restaurant/shop] dekha — jab log 'best [niche] in Quetta' search karte hain to website na hone ki wajah se doosre log upar aa jaate hain. Main koi advance paise nahi maang raha — bas 30 second yeh live demo dekhein* [open `angara.html` / `safa.html` / `sukoon-clinic.html` on phone]. *Agar aap kahein to kal isi time tak aapke naam aur menu/services ke saath free demo aapke WhatsApp par bhej doon. Pasand aaye to 50% baad mein, warna 0 rupees. Number save kar lein?"*

#### Script 3: International Cold Outreach (UAE / UK / US Diaspora & SMBs)
> **Subject:** Quick 45-sec website preview idea for [Business Name] ([City])  
> Hi [First Name], I noticed [Business Name] on Google Maps in [City] — strong reviews, though [your website link is missing / current site isn't mobile-first with instant WhatsApp or booking]. I run NumanX Studio (`web.numanxstudio.com`) and built interactive samples like [link `safa.html` or `angara.html`]. I recorded a 45-second Loom showing how we can capture more direct bookings: [Loom link]. Happy to build a **free live preview homepage for [Business Name] in 24 hours** (zero upfront). Full sites start at **$299 / AED 1,100 / £240** in 4–7 days. Worth a look? — Muhammad Numan (+92 336 8983061)

#### Script 4: 3-Touch Follow-Up Sequence (After Sending Demo)
- **48 Hours (Value Bump):**
  - *EN:* *"Assalam-o-Alaikum [Name], did you get 30 seconds to tap through the [Business Name] preview I sent? Tell me any colour, wording, or price tweak you want — I'll update it right away."*
  - *UR:* *"السلام علیکم [نام]، کیا آپ نے [کاروبار کا نام] کا مفت ڈیمو فون پر چیک کیا؟ اگر قیمت، تصویر یا کسی چیز میں تبدیلی چاہیے تو بتا دیں، میں ابھی کر دیتا ہوں۔"*
- **Day 5 (Downsell Wedge Option):**
  - *EN:* *"Hi [Name], totally fine if a full site isn't priority this week. If you just want your Google Maps listing fixed + WhatsApp button + Counter QR Poster so customers find you cleanly, I can do Google Business Profile setup in 48h for 4,000 PKR (credited 100% if you upgrade within 14 days). Want to start there?"*
- **Day 10 (Polite Close-the-Loop):**
  - *EN:* *"Assalam-o-Alaikum [Name], I'm tidying up this week's demo queue so I won't keep messaging you. Your [Business Name] preview stays saved for 7 days — just reply 'READY' anytime you'd like to take it live!"*

### 6C. Top 6 Objection-Handling Scripts (English + Urdu)

1. **"I already have a Facebook / Instagram page."**
   - *EN:* *"Keep your Facebook page — it's great! A website works alongside it: when someone searches Google for '[niche] Quetta' at night, Facebook posts don't rank and often ask for login. Your website ranks on Google, keeps your menu/prices organized 24/7, and belongs 100% to you."*
   - *UR:* *"فیس بک پیج ضرور رکھیں! مگر گوگل سرچ پر فیس بک پوسٹس نظر نہیں آتیں اور لاگ ان مانگتی ہیں۔ ویب سائٹ گوگل پر اوپر آتی ہے، آپ کا مینو اور ریٹ ہمیشہ سامنے رہتے ہیں، اور یہ 100% آپ کی اپنی ملکیت ہوتی ہے۔"*
2. **"It's too expensive / My budget is 5,000 PKR."**
   - *EN:* *"I get it. A custom site takes 4–8 days of build + testing, and just 1–2 extra customers recover 12,000 PKR permanently. If cash is tight right now, let's start with Google Business Profile setup (4,000 PKR) so Maps starts bringing calls — and I'll credit all 4,000 PKR toward Starter or Business within 14 days."*
   - *UR:* *"سمجھ سکتا ہوں۔ اگر ابھی ۱۲,۰۰۰ مشکل ہیں تو ۴,۰۰۰ روپے میں گوگل میپ سیٹ اپ کروا لیں — جب اس سے نئے گاہک آئیں تو باقی رقم دے کر مکمل ویب سائٹ بنوا لیں، آپ کے ۴,۰۰۰ ضائع نہیں ہوں گے۔"*
3. **"Who will update prices or photos later?"**
   - *EN:* *"You never touch any code. With the 2,500 PKR/month Care Plan, you send new prices or photos on WhatsApp and I update the site for you (up to 2 small edits/month)."*
   - *UR:* *"آپ کو کچھ ٹیکنیکل نہیں کرنا۔ ماہانہ دیکھ بھال (2,500 روپے/ماہ) میں بس واٹس ایپ پر نئی قیمت یا تصویر بھیج دیں، میں خود اپڈیٹ کر دوں گا۔"*
4. **"How do I know you won't disappear after taking advance?"**
   - *EN:* *"Three guarantees: (1) You pay 0 PKR until you see your working demo live on your phone, (2) I'm an IT student at University of Balochistan right here in Quetta (we can meet in person), and (3) the domain is registered in YOUR name. Test my live web apps anytime at toolshub.numanxstudio.com."*
   - *UR:* *"پہلی بات، ڈیمو پسند آنے تک کوئی ادائیگی نہیں۔ دوسری بات، میں یونیورسٹی آف بلوچستان کا آئی ٹی اسٹوڈنٹ ہوں اور کوئٹہ میں موجود ہوں — ہم بالمشافہ مل بھی سکتے ہیں، اور ڈومین آپ کے اپنے نام پر رجسٹر ہوتا ہے۔"*
5. **"I'll think about it / Ask my partner."**
   - *EN:* *"Definitely! It's much easier to show your partner an actual working website than explain an idea. Send me your business name and 3–4 items — I'll send your free preview within 24 hours so you two can review it together."*
   - *UR:* *"بالکل مشورہ کریں! خالی بات سے بہتر ہے کہ آپ انہیں اپنی ویب سائٹ کا لائیو ڈیمو دکھائیں۔ بس نام اور چند تفصیلات بھیج دیں، ۲۴ گھنٹے میں مفت ڈیمو تیار ہوگا۔"*
6. **"Can you build it free for exposure?"**
   - *EN:* *"The 24-hour preview is already 100% free with zero risk. Taking a site live takes 4–8 days of engineering + SEO + speed QA — I keep Starter affordable at 12,000 PKR (50% after demo approval, 50% at launch)."*

### 6D. 30-Day Revenue Turnaround Schedule (Weekly Targets & Daily Routine)

| Week | Core Focus | Weekly Output & Conversion Targets | Target Cash Collected (PKR) |
|---|---|---|---:|
| **Week 1 (Days 1–7)** | **Emergency Cash + Local Demos:** Configure WhatsApp Business + vCard; walk 15 Quetta shops/clinics; message 50 Google Maps leads without websites. | Close 2–3 GBP setups (`4,000–4,500` each) + 1 Starter (`12,000`) + 1 Business 50% deposit (`12,500`). | **36,500 – 38,000 PKR** |
| **Week 2 (Days 8–14)** | **Deliver & Capture Proof + Launch Global:** Ship Week 1 builds, collect final 50%, sell 2x 6-month prepaid Care Plans (`12,500` each), capture **2 real testimonials** for `testimonials.ts`, send 15 GCC/UK Looms/day. | Final balances + 2x 6m Care (`37,500`) + 2 new Business deposits (`25,000`) + 1 GBP (`4,000`). | **66,500 PKR** |
| **Week 3 (Days 15–21)** | **High-Ticket PK + First Global Client:** Close 1x Global LaunchPad (`$299 ≈ 83,000 PKR`, 50% deposit = `41,500`) OR 1x PK Signature (`45,000+`, 50% deposit = `22,500+`), plus Week 2 balances. | Local balances/new (`37,000`) + 1 Global/Signature deposit (`22,500–41,500`). | **59,500 – 78,500 PKR** |
| **Week 4 (Days 22–30)** | **Referrals & Recurring Stack:** Ask Week 1–2 clients for referrals (`1 month free Care Plan`), deliver Global/Signature site for final 50%, close 2 more local/PK builds + prepaid Care. | Final Global/Signature 50% (`22,500–41,500`) + 2 local deals + Care (`45,000`). | **67,500 – 86,500 PKR** |
| **30-Day Total** | **Survival Floor (even at 50% hit rate): ~115,000 PKR** | **Full Target + 15,000–30,000 PKR/mo Care Plan base** | **~230,000 – 269,500 PKR** |

#### Daily Non-Negotiable Execution Block (Mon–Sat)
- **09:00–09:30 PKT:** Clear overnight WhatsApp inquiries + send Day 2 / Day 5 / Day 10 follow-ups (aim <15 min reply).
- **09:30–11:30 PKT:** Google Maps prospecting (10 Quetta/Pakistan + 10 Dubai/UK diaspora leads) + record 10 quick 45-sec Loom/screen previews.
- **11:30–13:30 PKT:** Mon/Wed/Fri = Quetta walk-in demos (5–7 shops/clinics with `ANGARA`/`SAFA`/`Sukoon` open on phone); Tue/Thu/Sat = paid client build fulfillment.
- **14:30–17:30 PKT:** **90-Minute Demo Factory** (build requested 24h previews strictly within 90 min each) + Part 3 Launch QA.
- **17:30–18:30 PKT:** Post 1 short 20-sec demo clip to WhatsApp Status + `@numanxstudio` Reels; update pipeline tracker (`Lead -> Demo Sent -> Approved -> 50% Paid -> Live -> Care Plan`).
- **18:30–23:00 PKT:** Fast-reply WhatsApp window before 11 PM Away Message activates.
