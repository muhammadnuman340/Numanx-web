# Audit & Premium Upgrade Plan — `web.numanxstudio.com`

**Prepared for:** Muhammad Numan (Founder, NumanX Studio — Quetta, Pakistan)  
**Target Repository:** `c:\numan\Numanx-projacts\website numanx` (`git HEAD: c91e7bd`)  
**Design Source of Truth:** `https://github.com/muhammadnuman340/Numanx-design-` (`DESIGN.md` Signboard v2)  
**Inputs Consolidated:** Live Chromium CDP + Build Audit (`audit-site-test.md`), Growth & Conversion Audit (`growth-conversion-plan.md`), and `Numanx-design-` Repo Inventory (`design-repo-findings.md`).

---

## 1. Executive Scorecard

**Overall Grade: B (78 / 100)** — *Technically fast, honest, and accessible at its core (A- engineering), held back to a B by 1 broken contact field, desktop float overlap, missing 24/7 voice/multi-channel reachability, buried proof, and a Quetta-only positioning ceiling.*

| Dimension | Score | Honest Verdict |
|---|---:|---|
| **Speed & Frontend Craft** | **92 / 100 (A)** | Astro 7 static build (`13` pages + sitemap), **3.81 KB gzipped** total client JS (`7` files, `3,903 B` gz), self-hosted `@fontsource` WOFF2 fonts, `0` console/network/image errors across `26/26` live browser runs, `0px` horizontal overflow at `375px` (even with all `72` Urdu blocks toggled ON). |
| **Design System Compliance (`DESIGN.md`)** | **82 / 100 (B)** | Strong Signboard identity (`#ffc414` fill, `#111111` ink, `#157a3f` WhatsApp green), clean bilingual EN+UR Nastaliq (`400` weight, `2.1` line-height), zero emojis. Hurt by 3 focus-ring rule misses on yellow active controls (`2.7:1`), `Footer` missing `(opens WhatsApp)` sr-only text, `<44px` tap widths on `FAQ`/`Home` links, and `--sign` used as text color in `Guarantee.astro`. |
| **Trust & Proof Architecture** | **70 / 100 (C+)** | Zero fake reviews or fake logos (`Testimonials` & `ClientLogos` stay hidden while `[]`), and 5 real interactive `/demos/*.html` samples work inside `Hero.astro`. However, `About.astro` renders a **blank** "Direct WhatsApp" value (`site.phone` is `undefined`), real shipped apps (`ToolsHub`, `Converter`, `CableSpec`) are buried at **Section 11**, and 5 of 8 niche pages hide the hero phone mockup under `600px`. |
| **Conversion & 24/7 Reachability** | **68 / 100 (C+)** | Instant `wa.me` + `DemoForm` → `/thank-you` handoff works cleanly, but there are **zero `tel:` call links**, **zero `mailto:` / `.vcf` vCard**, a slow-sounding `"usually the same day"` SLA, a Quetta-only `Area of Quetta` required dropdown that blocks Karachi/Lahore/GCC/UK leads, and no low-friction cash wedge (`4,500 PKR` Maps Fast-Start is buried in `/pricing` `addOns`). |
| **Client Demo Factory Readiness** | **85 / 100 (B+)** | `Numanx-design-` already holds `7` token themes, `49` distinct `builder.html` recipes, and `sukoon-clinic.html` has a working `window.PREVIEW` lock, yet `web.numanxstudio.com` barely taps the unused polished components (`page-transitions.css`, `.mask`, `.sweep`, `.action-bar`, `.menu-board`, `.tabs`, `.bento`). |

### What Already Works Well (Keep Intact)
- **Zero-JS/Low-JS Discipline:** Total client JS across the entire `dist/_astro/` folder is **7,154 B raw / 3,903 B gzipped**, with CSS scroll-driven progress (`Header.astro`), CSS `.reveal`, native `<details>` FAQ (`Faq.astro`), and click-to-mount scaled `375px` `<iframe>` previews (`PhoneMockup.astro` + `hero-phone.ts`).
- **Strict Honesty & Bilingual UX:** Every demo is clearly labelled `"Sample design"`; Urdu toggles cleanly between `EN` (`html[data-lang="en"]`) and `EN+UR` (`localStorage.nx_lang`) with zero `375px` overflow.
- **Solid SEO & Security Headers:** Valid `ProfessionalService`, `FAQPage`, and `BreadcrumbList` JSON-LD (`src/lib/schema.ts`), valid `sitemap-index.xml` (`11` indexable routes; `/thank-you` and `/404` excluded with `noindex, follow`), and strict CSP in `public/_headers`.

