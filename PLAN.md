# PLAN — NumanX Studio Quetta Sales Funnel (web.numanxstudio.com)

Status: **waiting for approval.** Nothing will be built, installed or committed until you say OK.

---

## 1. Audit result

- The working folder `C:\numan\Numanx-projacts\website numanx` is empty, and there is no `muhammadnuman340/numanx-web` repo yet.
- So there is no existing framework to keep. This is a new build, and the stack below is a fresh choice.

## 2. Stack

| Choice | Why |
|---|---|
| **Astro 7.x (latest, 7.4.x on npm today), static output** (`output: 'static'`) | Ships zero JavaScript by default. Fits the 150KB budget and slow mobile connections. No backend. |
| `site: 'https://web.numanxstudio.com'` | Correct canonical URLs, sitemap and Open Graph URLs. |
| **Plain CSS with custom properties** (no Tailwind) | Tokens live in one `tokens.css` that other NumanX sites can copy. No build-time CSS framework. |
| `@fontsource/archivo` (700, 800, 900), `@fontsource/inter` (400, 500, 600), `@fontsource/noto-nastaliq-urdu` (400, 700) | Self-hosted fonts, as required. |
| `@lucide/astro` | Lucide icons rendered at build time as inline SVG. No icon JS ships to the browser. |
| `@astrojs/sitemap` | Generates `sitemap-index.xml` / `sitemap-0.xml`. |
| `sharp` (already an Astro dependency) | Builds the 1200×630 Open Graph PNG at build time, and converts images to AVIF/WebP via `astro:assets`. |
| **Hosting: Cloudflare Pages** (assumed) | Matches Cloudflare Web Analytics. Any static host works. |

Client JavaScript, total target under 4KB gzipped:
1. `wa.js` — source tracking (`?src=`) and WhatsApp link rewriting.
2. `demo-form.js` — builds the WhatsApp message on `/demo` only.
3. `track.js` — click events from `data-track` attributes.
4. Cloudflare Web Analytics beacon (loaded `defer`, from Cloudflare).

## 3. Funnel flow

```
Traffic: WhatsApp outreach · FB/IG @numanxstudio · Google
   │   (?src=whatsapp|fb|ig|google is captured on any page)
   ▼
Landing: /  or  /restaurants, /clinics, ... (8 business pages)
   │   Main CTA on every screen: "Get your FREE demo website" → /demo?type=<business>
   │   Backup CTA: "Chat on WhatsApp" → wa.me with a page-specific message
   ▼
/demo form → builds a WhatsApp message from the answers → opens wa.me → goes to /thank-you
   ▼
/thank-you → what happens next + WhatsApp fallback button
   ▼
Off-site (WhatsApp with you): demo in 48h → package choice (/pricing) → payment
(JazzCash / Easypaisa / bank) → onboarding → monthly care plan → referral
```

The site covers the steps up to the WhatsApp chat. The later steps are supported by content: the /pricing page, the care plan section, the payment methods in the FAQ, and the referral section.

## 4. Pages

| Route | Source | Purpose |
|---|---|---|
| `/` | `src/pages/index.astro` | Main landing page, sections a–o from the brief. |
| `/restaurants` `/clinics` `/schools` `/shops` `/real-estate` `/salons` `/pharmacies` `/academies` | **One** template: `src/pages/[slug].astro` + `getStaticPaths()` reading `src/data/businesses.ts` | Business-type landing pages. |
| `/demo` | `src/pages/demo.astro` | Free demo request form, sent through WhatsApp. |
| `/thank-you` | `src/pages/thank-you.astro` | Confirmation and next steps. `noindex`. |
| `/pricing` | `src/pages/pricing.astro` | Full package and add-on comparison. |
| `/404` | `src/pages/404.astro` | Simple not-found page with the demo CTA. |

### Home page section order (with a CTA band after every 2 sections)

1. Hero (H1, Urdu line, demo button, WhatsApp button, phone mockup)
2. Trust strip
3. Problem (3 pain cards)
   → **CTA band**
4. Solution (what you get)
5. Facebook page vs website table
   → **CTA band** (objection: "I have Facebook")
6. Business-type grid (8 cards)
7. Sample sites (labelled "Sample design")
   → **CTA band**
