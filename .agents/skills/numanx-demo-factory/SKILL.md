---
name: numanx-demo-factory
description: >-
  Build 24-hour custom client demo websites and multi-brand previews using Numanx-design-
  token themes, the 49 builder.html recipes, and the window.PREVIEW lock. Use when creating
  a client preview, onboarding a new niche, or adapting a Numanx-design- theme.
---

# NumanX 90-Minute Demo Factory

## When to Use
Use this skill whenever Muhammad Numan asks to build a 24-hour free client demo, spin up a niche preview, or adapt a theme/recipe from `Numanx-design-`.

## Core Architecture Rules
1. **Token-Only Multi-Brand Theming:** Keep shared structural and motion CSS (`tokens.css`, `numanx.css`, `motion.css`, `sections.css`) unchanged and swap only CSS custom properties via `<html data-theme="...">` (`signboard`, `heritage`, `luxe`, `cafe`, `fresh`, `clinic`, `blush`) in `css/themes.css`.
2. **Combinatorial Recipe Diversity (`MIN_DIFF >= 5` of 8 slots):** Select the matching recipe `#r1`–`#r49` in `builder.html#rN` (`js/recipes.js`) per `CLIENT-HANDBOOK.md` Part 1:
   - **Restaurants:** `heritage` / `cafe` / `luxe` / `fresh` / `signboard` (`#r1`–`#r5`, `#r10`, `#r12`, `#r15`, `#r18`, `#r22`, `#r24`–`#r26`, `#r31`–`#r33`, `#r37`–`#r40`, `#r45`, `#r46`).
   - **Clinics & Pharmacies:** `clinic` only (`#r6`, `#r13`, `#r20`, `#r27`, `#r34`, `#r41`, `#r48`) — keep calm static/split/quickbar heroes and never use kinetic/bouncing text on medical copy; or adapt `public/demos/sukoon-clinic.html`.
   - **Salons & Skin Studios:** `blush` (`#r7`, `#r14`, `#r21`, `#r28`, `#r35`, `#r42`, `#r49`; `.ba-scrub` before/after allowed for beauty/renovation only).
   - **Schools & Academies:** `signboard` / `clinic` (`#r8`, `#r15`, `#r29`, `#r41`, `#r43`).
   - **Real Estate, Shops, E-Commerce, Hotels, Contractors, B2B:** `luxe` / `heritage` / `fresh` / `signboard` (`#r9`, `#r11`, `#r16`, `#r19`, `#r23`, `#r30`, `#r36`, `#r44`, `#r47`).

## Steps
1. **Verify Qualification:** Confirm real business name, niche, and WhatsApp/phone before spending build time.
2. **Swap Real Content:** Replace sample names, prices, timings, `tel:`, Google Maps pin, and pre-filled `wa.me/` links (`data-wa`). Add 2–3 `lang="ur" dir="rtl"` headlines (`Noto Nastaliq Urdu` 400, `line-height >= 2.0`). Never invent fake reviews or logos.
3. **Self-Host Assets (CSP Compliant):** Use only local fonts (`/demos/fonts/...`), local WebP images, and inline/compiled CSS — zero external Google Fonts or CDN script links.
4. **Protect Unpaid Previews (`window.PREVIEW`):** Ship unpaid demo links behind the `window.PREVIEW` script (`ON: true`, `EXPIRES: "<+7 days YYYY-MM-DD>"`, `ALLOWED_HOSTS: ["demo.numanxstudio.com"]`, `STUDIO_WHATSAPP: "923368983061"`), which injects `noindex, nofollow`, a preview banner, watermark, and expiry lock. Flip `ON: false` only after 50% deposit clears.
5. **375px QA & Handoff:** Check `375x812` in DevTools (zero horizontal overflow, `>=44px` tap targets, working `wa.me` & `tel:`), and pair the preview URL with a 45-second mobile screen walkthrough.