### What Hurts Trust & Conversions Most Right Now
1. **Broken "Direct WhatsApp" display (`About.astro:12`):** `site.phone` is `undefined` in `src/data/site.ts`, leaving the accountability box blank on every homepage visit.
2. **Unreachable by Phone/Email/vCard & Slow SLA:** Older local owners want a 1-tap `tel:+923368983061` call button and `numanx-studio.vcf` vCard; international/corporate leads need `mailto:` + global city options; `"usually the same day"` (`thank-you.astro:9`) feels slow vs. a 15–60 min daytime SLA + 24/7 WhatsApp auto-acknowledgment.
3. **Proof Buried After Pricing:** Skeptical buyers hit `Packages` (Section 9) before seeing Muhammad Numan's photo, UoB IT credential, and 3 live web apps (`About.astro`, Section 11).
4. **Desktop CTA Overlap (`FloatingWhatsApp.astro`):** On `1280×800` laptops, the fixed bottom-right WhatsApp pill covers the `"Run live demo"` button on `/restaurants` and the `+` in `45,000+` on `/pricing`.
5. **Quetta-Only Funnel Ceiling:** `DemoForm.astro` forces `Area of Quetta`, rejecting out-of-city Pakistan (`Karachi/Lahore/Islamabad`) and international (`UAE/UK/US`) inquiries where the same `ANGARA`/`SAFA` craft commands `5x–10x` higher fees.

---

## 2. Live Test & Technical Audit Findings

*All findings verified via `npm run build`, `dist/` inspection, and live Chromium (`--headless=new` CDP) against `astro preview` at `1280×800` (desktop) and `375×812` (mobile) across all routes and all 5 `/demos/*.html` files.*

### Build, Typecheck & Bundle Telemetry
- **`npm run check` (`astro check`) FAILS:** `@astrojs/check` and `typescript` are missing from `package.json` (`devDependencies`), so `astro check` prompts interactively and blocks CI/local type-checking. Installing them as devDependencies would have caught the `site.phone` TypeScript bug in `About.astro:12`.
- **`npm run build` (`astro build`) PASSES:** Built **13 HTML pages + `sitemap-index.xml` / `sitemap-0.xml` in 14.02s** (note: local `node_modules` required syncing with `npm install --no-save` because `@fontsource/archivo` had replaced `@fontsource/fraunces` in `package.json`; `@rolldown/binding-win32-x64-msvc` was present).
- **Page & Asset Weights:**
  - `dist/index.html`: `180,788 B` raw / `32,279 B` gz (inline CSS included); `dist/pricing.html`: `106,561 B` raw / `19,175 B` gz; `dist/demo.html`: `43,390 B` raw / `10,220 B` gz.
  - Self-hosted fonts: Archivo 700/800/900 (`42.5 KB` total WOFF2), Inter 400/600 (`48.1 KB` total WOFF2), Noto Nastaliq Urdu 400 (`101.6 KB` WOFF2).
  - Demo asset weight: `dist/demos/img/` has **94 WebP files totaling 10.56 MB** (`11,071,498 B`; largest: `zafraan/majlis.webp` at `253,098 B`).

### Exact Bugs, Accessibility & UX Gaps