8. How it works (4 steps)
9. Packages (PKR placeholders)
   → **CTA band** (objection: price)
10. Monthly care plan (objection: "who will update it?")
11. About Muhammad Numan (objection: "will this guy disappear?")
   → **CTA band**
12. Guarantee
13. Testimonials (hidden until real data exists) + referral section
   → **CTA band**
14. FAQ (Urdu + English)
15. Final CTA + embedded demo form
16. Footer (solid yellow band)

### Business-type page template

Hero (business-specific H1 + Urdu line) → that business's pain point → its specific features → its sample-design card → how it works → packages → FAQ subset → final CTA. Every WhatsApp link carries that business's own pre-filled message.

## 5. Files to create

```
website numanx/
├─ PLAN.md                         this file
├─ DESIGN.md                       NumanX design system (reusable)
├─ PLACEHOLDERS.md                 every [PLACEHOLDER] to fill in
├─ README.md                       how to run, build, deploy, edit data
├─ package.json
├─ astro.config.mjs                site URL, sitemap, static output
├─ tsconfig.json
├─ .gitignore
├─ public/
│  ├─ robots.txt
│  ├─ favicon.svg
│  ├─ _headers                     Cloudflare Pages cache + security headers
│  └─ images/                      (only if an image can't go through astro:assets)
├─ scripts/
│  └─ og-image.mjs                 builds public/og/*.png (1200×630) with sharp
└─ src/
   ├─ styles/
   │  ├─ tokens.css                colours, type scale, spacing, radius (the design tokens)
   │  ├─ fonts.css                 @fontsource imports, Urdu font scoped to [lang="ur"]
   │  └─ global.css                reset, base type, buttons, cards, focus rings, utilities
   ├─ data/
   │  ├─ site.ts                   brand, phone, socials, URLs, timeline placeholders
   │  ├─ businesses.ts             8 business types: slug, copy (EN + UR), pain, features, SEO, WhatsApp message
   │  ├─ packages.ts               Starter / Business / Custom / care plan / add-ons
   │  ├─ faq.ts                    8–10 questions, EN + UR
   │  ├─ samples.ts                sample design cards
   │  ├─ testimonials.ts           EMPTY array — component hidden until filled
   │  └─ clients.ts                EMPTY array — logo strip hidden until filled
   ├─ lib/
   │  ├─ whatsapp.ts               buildWaLink(page, button, message) used at build time
   │  └─ schema.ts                 JSON-LD builders: ProfessionalService, FAQPage, BreadcrumbList
   ├─ scripts/                     client JS (bundled by Astro, tiny)
   │  ├─ wa.js
   │  ├─ demo-form.js
   │  └─ track.js
   ├─ layouts/
   │  └─ Base.astro                <head>, SEO meta, OG/Twitter, schema slot, fonts, analytics, sticky bar, float button
   ├─ components/
   │  ├─ Header.astro
   │  ├─ Footer.astro              solid yellow band
   │  ├─ Button.astro              primary / secondary / whatsapp variants, data-track
   │  ├─ WhatsAppLink.astro        builds the pre-filled link with page + button context
   │  ├─ Bilingual.astro           EN text + Urdu text block (dir="rtl", lang="ur")
   │  ├─ Icon.astro                thin wrapper over @lucide/astro
   │  ├─ StickyBar.astro           mobile bottom bar (demo + chat), hidden ≥ 768px
   │  ├─ FloatingWhatsApp.astro    desktop floating button, hidden < 768px
   │  ├─ CtaBand.astro             the "every 2 sections" CTA, with an optional objection line
   │  ├─ PhoneMockup.astro         CSS/SVG phone frame showing a sample site (no photo needed)
   │  ├─ SectionHeading.astro
   │  ├─ sections/
   │  │  ├─ Hero.astro
   │  │  ├─ TrustStrip.astro
   │  │  ├─ Problem.astro
   │  │  ├─ Solution.astro
   │  │  ├─ FacebookVsWebsite.astro
   │  │  ├─ BusinessGrid.astro
   │  │  ├─ Samples.astro
   │  │  ├─ HowItWorks.astro
   │  │  ├─ Packages.astro         used on /, business pages and /pricing
   │  │  ├─ CarePlan.astro
   │  │  ├─ About.astro
   │  │  ├─ Guarantee.astro
   │  │  ├─ Referral.astro
   │  │  ├─ Testimonials.astro     renders nothing when testimonials.ts is empty
   │  │  ├─ ClientLogos.astro      renders nothing when clients.ts is empty
   │  │  ├─ Faq.astro              <details>/<summary>, no JS
   │  │  └─ FinalCta.astro
   │  ├─ DemoForm.astro            shared by /demo and the home page's final section
   │  └─ PricingTable.astro        full comparison table for /pricing
   ├─ assets/
   │  └─ about-photo-placeholder.svg   photo slot until you send a real photo
   └─ pages/
      ├─ index.astro
      ├─ [slug].astro
      ├─ demo.astro
      ├─ thank-you.astro
      ├─ pricing.astro
      └─ 404.astro
```

