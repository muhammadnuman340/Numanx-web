# numanx-web

Sales site for NumanX Studio's website service for small businesses in Quetta. Going live at **web.numanxstudio.com**.

It's a static Astro site with no backend. Every lead goes to WhatsApp (`wa.me/923368983061`) with a pre-filled message that says which page and button it came from, plus the traffic source (`?src=`).

- **Plan:** [PLAN.md](PLAN.md)
- **Design system:** [DESIGN.md](DESIGN.md)
- **Things you must fill in:** [PLACEHOLDERS.md](PLACEHOLDERS.md)

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serve dist/ locally
npm run qa        # build, then check every page at 3 sizes and in 3 language modes
npm run demo-links   # check every sample link opens (needs the demos site live)
```

**Windows note:** if `astro build` fails with `Cannot find native binding` / `@rolldown/binding-...`, npm skipped an optional package (npm bug #4828, which happens more often on a flaky connection). The lockfile is correct, so fix it locally without saving it to `package.json`. Saving it would break Linux builds such as Cloudflare Pages.

```bash
npm i --no-save @rolldown/binding-win32-x64-msvc
```

## Edit content

Almost everything is data. You rarely need to touch a component.

| What | File |
|---|---|
| Phone, socials, delivery days, referral reward, analytics token, proof links | `src/data/site.ts` |
| Business-type pages (all 11 come from this one file) | `src/data/businesses.ts` |
| Packages, care plan, add-ons, prices | `src/data/packages.ts` |
| FAQ (English + Urdu) | `src/data/faq.ts` |
| Sample sites: the 28 on the demos site plus ANGARA, ZAFRAAN and SAFA | `src/data/demos.ts` |
| Trade questions and Urdu intro for each business page | `src/data/businesses.ts` (`faqs`, `introUr`) |
| Real testimonials and clients (hidden while empty) | `src/data/testimonials.ts`, `src/data/clients.ts` |

**Add a new business type:** copy an entry in `businesses.ts` and change the slug and copy. The page `/<slug>`, its sitemap entry, its hero chip (add a short label in `TierSwitcher.astro`) and its chip on `/work` appear automatically. Also add a line to `scripts/og-image.mjs` and run `npm run og` to give it a sharing image.

## Samples

The site shows 31 sample websites, sorted by package (Starter, Business, Signature).

- The 28 newer ones live in the repo `numanx-design-demos` and are served from **`https://demos.numanxstudio.com`** (`DEMO_HOST` in `src/data/demos.ts`). That host must be live before this site is deployed, or every sample link is broken. Check with `npm run demo-links`.
- ANGARA, ZAFRAAN and SAFA live here in `public/demos/`. The five older samples (Sukoon, Iqra, Zarghoon Bazaar, Zarghoon Estates, Noor) are no longer listed, but their files stay so links already shared on WhatsApp keep working.
- **Add a sample:** add an entry to `src/data/demos.ts` (first in its business type and package = shown first), then make its thumbnails: `npm run demo-thumbs -- --src ../numanx-design-demos` (or `--base https://demos.numanxstudio.com`). Files land in `public/demos/thumbs/x/`.
- Samples appear on `/work`, in the hero switcher (home and business pages), on the package cards and in each business page's package ladder.

## Language modes

The language button has three modes: **English + Urdu** (default), **Urdu only** (the page mirrors right to left) and **English only**. The choice is remembered.

- English text with an Urdu twin carries `data-en`. Urdu that only shows in Urdu mode carries `data-ur-only`. The small Urdu line under a heading carries `data-bi-only`. Rules are in `src/styles/global.css` ("Language modes") and `src/scripts/lang.ts`.
- English with no Urdu twin stays visible in Urdu-only mode. `npm run qa` lists every such string in `qa/urdu-fallback.txt`, so you can fill them in over time.
- `/global` turns Urdu-only mode off (`urduOnly={false}` on `Base`).

## Pages