| Severity | Exact Location | Observed Issue & Evidence | Required Fix |
|---|---|---|---|
| **P0** | `src/components/sections/About.astro:12` & `src/data/site.ts` | `value: site.phone` is `undefined` (`site.ts` only defines `whatsapp` and `whatsappDisplay`). Renders a blank line under **"Direct WhatsApp"** on `/`. | Replace `site.phone` with `site.whatsappDisplay` (`+92 336 8983061`), add `email` & `tel:+923368983061`, and make the card clickable (`tel:` / `wa.me`). Also add `@astrojs/check` + `typescript` to `devDependencies` so `npm run check` catches this. |
| **P1** | `src/components/FloatingWhatsApp.astro:24-39` | Fixed `right: 1.5rem; bottom: 1.5rem` overlaps Hero phone `"Run live demo"` CTA on `/restaurants` (`1280×800`) and `+` of `45,000+` on `/pricing` at initial scroll `0`. | Reveal `.float-wa` after scrolling past the hero (`y > 420px`) or use a compact `56×56` icon button below `1440px` so initial fold CTAs/prices are never occluded. |
| **P1** | `src/styles/global.css:70-74, 256`, `src/components/sections/Packages.astro:114`, `src/components/PhoneMockup.astro:129` | `:focus-visible` uses `--nx-focus` (`#e5372b` red). Only `.board` (`global.css:291`) and `.site-footer` (`Footer.astro:70`) override to `#111` + white halo. Yellow controls outside `.board`/`.site-footer` — `.pk-finder__btn[aria-pressed='true']`, `.choice:has(input:checked)`, and `.pl__run` — fail `DESIGN.md` §2 (`2.7:1` red-on-yellow contrast). | Add `outline-color: var(--ink); box-shadow: 0 0 0 6px #fff;` `:focus-visible` rules for `.pk-finder__btn[aria-pressed='true']`, `.choice:has(input:checked)`, and `.pl__run`. |
| **P1** | `src/components/Footer.astro:44-46` | WhatsApp link lacks `<span class="sr-only"> (opens WhatsApp)</span>`, violating `DESIGN.md` §8 (`waLinksWithoutSr` flagged in live DOM audit). | Add `<span class="sr-only"> (opens WhatsApp)</span>` inside the Footer WhatsApp `<a>` (and align demos when updated). |
| **P1** | `src/components/Footer.astro:35, 68` & `src/pages/[slug].astro:48, 138` | `FAQ` link in Footer measures `31×44 px` and `Home` breadcrumb link measures `37×44 px` on mobile (`min-height: 44px` is set, `min-width` is missing). | Add `min-width: var(--nx-tap)` (or horizontal padding) to `.site-footer a` and `.crumbs a`. |
| **P1** | `src/components/sections/Guarantee.astro:61, 78` | `.guarantee__ur` and `.guarantee__num` use `color: var(--sign)` (`#ffc414`) as text on `#111` / `#1c1c1c`. High contrast (`~11:1`), but `DESIGN.md` §2 says `"--sign: Fill only"`. | Either switch `.guarantee__num` to a solid yellow badge/tag (`.tag` style) and `.guarantee__ur` to `#fff`/`#e8e8e8`, or explicitly document the `.section--dark` exception in `DESIGN.md`. |
| **P2** | `src/pages/[slug].astro:54` | `eyebrow={`For ${b.examples.toLowerCase()}`}` turns `"BBQ"` into `"bbq"` on `/restaurants`. | Lowercase only the first character (`b.examples[0].toLowerCase() + b.examples.slice(1)`) so acronyms (`BBQ`) stay uppercase. |
| **P2** | `public/demos/angara.html`, `zafraan.html`, `safa.html` | Rely on runtime `https://cdn.tailwindcss.com` JIT + Google Fonts (`1.31 MB` transfer, `5.88s` cold FCP / `7.47s` load on `angara.html` vs. `60–324ms` FCP on Astro pages). Also minor `<44px` stepper/filter pills on mobile inside demos, and `site.cfAnalyticsToken` is still `'[CF_ANALYTICS_TOKEN]'`. | Keep Astro site CSP strict; long-term replace runtime Tailwind CDN in Signature demos with pre-compiled CSS + optimize `zafraan/majlis.webp` (`253 KB`) and siblings. Set real Cloudflare Web Analytics token in `src/data/site.ts`. |

---

## 3. Design Repo Gems (`Numanx-design-`)

Every selection below comes from `scratch/Numanx-design-` and strictly obeys `DESIGN.md` hard rules (`--sign: #ffc414` fill only, `--signInk: #111111` on yellow, `--wa: #157a3f` WhatsApp only, self-hosted `@fontsource` fonts at weight `400` for Urdu, zero emojis, `375px`-first, `<4 KB` gzipped JS budget, `prefers-reduced-motion` static fallback).

### A. Patterns to Pull into `web.numanxstudio.com`

