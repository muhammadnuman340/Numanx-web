# Placeholders to fill in

Every `[LIKE_THIS]` token on the site is something only you can decide. Each one is set in **one place**: change it there and every page updates. Unfilled tokens stay visible on the site on purpose, so nothing goes live half-done by accident.

After editing, run `npm run build` and check the pages.

## Prices and promises

| Token | Where to set it | What it is | Shows on |
|---|---|---|---|
| `[STARTER_PRICE]` | `src/data/packages.ts`, Starter `price` | One-time price of the Starter package. Digits only, e.g. `25,000` (the site adds "PKR"). | Packages, /pricing, FAQ |
| `[BUSINESS_PRICE]` | `src/data/packages.ts`, Business `price` | One-time price of the Business package. | Packages, /pricing, FAQ |
| `[CARE_PRICE]` | `src/data/packages.ts`, `carePlan.price` | Monthly care plan price. | Care plan, /pricing, FAQ |
| `[CARE_EDITS_LIMIT]` | `src/data/packages.ts`, `carePlan.features` "Edits" text | How many edits a month are included, e.g. "Up to 5 small edits a month." Delete the token if edits are unlimited. | Care plan |
| `[DOMAIN_PRICE]` | `src/data/packages.ts`, `addOns` domain | Yearly domain price. | /pricing, FAQ |
| `[LOGO_PRICE]` | `src/data/packages.ts`, `addOns` logo | Logo design add-on. | /pricing |
| `[BANNERS_PRICE]` | `src/data/packages.ts`, `addOns` banners | Social media banners add-on. | /pricing |
| `[GBP_PRICE]` | `src/data/packages.ts`, `addOns` gbp | Google Business Profile setup only. | /pricing |
| `[DELIVERY_DAYS]` | `src/data/site.ts`, `deliveryDays` | Days from payment to live site, e.g. `7`. The brief's hero says "7 days": set `7` only if you can always deliver it. | Home hero H1, How it works, FAQ |

## Payment and referrals

| Token | Where to set it | What it is |
|---|---|---|
| `[PAYMENT_TERMS]` | `src/data/faq.ts`, "How do I pay?" answer | Your terms, e.g. "50% after you approve the demo, 50% when the site goes live." Delete the token if payment is 100% after approval. |
| `[REFERRAL_REWARD]` | `src/data/site.ts`, `referralReward` | What a referrer gets, e.g. "PKR 3,000" or "one month of care plan free". |
| `[REFERRAL_TERMS]` | `src/components/sections/Referral.astro` | Any conditions. The current copy says the reward is paid "when they go live with a paid package". Change that sentence if it isn't true. |

## About you and proof

| Token | Where to set it | What it is |
|---|---|---|
| `[ABOUT_PHOTO]` | `src/components/sections/About.astro` | Your photo. Put it at `src/assets/numan.jpg` (portrait, at least 960×1120). The comment at the top of the file shows the two lines to swap in, so Astro serves it as AVIF/WebP with width and height set. |
| `[NUMANX_TOOLS_URL]` | `src/data/site.ts`, `proof` | The live URL of NumanX Tools. Until it's set, the card shows without a link. |

## Analytics

| Token | Where to set it | What it is |
|---|---|---|
| `[CF_ANALYTICS_TOKEN]` | `src/data/site.ts`, `cfAnalyticsToken` | Cloudflare dashboard, then Web Analytics, then Add a site: `web.numanxstudio.com`. Copy the token from the JS snippet. The beacon only loads once this is set. |

Click events (`data-track` on every demo and WhatsApp button, package choices and form submits) need **Cloudflare Zaraz** turned on for the domain. Cloudflare Web Analytics on its own counts page views only. See the README.

## Check these facts too (not tokens, but they must stay true)

- **Facebook and Instagram URLs** in `src/data/site.ts` assume `facebook.com/numanxstudio` and `instagram.com/numanxstudio`. Fix them if they're different.
- **WhatsApp number** `923368983061` in `src/data/site.ts`.
- **"Free demo in 48 hours"** (`demoHours` in `src/data/site.ts`) is used across the site. Change it there if 48 hours becomes hard to keep.
- **Trust strip** (`src/components/sections/TrustStrip.astro`) and **Guarantee** (`src/components/sections/Guarantee.astro`): keep only promises you always honour.
- **About text**: "IT student at the University of Balochistan" lives in `src/components/sections/About.astro`.

## Real proof, when you have it

- **Testimonials:** add real ones (with the client's permission) to `src/data/testimonials.ts`. The section appears on its own once the list isn't empty.
- **Client logos and names:** add them to `src/data/clients.ts`. Same behaviour.
