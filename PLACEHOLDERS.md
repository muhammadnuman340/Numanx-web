# Placeholders and launch values

Only **1 placeholder** remains (`[CF_ANALYTICS_TOKEN]`, which you will supply when ready). All prices, timelines, proof links, live demos, and your portrait photo are now wired in.

After editing any value below, run `npm run build` and check the pages.

## Remaining placeholder to fill in

| Token | Where to set it | What it is |
|---|---|---|
| `[CF_ANALYTICS_TOKEN]` | `src/data/site.ts`, `cfAnalyticsToken` | Cloudflare dashboard, then Web Analytics, then Add a site: `web.numanxstudio.com`. Copy the token from the JS snippet. The beacon only loads once this is set. |

Click events (`data-track` on every demo and WhatsApp button, package choices and form submits) need **Cloudflare Zaraz** turned on for the domain. Cloudflare Web Analytics on its own counts page views only. See the README.

## Configured launch prices, timelines, and assets (adjust anytime)

| Item | Current value | Where to edit |
|---|---|---|
| Starter package (1-page, one-time) | `12,000` PKR · `4–5 days` | `src/data/packages.ts` (`starter`) |
| Business package (up to 5 pages, one-time) | `25,000` PKR · `7–8 days` | `src/data/packages.ts` (`business`) |
| Signature package (ANGARA / ZAFRAAN / SAFA interactive tier) | `45,000+` PKR · `10–14 days` | `src/data/packages.ts` (`signature`) |
| Monthly care plan | `2,500` PKR/month (up to 2 small edits/month; new page priced per package) | `src/data/packages.ts` (`carePlan`) |
| Add-on — Domain name | `4,500` PKR/year | `src/data/packages.ts` (`addOns` domain) |
| Add-on — Logo design | `3,500` PKR (one-time) | `src/data/packages.ts` (`addOns` logo) |
| Add-on — Social media banners | `2,500` PKR (one-time) | `src/data/packages.ts` (`addOns` banners) |
| Add-on — Google Business Profile setup only | `4,000` PKR (one-time) | `src/data/packages.ts` (`addOns` gbp) |
| Add-on — Adding a new page | `Per package` | `src/data/packages.ts` (`addOns` extra-page) |
| Demo turnaround | `24` hours | `src/data/site.ts` (`demoHours`) |
| Hero / overall delivery range | `4–8` days | `src/data/site.ts` (`deliveryDays`) |
| Payment terms | 50% after demo approval, 50% when live | `src/data/faq.ts`, `src/pages/pricing.astro` |
| Referral reward | `1 month free care plan` | `src/data/site.ts` (`referralReward`), `src/components/sections/Referral.astro` |
| Live proof links | Converter, ToolsHub, CableSpec | `src/data/site.ts` (`proof`) |
| Live interactive samples | ANGARA, ZAFRAAN, SAFA, Zarghoon Estates, Sukoon Family Clinic | `src/data/liveDemos.ts` & `public/demos/*.html` |
| About portrait photo | `src/assets/numan.jpg` (served as AVIF/WebP via `<Picture>`) | `src/components/sections/About.astro` |

## Check these facts too (they must stay true)

- **Facebook and Instagram URLs** in `src/data/site.ts` assume `facebook.com/numanxstudio` and `instagram.com/numanxstudio`. Fix them if they're different.
- **WhatsApp number** `923368983061` in `src/data/site.ts`.
- **"Free demo in 24 hours"** (`demoHours` in `src/data/site.ts`) is used across the site. Change it there if 24 hours becomes hard to keep.
- **Trust strip** (`src/components/sections/TrustStrip.astro`) and **Guarantee** (`src/components/sections/Guarantee.astro`): keep only promises you always honour.
- **About text**: "IT student at the University of Balochistan" lives in `src/components/sections/About.astro`.

## Real proof, when you have it

- **Testimonials:** add real ones (with the client's permission) to `src/data/testimonials.ts`. The section appears on its own once the list isn't empty.
- **Client logos and names:** add them to `src/data/clients.ts`. Same behaviour.