| Pattern (File & Class in `Numanx-design-`) | Target in `website numanx` | Upgrade & Compliance Note |
|---|---|---|
| **`css/page-transitions.css`** (`@view-transition { navigation: auto; }`, `.brand { view-transition-name: nx-brand }`) | `src/styles/global.css` + `Header.astro` (`.logo`) | **0 B JS** native cross-document glide between `/`, `/pricing`, `/demo`, `/[slug]`, `/thank-you`. Wrap inside `@media (prefers-reduced-motion: no-preference)`. |
| **`.action-bar`** (`css/sections.css:30-35`) | `StickyBar.astro` (375px mobile bottom bar) | Upgrades 2-button mobile bar to 3 reachability actions: **Call** (`tel:+923368983061`, neutral border), **WhatsApp** (`.btn--wa` green `#157a3f` ONLY here), **Free demo** (`.btn--ink` black). Fits `375px` with `min-height: 52px` + safe-area padding. |
| **`.mask` image reveal** (`css/motion.css:28-31`) | `Samples.astro` (top 2–3 cards) & `About.astro` (`about__img`) | Planned in `REDESIGN-PLAN.md` §4 but never ported. Smooth inset `clip-path` + `scale(1.08 → 1)` reveal on scroll (`view()` or minimal IO), capped at 2–3 images, never delaying hero LCP. |
| **`.sweep` link underline** (`css/motion.css:78-80`) | `Header.astro` (`.site-nav a`), `Footer.astro` links | Zero-JS `background-size` underline sweep (`currentColor` on light/yellow, never yellow text on white). |
| **`.tabs` sliding yellow underline** (`css/motion.css:50-57` + `js/motion.js:58-80`) | `Hero.astro` (`.hero__tabs`) & `Packages.astro` (`.pk-finder__pills`) | Tactile sliding `--sign` (`#ffc414`) indicator bar + 200ms fade + keyboard `ArrowLeft`/`ArrowRight` support (`~450 B` JS). Yellow bar is a fill, active text stays `--ink`. |
| **`.menu-board`** (`css/sections.css:65-70`) | `src/pages/pricing.astro` (Add-ons table on `<640px`) | Eliminates `min-width: 520px` sideways table scrolling on `375px` phones by rendering add-ons with dotted leaders and `tabular-nums` prices. Pure CSS. |
| **`.bento` grid** (`css/motion-ultra.css:44-49`) | `About.astro` (`about__proof` — `Converter`, `ToolsHub`, `CableSpec` + UoB IT) | Replaces 3 small uniform cards with an asymmetric showcase grid (`.w2` highlighting `NumanX ToolsHub — 70+ browser tools`), collapsing cleanly to 1 column at `<560px`. Pure CSS, real numbers only. |
| **`.lift` + `.zoom`** (`css/motion.css:70-76`) & **`.fan`** (`css/motion.css:121-136`) | `Samples.astro` (`.live-sample__preview img`) | Adds `1.03×` image zoom inside `.live-sample:hover` (`@media (hover: hover)`); optional `.fan` card deck for desktop hero/samples preview (2×2 grid on phones). |
| **`form.stepper`** (`css/sections.css:117-129` + `js/sections.js:73-99`) | `DemoForm.astro` / `src/pages/demo.astro` (optional P1/P2 A/B) | 3-step progressive intake (`1. Business & Niche → 2. City/Area → 3. Logo & Notes`) with `--sign` yellow `.st-progress` bar. Keep `52px` heights, `16px` fonts, `#8a8a86` borders, and `.btn--wa` on submit. |
| **`.poster`** (`css/numanx.css:13`, already in `global.css:306` unused) | `FinalCta.astro` or `pricing.astro` (1 per page max) | Uses existing `--fs-poster` signboard scale for one bold promise line (`DESIGN.md` §3). |
| **`.acc-item` (`0fr → 1fr`)** (`css/motion.css:39-47`) | `Faq.astro` | Progressive cross-browser smooth accordion for Firefox/older Safari where `::details-content` doesn't animate yet. |

*Explicitly excluded from `web.numanxstudio.com` (per `DESIGN.md` §9 & performance budget):* `themes.css`, `body.has-cursor`, `canvas.particles`, `.orbit`, `.cutout`, `.grad-text`, `.pin-x`, `.tilt3d`, `.color-scroll`, and DOM-splitting `.split` (breaks Urdu Nastaliq ligatures).