## 6. WhatsApp link mechanism

1. **At build time**, every WhatsApp link already has a full `wa.me/923368983061?text=...` href with the page and button context, for example: *"Hi Numan, I saw your Restaurants page (hero button). I want a free demo for my restaurant."* Links work even when JavaScript is off.
2. **`wa.js` (runs on every page):**
   - Reads `?src=whatsapp|fb|ig|google` (anything else is ignored) and saves it in `sessionStorage`, so it survives the move from a landing page to `/demo`.
   - If a source is stored, it appends ` [Source: fb]` to the `text` of every `wa.me` link on the page.
3. **`demo-form.js` (on /demo and the home page's final form):**
   - Uses native HTML validation (`required`), with labelled fields.
   - On submit, builds a message from: business name, business type, area of Quetta, logo yes/no, extra notes, the page it came from and the source.
   - Opens `wa.me` in a new tab, then sends the current tab to `/thank-you`.
   - `/thank-you` has its own WhatsApp button in case the browser blocked the new tab.
   - The `/demo` page reads `?type=restaurants` so the business type is pre-selected when the visitor comes from a business page.

## 7. Analytics

- **Cloudflare Web Analytics** beacon with your token as `[CF_ANALYTICS_TOKEN]`. No cookies, no consent banner.
- **Limitation:** Cloudflare Web Analytics only counts page views and Web Vitals. It **does not support custom click events.**
- So `track.js` will do two things:
  - Read `data-track="hero-demo"`, `data-track="wa-sticky"`, `data-track="package-business"` and so on.
  - Send each event to `window.zaraz.track()` **if Cloudflare Zaraz is turned on**. Zaraz is free on Cloudflare and needs a toggle in your dashboard.
- Without Zaraz, events are recorded nowhere, but all the attributes are ready. I'll list this in the final report.
- Tracked events:
  - hero demo button
  - every WhatsApp button by position (hero, cta-band-N, sticky, float, footer, business page, thank-you)
  - form submits
  - package choices

## 8. SEO / local SEO

- One title and meta description per page, for example:
  - `/`: "Website Design in Quetta | Web Developer Quetta — NumanX Studio"
  - `/restaurants`: "Restaurant Website Quetta | Menu + WhatsApp Orders — NumanX Studio"
- JSON-LD:
  - `ProfessionalService` (a LocalBusiness subtype): Quetta, Balochistan, PK, with phone and `sameAs` socials. No address street or rating fields, since we don't invent data.
  - `FAQPage` on pages with an FAQ.
  - `BreadcrumbList` on business pages, /pricing and /demo.
- Open Graph and Twitter `summary_large_image`, with branded 1200×630 PNGs: one default image plus one per business page, generated by `scripts/og-image.mjs`.
- `@astrojs/sitemap`, `robots.txt` pointing to the sitemap, canonical URLs, one H1 per page, alt text on every image.

## 9. Performance plan

- Zero framework JS. Three small scripts, each loaded only where it's needed.
- Fonts:
  - Archivo and Inter use the Latin subset only, with `font-display: swap`.
  - The hero H1 font gets a `preload` link.
- **Noto Nastaliq Urdu is the main risk.** Its woff2 files are large, possibly 150KB+ per weight even when subset.
  - After installing it, I'll measure the real file sizes.
  - If it is too heavy, I'll ship **one weight (400)**, load it with `font-display: swap`, use no preload, and rely on `unicode-range` so it only downloads when Urdu glyphs appear.
  - If it is still too heavy, I'll build a subset with only the glyphs the site uses.
- **Budget rule I'll measure against:** HTML + CSS + JS under 150KB, with fonts reported separately. I'll report both numbers honestly.
- Images use `astro:assets` `<Image>` (AVIF/WebP, width and height set, `loading="lazy"`), except the hero mockup, which is pure CSS/SVG.
- Motion uses CSS transitions only, wrapped in `@media (prefers-reduced-motion: no-preference)`.

## 10. Accessibility

- AA contrast on every colour pair: yellow is only ever a fill, with #111 text on it. Gold text uses #7a5a00 on white.
- Visible `:focus-visible` rings.
- Buttons and links at least 44px tall.
- Every form field has a `<label>`.
- A skip link.
- `<details>` for the FAQ, so it works by keyboard.
- `lang="ur" dir="rtl"` on every Urdu block.

## 11. Build phases (one commit per phase on `quetta-funnel`)

After you approve:
1. `git init`, an initial commit on `main` with PLAN.md, then create the branch `quetta-funnel`.

Then the phases:

| # | Phase | Commit |
|---|---|---|
| 1 | Astro scaffold, fonts, `tokens.css`, `global.css`, DESIGN.md | `chore: scaffold Astro + NumanX design tokens` |
| 2 | Base layout, header, footer, buttons, WhatsApp link builder, sticky bar, floating button | `feat: layout and conversion components` |
| 3 | Data files and all home page sections | `feat: home landing page` |
| 4 | Business-type template + `businesses.ts` (8 pages) | `feat: business-type pages from one template` |
| 5 | /demo, /thank-you, /pricing, 404, form script | `feat: demo form, thank-you and pricing pages` |
| 6 | SEO: meta, schema, OG images, sitemap, robots | `feat: SEO, schema and OG images` |
| 7 | Analytics + tracking, performance/a11y pass, PLACEHOLDERS.md, README | `chore: analytics, perf and a11y pass, placeholders` |

## 12. Verification before I say "done"

- `npm run build` must pass with no errors.
- Check every page in the built-in browser at **375px** and **1280px**:
  - layout
  - sticky bar on mobile / floating button on desktop
  - form → WhatsApp URL is correct
  - `?src=fb` shows up in the message
  - keyboard navigation works
- Run Lighthouse (`npx lighthouse`, mobile preset) against `astro preview` for `/`, one business page, `/demo` and `/pricing`.
- The report will show **only the scores I actually measured**. If Lighthouse can't run on this machine, I'll say so.
- Measure the transfer size of each page (HTML + CSS + JS, and fonts separately).

## 13. Content rules I will follow

- No fake testimonials, logos, stars, counters, stats or urgency. Testimonial and logo components stay hidden until you fill in `testimonials.ts` / `clients.ts`.
- Every unknown is marked `[LIKE THIS]` and listed in PLACEHOLDERS.md: prices, referral reward, delivery days, photo, Cloudflare token, payment details, product URLs.
- No emojis. Only Lucide icons.
- Public name "Muhammad Numan", brand "NumanX Studio", socials @numanxstudio.

---

## 14. Open questions (my recommended default in bold)

1. **hreflang en/ur.** The brief puts English and Urdu on the same page. hreflang is meant for *separate* language URLs. Pointing `hreflang="ur"` at a page that doesn't exist is an SEO error.
   - **Default: treat each page as bilingual.** Use `<html lang="en">` with `lang="ur"` on Urdu blocks, plus `hreflang="en"` and `hreflang="x-default"` self-references only.
   - Alternative: build full `/ur/` mirror pages later. That doubles the page count.
2. **"Online in 7 days" (hero) vs "Live in [X] days" (step 4).** These must match, and you said to use only claims you can honour.
   - **Default: both use one placeholder, `[DELIVERY_DAYS]`.** The hero will say "online in [DELIVERY_DAYS] days" until you confirm 7.
3. **GitHub repo.** It doesn't exist yet.
   - **Default: local git only** (`main` + `quetta-funnel`). I won't create a GitHub repo or push unless you tell me to.
4. **Hosting.** **Default: Cloudflare Pages.** I'll add a `_headers` file and deploy notes in the README, but I won't deploy anything.
