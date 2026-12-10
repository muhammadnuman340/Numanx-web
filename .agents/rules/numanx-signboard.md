---
trigger: always_on
description: Core NumanX Signboard v2 design tokens, WCAG contrast, Urdu Nastaliq typography, Cloudflare CSP self-hosting, Astro type-check gate, and safe Git push rules.
---

# NumanX Signboard & Engineering Standards

## 1. Colour & Contrast Token Pairing (`DESIGN.md`)
- **`--sign` (`#ffc414`) is fill only.** Never render yellow text on white (`1.6:1` fail). Every yellow surface uses `--signInk` (`#111111`, `11.8:1`).
- **Green (`--wa: #157a3f`, `--waD: #106233`) is for WhatsApp actions (and check icons) only.** Never use `--wa` on non-WhatsApp buttons; primary non-WhatsApp CTAs use `.btn--primary` / `.btn--ink` (`#111111`).
- **Focus rings on yellow:** Every yellow active control (`.board`, `.site-footer`, `.choice:has(input:checked)`, `.pk-finder__btn[aria-pressed='true']`, `.pl__run`, `.hero__tab[aria-selected='true']`, `/global .board`) must override `--nx-focus` (`#e5372b`, `2.7:1` fail on yellow) with `outline-color: var(--ink); box-shadow: 0 0 0 6px #fff;`.
- **No emojis:** Use Lucide icons via `src/components/Icon.astro` (`src/lib/icons.ts`) only.

## 2. Zero-Regression Urdu Typography
- Self-host `Noto Nastaliq Urdu` at **weight `400` only** (never fake-bold `600`).
- Every Urdu block requires `lang="ur" dir="rtl"`, `line-height >= 2.0` (`--nx-urdu-leading: 2.1`), `letter-spacing: 0`, `unicode-bidi: isolate`, and `~1.12em` scale relative to adjacent Latin text.
- Never apply DOM letter-splitting (`.split`) to Urdu text (breaks Nastaliq ligatures).

## 3. Performance, Progressive Motion & CSP Self-Hosting
- Keep total client JS under **4.5 KB gzipped** on main funnel routes. Isolate heavy feature libraries (e.g., `qrcode` on `/qr`) to their dedicated route script.
- Prefer zero-JS CSS (`@view-transition`, `.sweep`, `.mask` capped at 2–3 mid-page previews, `<details>` FAQs, `<dialog>` drawers). Wrap motion in `@media (prefers-reduced-motion: no-preference)`.
- **Strict Cloudflare CSP (`public/_headers`):** Never link Google Fonts or external CDN scripts (`cdn.tailwindcss.com`) on production or `/demos/*`. Self-host `@fontsource`, local `public/demos/fonts/`, `public/demos/img/`, and prebuilt CSS (`npm run demo-css`, `npm run demo-images`).

## 4. Honesty, Proof & Type-Safety Gate
- Keep `Testimonials` and `ClientLogos` hidden while `src/data/testimonials.ts` / `src/data/clients.ts` are empty. Label fictional concepts `"Sample design"`.
- Always keep `@astrojs/check` and `typescript` installed in `devDependencies` and run `npm run check` + `npm run build` before finishing code changes so missing fields (e.g., undefined `site.*` properties) fail fast.

## 5. Safe Git Push for Large Binary Asset Commits
- When `git push` fails with HTTP `408` or `curl 55` on commits containing many WebP/font assets, push milestone commits incrementally over HTTP/1.1 before deleting any branches:
  `git -c http.version=HTTP/1.1 -c http.postBuffer=524288000 -c http.lowSpeedLimit=0 -c http.lowSpeedTime=999999 push origin <commit>:refs/heads/<branch>`