### B. Client Demo Arsenal (`Numanx-design-` Themes + 49 `builder.html` Recipes)
For 24-hour client demos (`CLIENT-HANDBOOK.md` Part 1 & Part 4), `Numanx-design-` provides **7 token-swapped themes** (`signboard`, `heritage`, `luxe`, `cafe`, `fresh`, `clinic`, `blush`) and **49 pre-validated recipes** (`#r1`–`#r49` in `builder.html` / `js/recipes.js`, every pair differing in `>=5 of 8` slots):
- **Restaurants (`22` recipes across `signboard`/`heritage`/`luxe`/`cafe`/`fresh`):** T2 quick builds (`#r4, #r12, #r22, #r38, #r45`); T3 flagship (`#r1, #r2, #r3, #r18, #r32, #r37, #r39`).
- **Clinics & Pharmacies (`7` calm `clinic` recipes):** `#r6, #r13, #r20, #r27, #r34, #r41, #r48` — plus the `sukoon-clinic.html` / `bbb/index.html` single-file `window.PREVIEW` lock template.
- **Salons & Skin Studios (`7` `blush` recipes):** `#r7, #r14, #r21, #r28, #r35, #r42, #r49` (`#r21` & `#r49` include `.ba-scrub` before/after slider).
- **Schools & Tuition Academies:** `#r8, #r15, #r29, #r41, #r43` (`.mosaic`, `.tabs`, `form.stepper`, `.slots`).
- **Real Estate, Shops/Dry Fruit & Expansion Niches (COD E-Commerce, Hotels/Travel, Contractors, B2B/Global):** `#r9, #r11, #r16, #r19, #r23, #r25, #r30, #r36, #r44, #r47` (`.chips[data-filter]` + `.filter-grid`, `.quickbar`, `.masonry` lightbox, `.quote-hero` + `.stats`).
- **Unpaid Preview Protection:** Pair `builder.html` exports with `window.PREVIEW` (`ON: true`, `EXPIRES`, `ALLOWED_HOSTS`, `STUDIO_WHATSAPP`) proven in `public/demos/sukoon-clinic.html` until 50% deposit clears.

---

## 4. Prioritized Premium Upgrade Plan

### P0 — Immediate Trust, Reachability & Conversion Fixes (Day 1–2, ~3–4 hours total)
*Fixes live bugs, unlocks 24/7 voice + Pakistan/Global intake, and removes desktop overlap.*

| # | Upgrade | Exact Files to Edit | Effort |
|---|---|---|---:|
| **P0.1** | **Fix blank "Direct WhatsApp" value & add `tel:` + `mailto:` + `.vcf` vCard** — Replace `site.phone` with `site.whatsappDisplay`; add `telHref: 'tel:+923368983061'` and `email` in `site.ts`; ship static `public/numanx-studio.vcf` for 1-tap contact save in Quetta meetings. | `src/data/site.ts`, `src/components/sections/About.astro`, `src/components/Footer.astro`, `public/numanx-studio.vcf` (new) | 30 min |
| **P0.2** | **Upgrade `StickyBar.astro` to 3-button `.action-bar` (Call + WhatsApp + Free Demo)** — Add `Call` (`tel:+923368983061`, neutral border), keep `WhatsApp` green (`--wa`) only, keep `Free demo` black (`--ink`) and `hideDemo` prop support. | `src/components/StickyBar.astro` | 30 min |
| **P0.3** | **Fix `FloatingWhatsApp.astro` desktop overlap** — Reveal `.float-wa` on scroll (`y > 420px`) or render compact `56×56` pill on `768px–1439px` so `/restaurants` `"Run live demo"` and `/pricing` `45,000+` are never covered at `1280×800`. | `src/components/FloatingWhatsApp.astro` (+ small scroll observer or CSS media tweak) | 30 min |
| **P0.4** | **Open `DemoForm.astro` beyond Quetta & add fallback on `/demo` + `/thank-you`** — Rename `"Area of Quetta"` to `"City / Area"` (Quetta neighbourhoods + `Karachi / Lahore / Islamabad`, `Other Pakistan`, `UAE / Saudi / Gulf`, `UK / Europe / US / Other`); add optional callback phone input; unhide `"Rather just chat or call?"` on mobile `<960px` in `demo.astro`; update `thank-you.astro` SLA to `"15–60 min reply (9 AM–11 PM PKT)"` + `"Call +92 336 8983061"` button + Copy Message button. | `src/data/site.ts`, `src/components/DemoForm.astro`, `src/scripts/demo-form.ts`, `src/pages/demo.astro`, `src/pages/thank-you.astro` | 60 min |
| **P0.5** | **Fix WCAG & A11y audit failures** — (a) Add black + white-halo `:focus-visible` on `.pk-finder__btn[aria-pressed='true']`, `.choice:has(input:checked)`, and `.pl__run`; (b) add `<span class="sr-only"> (opens WhatsApp)</span>` in `Footer.astro`; (c) add `min-width: var(--nx-tap)` on `.site-footer a` and `.crumbs a`; (d) fix `b.examples` first-char lowercase in `[slug].astro:54` so `BBQ` stays `BBQ`. | `src/styles/global.css`, `src/components/sections/Packages.astro`, `src/components/PhoneMockup.astro`, `src/components/Footer.astro`, `src/pages/[slug].astro` | 45 min |
| **P0.6** | **Install `@astrojs/check` + `typescript` in `devDependencies`** — Restore working `npm run check` gate so missing `site.*` properties fail build immediately. | `package.json` | 10 min |