| Route | Source |
|---|---|
| `/` | `src/pages/index.astro` |
| `/restaurants`, `/clinics`, `/schools`, `/shops`, `/real-estate`, `/salons`, `/pharmacies`, `/academies`, `/ecommerce`, `/hotels`, `/contractors` | `src/pages/[slug].astro` + `businesses.ts` |
| `/global` | `src/pages/global.astro` (international Obsidian Studio page in USD/GBP/AED) |
| `/qr` | `src/pages/qr.astro` (printable Counter QR Code Poster Studio) |
| `/demo` | `src/pages/demo.astro` (the form builds a WhatsApp message) |
| `/thank-you` | `src/pages/thank-you.astro` (noindex) |
| `/pricing` | `src/pages/pricing.astro` |
| `/work` | `src/pages/work.astro` (all samples, filter by package and business) |
| `/404` | `src/pages/404.astro` |

## How leads are tracked

1. Share links with a source: `https://web.numanxstudio.com/restaurants?src=whatsapp`. Accepted values are `whatsapp`, `fb`, `ig`, `google` and `gmb`. `utm_source` works too.
2. `src/scripts/wa.ts` remembers the source for the visit and adds `[Source: Facebook]` to every WhatsApp message.
3. Every WhatsApp link already says where it came from, e.g. *"Hi Numan, I saw your Restaurants page. I want a free demo for my restaurant. (from the top button) [Source: Facebook]"*.

## Analytics

- **Page views:** Cloudflare Web Analytics. It uses no cookies, so there's no consent banner. Set `cfAnalyticsToken` in `site.ts`.
- **Clicks:** every demo button, WhatsApp button (by position), package choice and form submit has a `data-track` name. `src/scripts/track.ts` sends them to **Cloudflare Zaraz** (`zaraz.track`). Cloudflare Web Analytics can't record custom events, so to see clicks:
  1. Cloudflare dashboard, then your domain, then **Zaraz**, then turn it on.
  2. Add a tool that receives events, for example Google Analytics 4, or Zaraz's own event log for testing.
  3. The events arrive with names like `demo-hero`, `wa-sticky`, `wa-cta-3`, `package-business` and `demo-form-submit`.

  Click names added with the samples and the switcher:

  | Name | What was clicked |
  |---|---|
  | `hero-type-<slug>`, `hero-tier-<tier>` | A business or package chip in the hero switcher. The `hero-switcher` event follows with the type, the package and how many samples matched |
  | `hero-switcher-open`, `hero-switcher-next`, `hero-switcher-all`, `hero-switcher-empty-demo` | Open the sample, show another, all samples, free demo when there is no sample yet |
  | `sample-want` (with `demo: <id>`) | "Want one like this?" on any sample (opens WhatsApp naming the sample and its package) |
  | `sample-open-<id>`, `ladder-open-<id>`, `ladder-more-<tier>`, `ladder-pricing` | Open a sample; more samples or full details from a business page's package ladder |
  | `package-sample-<id>`, `package-samples-<tier>` | A sample thumbnail, or "See all", on a package card |
  | `work-filter-tier-<tier>`, `work-filter-type-<slug>` (and `work-filter`) | The filters on `/work` |
  | `demo-work-empty-<tier>`, `demo-ladder-empty-<tier>` | Free demo where a package has no sample for that business yet |
  | `lang-bi`, `lang-ur`, `lang-en` (and `lang-mode`) | The three language modes |
  | `about-samples` | The samples link in the About section |

  Without Zaraz, clicks aren't recorded, but nothing breaks.

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22 or newer
- `public/_headers` sets security headers and long caching for `/_astro/*`.
- Add the custom domain `web.numanxstudio.com` in the Pages project.

Nothing in this repo deploys automatically.

## Regenerating assets

- **Sharing images** (`public/og/*.png`, 1200×630): `npm run og`
- **Urdu font subset** (`src/assets/fonts/`): `python -m pip install fonttools brotli`, then `python scripts/subset-urdu.py`. You only need this if you add rare Arabic-script characters, since the full Urdu alphabet is already included.
