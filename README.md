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
| Real testimonials and clients (hidden while empty) | `src/data/testimonials.ts`, `src/data/clients.ts` |

**Add a new business type:** copy an entry in `businesses.ts` and change the slug and copy. The page `/<slug>`, its sitemap entry and its card on the home page appear automatically. Also add a line to `scripts/og-image.mjs` and run `npm run og` to give it a sharing image.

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