### P1 — Premium Polish, Proof Reordering & Conversion Packaging (Days 3–7, ~6–8 hours total)
*Elevates perceived quality using `Numanx-design-` gems and moves real proof above pricing.*

| # | Upgrade | Exact Files to Edit | Effort |
|---|---|---|---:|
| **P1.1** | **Reorder `index.astro` for Trust-Before-Price + Surface Live Web Apps (`Bento`)** — Move `Samples` higher and place a compact `"Built by Muhammad Numan — Test Live Products"` `.bento` strip (linking `ToolsHub`, `Converter`, `CableSpec` + `numan.jpg` + `"Meet in person in Quetta"`) above `Packages`. Keep full `About` story lower or unified cleanly. | `src/pages/index.astro`, `src/components/sections/About.astro`, `src/components/sections/TrustStrip.astro` | 90 min |
| **P1.2** | **Add `page-transitions.css`, `.sweep`, `.mask`, `.lift`+`.zoom`, and `.tabs` sliding bar** — Zero-JS view transitions + link sweeps + sample thumbnail `.mask` reveals (top 2–3 cards) + `Hero.astro` sliding yellow tab underline (`~450 B` JS, staying under `4.5 KB` total gzipped). | `src/styles/global.css`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/sections/Samples.astro`, `src/components/sections/Hero.astro`, `src/scripts/hero-phone.ts` | 2 hrs |
| **P1.3** | **60-Second Bilingual Founder Video Facade (0 KB until tapped)** — Add a click-to-play portrait/card in `About.astro` (thumbnail WebP + play button; loads compressed `<video>` only on click so LCP stays unaffected). | `src/components/sections/About.astro`, `src/assets/` | 60 min |
| **P1.4** | **Package & Wedge Funnel Upgrades** — Add `4,500 PKR` **"Google Maps + WhatsApp Fast-Start (100% credited toward any website)"** callout + Care Plan **6-month (`12,500 PKR`) / 12-month (`24,000 PKR`, free domain renewal)** prepaid options + `Growth Care (5,000 PKR/mo)` in `packages.ts` & `CarePlan.astro`; replace horizontal add-on table overflow on `<640px` with `.menu-board` dotted leaders in `pricing.astro`; fix `Guarantee.astro` dark-band yellow text vs. `.tag` alignment. | `src/data/packages.ts`, `src/components/sections/CarePlan.astro`, `src/components/sections/Guarantee.astro`, `src/pages/pricing.astro` | 90 min |
| **P1.5** | **Show Visual Proof on Mobile for All 8 Niche Pages** — Remove `@media (max-width: 599px) { .hero__visual:not(.hero__visual--live) { display: none; } }` in `Hero.astro` (or render a compact sample card / link to closest live demo) so `/schools`, `/shops`, `/salons`, `/pharmacies`, and `/academies` show visual proof on `375px` phones. | `src/components/sections/Hero.astro` | 30 min |

### P2 — Analytics, International Scale & Demo Performance (Week 2–3, ~6–10 hours total)

| # | Upgrade | Exact Files to Edit | Effort |
|---|---|---|---:|
| **P2.1** | **Create `/global` International Landing Page (`$299 / $599 / $1,199+`, AED & GBP)** — Clean dedicated route for GCC/UK/US prospects showcasing `ANGARA`, `ZAFRAAN`, `SAFA`, `Zarghoon`, English+Arabic/Urdu RTL capability, Payoneer/Wise payment terms, and zero PKR confusion. | `src/pages/global.astro` (new), `src/data/packages.ts`, `src/lib/schema.ts` | 2.5 hrs |
| **P2.2** | **Enable Real Analytics + First Case Study Proof** — Replace `'[CF_ANALYTICS_TOKEN]'` in `src/data/site.ts` with live Cloudflare Web Analytics token; populate `src/data/testimonials.ts` and `src/data/clients.ts` as soon as Week 1–2 real client reviews & URLs are collected (optionally using `.marquee` once 4+ real entries exist). | `src/data/site.ts`, `src/data/testimonials.ts`, `src/data/clients.ts` | 45 min |
| **P2.3** | **Add Printable Counter QR Poster Generator / Asset & Niche Expansion Pages** — Add a simple `/qr` or client handoff utility and expand `src/data/businesses.ts` for top-converting niches (e.g. `ecommerce`, `hotels`, `contractors`). | `src/data/businesses.ts`, `src/pages/` | 2 hrs |
| **P2.4** | **Optimize Heavy Signature Demos (`angara.html`, `zafraan.html`, `safa.html`)** — Compile Tailwind CSS statically (removing `1.31 MB` runtime `cdn.tailwindcss.com` JIT + `5.88s` cold FCP), compress `public/demos/img/` (`majlis.webp` `253 KB` → `<120 KB`), and fix `<44px` stepper/filter touch targets inside demos. | `public/demos/angara.html`, `public/demos/zafraan.html`, `public/demos/safa.html`, `public/demos/img/*`, `public/_headers` | 3–4 hrs |

---

## 5. Reusable "Good Steps" (Lessons to Save with `/learn`)

1. **Token-Only Multi-Brand Architecture (`Numanx-design-`):** Keep structural/motion CSS shared (`numanx.css`, `motion.css`, `sections.css`) and swap only CSS custom properties under `<html data-theme="...">` (`signboard`, `luxe`, `clinic`, `cafe`, `heritage`, `fresh`, `blush`) — 7 distinct visual brands with zero component duplication.
2. **WCAG Contrast by Token Pairing (`--sign` + `--signInk`, `--wa: #157a3f`):** Never use bright brand yellow (`#ffc414`) as text on white (`1.6:1`); pair every fill token with a dedicated ink token (`#111111`, `11.8:1`), enforce black + white-halo `:focus-visible` on *every* yellow control (not just `.board`), and verify green CTAs at AA (`#157a3f` = `5.4:1`).
3. **Zero-Regression Urdu Typography:** Self-host `Noto Nastaliq Urdu` at weight `400` only (never fake-bold `600`), with `lang="ur" dir="rtl"`, `line-height: 2.0–2.1`, `letter-spacing: 0`, `unicode-bidi: isolate`, and `~1.12em` scale relative to Latin text.
4. **Under-4KB Progressive Motion + Reduced-Motion Safety:** Prefer CSS `@view-transition`, CSS `scroll()`/`view()` timelines, native `<details>`, and `<dialog>` drawers; wrap all motion in `prefers-reduced-motion: no-preference`, support `.no-js`, and never animate prices, phone numbers, timings, or delay primary CTAs.
5. **Combinatorial Demo Diversity (`MIN_DIFF = 5` of 8 slots) + `window.PREVIEW` Lock:** Generate client demos across 8 orthogonal slots with domain guardrails (medical clinics stay calm/static; before/after stays beauty/renovation) and ship unpaid previews behind the `window.PREVIEW` watermark/expiry/domain lock until the 50% deposit clears.
6. **Type-Safe Config + Complete `npm run check` Gate:** Never leave `@astrojs/check` / `typescript` uninstalled when `package.json` defines `npm run check`; type-checking catches silent `undefined` template bindings (`site.phone` in `About.astro`) before production deploy.
