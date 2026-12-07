# NumanX Design System: Ivory + Obsidian

The visual rules for every NumanX Studio site. The code version lives in three files you can copy into any project:

- `src/styles/tokens.css`: colours, type, spacing, radius, depth and motion as CSS variables (`--nx-*`), plus the `.section--ink` scope.
- `src/styles/fonts.css`: self-hosted Fraunces, Inter and the Urdu subset of Noto Nastaliq.
- `src/styles/global.css`: reset, base type, buttons, cards, badges, forms, motion hooks and utilities, built only from those tokens.

If a rule here and the code disagree, fix the code.

---

## 1. Principles

1. **Editorial, not template.** A serif display face, warm ivory pages, generous space and hairline rules. It should read like a well-made printed brochure, the same quality as the Signature demos (ANGARA, SAFA) it sells.
2. **Three dark stages, the rest ivory.** Obsidian is used only for: the header + hero (with the trust row), the sample showcase, and the footer. Everything else is ivory. Dark stays special because it is rare.
3. **Yellow means "press this".** `#ffc414` appears only on the primary CTA ("Get your FREE demo website", "Free demo", "Choose Business") and the N logo mark. Nowhere else: no yellow badges, icons, tabs, bands or highlights.
4. **Hairlines, not boxes.** Group content with 1px rules, space and numerals. No cards inside cards. Most lists are ledgers: rows split by hairlines.
5. **Depth on media only.** Shadows are for the phone mockup and the showcase screenshots. Cards and panels stay flat.
6. **Phone first, slow internet first.** Every decision is checked at 375px. The heavy motion runs on wide screens only.
7. **Bilingual by design.** Urdu sits next to English as an equal, with its own font, direction and line height.
8. **Only true things.** No fake reviews, stars, counters, client logos or urgency. Empty proof components stay hidden until real data exists. Sample designs always say "Sample design".

---

## 2. Colour

### Ivory (default)

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--nx-page` | `#faf7f1` | Warm ivory page | n/a |
| `--nx-panel` | `#f3eee4` | Alternate sections, table headers | n/a |
| `--nx-raised` | `#fffdf9` | Forms, tables and package cards sitting on ivory | n/a |
| `--nx-line` | `#e4ddd0` | Decorative 1px hairlines | decorative |
| `--nx-text` | `#16120e` | Body and headings; also the "ink rule" above lists | 17.4 : 1 ivory · 16.1 : 1 panel |
| `--nx-muted` | `#5e564c` | Secondary text | 6.8 : 1 ivory · 6.2 : 1 panel |
| `--nx-gold-text` | `#7a5a00` | Accent text, numerals, icons, `.mark` underline | 6.0 : 1 ivory · 5.5 : 1 panel |

### Obsidian (the three stages)

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--nx-ink-bg` | `#0f0c0a` | Stage background | n/a |
| `--nx-ink-panel` | `#1a1613` | Raised surfaces on ink | n/a |
| `--nx-ink-line` | ivory at 14% | Hairlines on ink | decorative |
| `--nx-ink-text` | `#f4eee4` | Text on ink | 16.9 : 1 ink · 15.6 : 1 panel |
| `--nx-ink-muted` | `#b4a898` | Secondary text on ink | 8.4 : 1 ink · 7.7 : 1 panel |
| `--nx-brass` | `#d4a359` | Accent text, numerals, rings and hairlines on ink | 8.5 : 1 ink · 7.9 : 1 panel |

### Brand and functional

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--nx-yellow` | `#ffc414` | **Fill only:** primary CTA + logo mark | n/a |
| `--nx-on-yellow` | `#16120e` | The only text colour on yellow | 11.7 : 1 |
| `--nx-danger` | `#a32020` | Form errors | 7.5 : 1 |
| form border | `#8f8576` | Inputs, selects, radio pills (WCAG 1.4.11) | 3.4 : 1 ivory · 3.6 : 1 raised |
| `.btn--secondary` border | text at 52% | Outline buttons | 3.7 : 1 ivory · 5.1 : 1 ink |

All pairs were measured with the WCAG formula, including text over the hero spotlight and the Business card glow (lowest: muted on the spotlight, 6.9 : 1).

### The `.section--ink` rule

Put `.section--ink` on a section (or a single card) to make it an obsidian stage. It remaps `--nx-page`, `--nx-panel`, `--nx-raised`, `--nx-line`, `--nx-text`, `--nx-muted`, `--nx-gold-text`, `--nx-border` and `--nx-focus` to the obsidian values, so every component inside (buttons, eyebrows, badges, Urdu lines, outline buttons) renders correctly on dark with **no per-component dark CSS**.

- It is used on: `Header`, `Hero`, `TrustStrip`, `Samples`, `Footer`, `StickyBar`, and the Business package card.
- `--nx-border` must be redeclared inside the scope (it is: on `:root` it resolves to the ivory hairline).
- The phone screen inside a dark hero resets the tokens back to light, because it shows a light website.

### Hard rules

- Never put yellow text on ivory (about 1.5 : 1). Accent text is `--nx-gold-text` on ivory and `--nx-brass` on ink.
- No purple, no blue, no extra brand colours. The palette is ivory, ink, warm greys, brass and one yellow.

---

## 3. Typography

| Role | Font | Weights | Token |
|---|---|---|---|
| Headings, numerals, prices, logo, FAQ questions | **Fraunces** | 500, 600 | `--nx-font-display` |
| Body, UI, buttons, eyebrows | **Inter** | 400, 600 | `--nx-font-body` |
| Urdu | **Noto Nastaliq Urdu** | 400 | `--nx-font-urdu` |

Fraunces was chosen from five serifs tested on the real pages (Fraunces, Playfair Display, Cormorant Garamond, Instrument Serif, Newsreader). It was the most legible at phone sizes, has crisp lining numerals for prices, is the lightest file (about 18KB per weight), and stays distinct from the demos' own Playfair and Cormorant.

All fonts are self-hosted through `@fontsource` (no Google Fonts requests), Latin subset only. Fraunces 500 (the H1 weight) is preloaded.

### Scale

Fluid with `clamp()`, from 375px to 1280px:

| Token | Mobile → Desktop | Use |
|---|---|---|
| `--nx-step-5` | 40 → 74px | (spare; nothing uses it now) |
| `--nx-step-4` | 34 → 58px | `display-l` |
| `--nx-step-3` | 27 → 40px | `display-m` |
| `--nx-step-2` | 22 → 28px | `display-s` |
| `--nx-step-1` | 18 → 21px | Lede paragraphs |
| `--nx-step-0` | 16 → 17px | Body |
| `--nx-step--1` | 14 → 14.4px | Small print (never under 14px) |

### Type roles

Every repeat of a role looks identical: one size, one line height, one tracking (`--nx-display-*`, `--nx-lh-display-*`, `--nx-ls-display-*` in `tokens.css`). Use the role, never a raw step plus a hand-picked line height.

| Role | Size | Line height / tracking | Used for |
|---|---|---|---|
| `display-xl` | 42 → 62px | 1.02 / -0.03em | Hero H1 (long business headlines drop to 3.3rem max, 21ch) |
| `display-l` | 34 → 58px | 1.05 / -0.025em | H2, page H1s, package prices |
| `display-m` | 27 → 40px | 1.08 / -0.02em | CTA band line, package names, showcase titles, footer line, guarantee and referral headings |
| `display-s` | 22 → 28px | 1.2 / -0.01em | H3, FAQ questions, business names, table heads |
| numerals | `display-l` or `display-m` | 1 / role tracking | "01"–"04", "2,500": capped at the H2 size so the heading always leads |
| `label` | 12.5px | Inter 600 caps, 0.12em | Eyebrows, footer column labels, table header labels |
| `label-s` | 11.5px | Inter 600 caps, 0.1em | Badges |
| body | `step-1` / `step-0` / `step--1` | 1.6 | Lede / body / small print |

- Headings are weight 500 (H3/H4 600) with `text-wrap: balance`.
- Prices and numerals: `font-variant-numeric: lining-nums tabular-nums`.
- Eyebrows: the `label` role in gold-text (brass on ink), with a 2rem × 1px rule before them.
- **Smallest text:** nothing a visitor reads is under 11px. Uppercase labels: badges 11.5px, footer and table-header labels 12px, eyebrows 12.5px; the hero phone's badge and hint 11px. Only the miniature screens inside the mock phones (`aria-hidden`) go smaller.
- `.mark`: a fine gold-text underline (0.055em, offset 0.13em) under one word per heading. On headings it draws in once from the left.

### Urdu

- Always mark Urdu text with `lang="ur" dir="rtl"`. The global CSS applies the Nastaliq font automatically.
- Line height **2.0 or more** (`--nx-urdu-leading: 2.1`).
- Urdu runs about **12% bigger** than the Latin next to it (`--nx-urdu-scale: 1.12`). Inside a large serif line (FAQ questions) it is set at 0.75em so it stays in proportion.
- Weight is always 400, and no letter-spacing.
- **Font loading:** the full Urdu font (~99KB) downloads only when Urdu text is shown. In English mode the only Urdu on screen is the toggle's "اردو", which uses `NX Urdu Label`: a 1.4KB subset of just those letters, inlined in the CSS (the CSP allows `data:` fonts for this). Keep the toggle on that font; putting the full Urdu stack there would bring the 99KB file back on every first visit. Both files come from `scripts/subset-urdu.py`.

---

## 4. Spacing and layout

- 4px base: `--nx-space-1` (4px) up to `--nx-space-9` (96px).
- Sections use `--nx-section-y`: 52px on phones up to 120px on desktop.
- Content width is `--nx-max` (72rem / 1152px) plus `--nx-gutter` on each side.
- Section headings are up to 54rem wide; ledes up to 40rem.
- Alternate ivory sections with `.section--panel` for rhythm.
- **Same colour in a row:** when two ivory sections (or two panel sections) meet, the second drops its top padding, so there is one section's worth of space between them, not two (`global.css`). Next to a CTA band, a plain section keeps half its padding on that side. Each section starts with its own rule, heading or box, so no extra line is added.
- **Tables on phones:** under 640px (720px for the 3-package comparison) a table restacks instead of scrolling sideways: each row's label on its own line, the answers in columns under a header that stays in view below the site header. The `<table>` keeps explicit `role` attributes so it is still read as a table.
- **Tap targets:** at least 44px. Short text links ("FAQ", "Home") use `.tap-wide`, an invisible 44px hit area that doesn't move the text.
- **Shorter phone pages (no content cut):** on phones the care plan rows put the icon beside the text instead of above it (a 2x2 grid was tried on paper and rejected: the long "Edits" text would stand 13 lines tall beside a 3-line neighbour); the footer's "Websites for" and "Get started" lists sit side by side; the founder photo is 4:3. With the showcase swipe row, the home page went from 23,038px to 19,905px on a 390px phone. Tablet and desktop heights are unchanged.
- **Ink rule:** a list or ledger starts with a 1px `--nx-text` rule; rows below use `--nx-line`.

---

## 5. Components

### Buttons (`.btn`)

| Variant | Look | Use |
|---|---|---|
| `.btn--primary` | Yellow fill, ink text, soft yellow glow on hover | The main action only |
| `.btn--secondary` | 1px outline (text at 52%), fills with text colour on hover | WhatsApp and every backup action, on ivory or ink |
| `.btn--dark` | Text-colour fill | Rare; avoid on stages |

- Minimum height 52px (44px for `.btn--sm`). Pill radius. 1px borders.
- **Focus:** a 3px outline in `--nx-focus` (ink on ivory, ivory on stages) with a 6px yellow halo.
- At most one primary button per view, apart from the mobile sticky bar.

### Cards and panels

- **Radius scale:** `--nx-radius-lg` 20px for featured surfaces (package cards, demo form, guarantee), `--nx-radius` 14px for cards, tables and screenshots, `--nx-radius-sm` 10px for inputs, badges and photos, pills for buttons and chips. Nothing else.
- `.card`: `--nx-radius`, 1px hairline, no shadow. Linked cards turn their border ink and lift 2px on hover, and press to 98.5% on tap.
- **Every control has all its states:** hover (only on devices that hover), keyboard focus ring, and press. Outlined controls (finder chips, Urdu toggle, demo tabs, radio pills, FAQ arrows) take a soft text-colour tint on hover and press to 97%. The showcase screenshot lifts 3px and zooms 2% on hover, and its "Open live sample" arrow nudges with it. "Things I've built" rows are ledgers, so they don't lift: the rule turns gold and the arrow nudges out. Small round controls are outlined in `--nx-line-strong`.
- **Columns line up:** every multi-column section uses `--nx-col-gap` (48px), so the 4-up steps' middle line sits exactly on every half-split section's line.
- **Button pairs on small phones** (under 480px) are both full width, so they look deliberate and sit under the thumb.
- Most former card grids are now ledgers (Problem, Solution, BusinessGrid, CarePlan, About facts and products, feature lists on business pages).
- **Guarantee:** one raised panel with three hairline-divided columns. Never cards inside it.
- **Packages:** Starter and Signature are raised ivory cards; **Business is the ink card** (`.section--ink`) with the yellow CTA. The picked state is a 1px ink (or brass on Business) ring and a 6px lift, not a colour fill.

### Showcase (`Samples.astro`)

- An obsidian stage. Each sample is an editorial row: framed screenshot (7 parts) and text (5 parts), alternating sides from 960px (even rows swap the column widths too, so every screenshot stays the same size), stacked from 768 to 959px. Chosen from five layouts tested (featured + grid, bento, zig-zag, swipe row, gallery wall): the zig-zag gives every demo an equal, large, readable preview.
- **Phones (under 768px): a swipe row.** A tiny desktop screenshot can't be read at 349px, so each sample becomes a card with the phone-shaped capture (the hero phone's 375/750 files, top 4:5 crop through a `<picture>` source), its number and "Sample design" on one row, category, name, a 2-line summary and the two links at the card's foot. Cards are 84% wide so the next one peeks in. It is CSS scroll-snap, so it scrolls and snaps without JavaScript; `src/scripts/samples-rail.ts` only runs the bars and the "1 / 5" counter (hidden until the script runs, so it is never wrong) and, on keyboard focus, brings the whole card to the snap edge (otherwise snap pulls a focused link back off screen). The home showcase went from 3,575px to 1,125px tall on a phone.
- Wide screenshots are real captures at 800w and 1600w (`scripts/capture-thumbs.mjs`). `sizes` matches the real width: 680px from 960px, 92vw from 768 to 959px (the screenshot fills the column). Below 768px it says 60vw, so a phone on a page with a single live sample (no swipe row) loads the light 800px file.
- No fake browser chrome. Each row carries "Sample design" plus category and tier, and a `01 / 05` numeral.

### Hero phone (`PhoneMockup.astro`)

- Chosen from 15 variants (frames: black slab, titanium, brass, ivory ceramic, frameless; calls to action: full overlay, compact sheet, glass card, floating pill, outside button; staging: flat, 3D tilt, second phone behind, brass halo).
- **Winner:** titanium edge (gradient border) around a black bezel, side buttons, Dynamic Island in a real status bar (time, signal, wifi, battery in the demo's own colours), a brass halo and floor shadow, and a small pill "Run live demo" with the "Sample · NAME" label above it. The demo's own headline is no longer repeated over it.
- The preview is captured at the live iframe's width (375 × 812, plus @2x) with `node scripts/capture-thumbs.mjs --phone`, so it is never cropped and matches the live demo exactly.
- Brass is kept off the frame (it fought the yellow button) and the phone stays flat (a tilt skewed the demo text, which is what sells).
- The five sample tabs are one segmented control in a single row at every width (68px each at 390, 54px at 320).
- **Business pages without a live demo** (Schools, Academies, Salons, Shops, Pharmacies) show a designed mini-site, not a wireframe: the sample site's own colour (`sample.accent` in `businesses.ts`, one deep tone per type that carries white text), the type's icon as the logo and as an embossed mark in a hero made of soft light (no photo, no stripes), the four sections from `businesses.ts` as a 2x2 tile grid with icons picked from each section's name, a Maps card and a WhatsApp bar. Nothing on it is invented: every word comes from the business data. Every size inside is in `em`, so one set of rules draws the hero phone (11px), the phone-width hero (240px wide, 9.8px) and the showcase card phone (8.5px). It now shows under the hero text on phones too. The showcase card on the same page shows a second screen of that site, `screen="menu"`: its menu open on the deep brand colour, the sections as large rows, the main button and WhatsApp. So a page never shows the same screen twice.

### Badges (`.badge`)

- A small outlined label: uppercase 0.72rem (11.5px), `0.1em` tracking, in gold-text (brass on ink). `.badge--outline` uses the muted colour and hairline.

### Icons

- **Lucide only**, inline SVG, registered in `src/lib/icons.ts`.
- `.icon-dot` no longer draws a box: the icon stands alone in gold-text (brass on ink), stroke 1.6.
- Circles with a 1px gold-text border mark the guarantee shield, the referral gift and the thank-you check.
- **No emojis anywhere.** WhatsApp uses the `MessageCircle` bubble, always with the word "WhatsApp".

### Header, footer, sticky bar

- **Header:** obsidian at 92% with a 12px blur, the yellow N, ivory nav with an underline sweep, ivory-outline Urdu toggle, yellow "Free demo". A 2px brass scroll-progress line.
- **Footer:** obsidian, the yellow N, a serif closing line, brass column labels, ivory links with an underline sweep.
- **Sticky bar (under 1272px: phones, tablets, small laptops):** obsidian with blur; yellow "Free demo" plus an ivory-outline WhatsApp button. On pages with a hero it stays hidden until the hero's own two buttons (`[data-hero-cta]`) scroll off screen, and hides again when they come back. From 768px the two buttons are 240px wide and centred instead of stretching. Under 1272px `html` has `scroll-padding-bottom` equal to the bar (and the footer has matching bottom padding), so focused and scrolled-to items never end up behind it. Its height is reserved from the first paint (no layout shift on slow connections).
- **Floating WhatsApp (1272px and up):** a 56px round ink button with a brass hairline border; the "Chat on WhatsApp" label slides out on hover or keyboard focus. It is centred in the empty margin beside the content column (48px from 1272 to 1359px, where the margin is narrower), so it never covers content. Below 1272px there is no margin to sit in (at 1180px it covered 42 text and control elements on the home page), so the sticky bar takes over instead: one quick-contact control per width, never both. On pages with a hero it stays tucked away until the hero scrolls past (the hero has its own WhatsApp button), so it never covers the demo tabs.
- **Icons:** `favicon.svg` and `apple-touch-icon.png` are the header mark (yellow square, Fraunces 600 N), built by `node scripts/make-icons.mjs`.

### Forms

- Labels above fields, always visible. Inputs at least 52px tall, 16px font.
- Fields sit on `--nx-raised` with the `#8f8576` border.
- Radio pills turn ink with ivory text when selected.
- Dropdowns use `appearance: none` with an ink chevron, so they match the text inputs (native arrows return in forced-colours mode).
- Text selection is a brass tint (35%) with the text keeping its own colour on every surface.

---

## 6. Motion

Vanilla CSS and about 3KB of JS (`src/scripts/motion.ts`, `src/scripts/embers.ts`). Several patterns are adapted from the **numanx-design motion kit** (`muhammadnuman340/Numanx-design-`: `motion.js`, `motion-ultra.js`, `page-transitions.css`).

| Effect | Where | Rules |
|---|---|---|
| Kinetic headline (words rise into place) | Hero H1 | 768px and up only; phones paint the H1 at once for fast LCP |
| Staggered fade-up | Hero copy and phone | 768px and up only |
| Hero embers (brass motes) | Behind the phone | 960px+, mouse devices, no Save-Data, more than 2 CPU cores; starts when idle; stops off-screen and in hidden tabs |
| Magnetic CTA | Hero primary button | Mouse only, at most 8px |
| Mask reveal | Showcase screenshots | Inset frame opens once in view; static under reduced motion |
| Tilt + light sheen | Showcase screenshots | Mouse only, at most 5° |
| Drawn rules | How it works steps | CSS scroll-driven (`view()`), gold line draws across each step |
| `.mark` draw | Heading underlines | Once, 900ms |
| Underline sweep | Nav, footer, breadcrumbs | `.sweep` |
| Page transitions | Every page | `@view-transition { navigation: auto }`, header stays put |

- Easing: `--nx-ease` `cubic-bezier(0.2, 0, 0, 1)` for UI, `--nx-ease-out` `cubic-bezier(0.22, 1, 0.36, 1)` for entrances.
- Only `transform`, `translate`, `scale`, `opacity`, `clip-path` and `background-size` animate.
- Everything sits behind `prefers-reduced-motion: no-preference`. With reduced motion, all content is visible and static at once, and view transitions are off.

---

## 7. Imagery

- Real screenshots of the sample demos (with "Sample design" labels), the CSS phone mockup, and the founder's photo.
- The founder portrait is shown in monochrome with a touch of contrast and warms up on hover, so a casual photo reads as intentional. Touch screens can't hover, so there it warms up once the photo is 60% on screen. On phones it is a 4:3 crop (about 260px tall) instead of a full screen of portrait.
- Real photos use `astro:assets` `<Image>`: WebP, explicit size, lazy, real alt text.
- No stock photos of handshakes, rockets, laptops or people pointing at screens.
- Open Graph images (`npm run og`) use the same obsidian design.

---

## 8. Accessibility checklist

- WCAG AA contrast for all text, and 3 : 1 for control borders and focus rings, on both ivory and obsidian (section 2).
- Visible focus on everything; the ring flips to ivory on stages.
- Touch targets of 44px or more.
- One `<h1>` per page, headings in order. The kinetic H1 stays real text.
- A skip link is the first focusable element.
- Every form field has a `<label>`.
- Urdu blocks carry `lang="ur"` so screen readers switch voice.
- Links that open WhatsApp say so to screen readers: "(opens WhatsApp)".
- Decorative canvases, numerals and screenshots are `aria-hidden`.
- In-page links (`/#faq`, `/#how`) land exactly: mid-page sections render lazily with `content-visibility`, so `Base.astro` adds `nx-cv-off` (render everything) on any `#` link click or when a page opens with a hash.

### Speed

- Internal links prefetch on hover or focus, and the demo button prefetches `/demo` as soon as it is on screen (`astro.config.mjs`, `DemoButton.astro`). Astro skips prefetching on Save-Data and 2G.

### Live demos (`public/demos/*.html`)

The five demos load nothing from other sites, and their security policy in `public/_headers` allows nothing else. Each demo stays one self-contained HTML file. Re-run the matching step after editing a demo:

- **CSS (ANGARA, ZAFRAAN, SAFA):** Tailwind is compiled into each page's `<style id="tw-build">` (no Tailwind CDN script). After adding or changing Tailwind classes, run `npm run demo-css`. Theme colours and fonts are in `scripts/demo-tailwind/<demo>.config.cjs`. The block sits at the end of `<head>`, after the page's own styles, the same order the CDN used, so the cascade is unchanged.
- **Fonts:** self-hosted in `public/demos/fonts/` (Latin files only, `font-display: swap`), declared in each page's `<style id="demo-fonts">`. The Urdu font is a subset. If a demo's Urdu text gains a new character, run `python scripts/subset-urdu.py`.
- **Photos:** each photo has smaller copies (`-240`, `-480`, `-800`, `-960`, `-1200`.webp), and every `<img>` has a `srcset` and a `sizes` that matches its real width on screen, so a phone downloads a phone-sized file. After adding or replacing a photo, run `node scripts/demo-images.mjs`. Images built in JavaScript use `srcsetFor('img/…')`. The hero `<picture>` photos are kept full size on purpose.
- **Maps:** no embeds (the policy blocks them, and they are heavy on mobile data). Sukoon's location is a drawn street map (inline SVG) with a pin; the whole map is a link to the config's `GOOGLE_MAPS_LINK`, the same as "Get directions".
- **Headers:** Cloudflare adds the `/demos/*` headers to the site-wide `/*` ones, so a demo gets both security policies. That is why the `/*` rule uses `frame-ancestors 'self'`. With `'none'`, the hero phone could not show any demo.

---

## 9. Reusing on another NumanX site

1. Copy `tokens.css`, `fonts.css` and `global.css`.
2. Install the fonts: `npm i @fontsource/fraunces @fontsource/inter @lucide/astro` (plus the Urdu subset file).
3. Import the three CSS files, in that order, in the base layout.
4. Use `.section--ink` for at most three dark stages per page.
5. Keep the rules in this file: yellow only on the primary CTA and logo, hairlines instead of boxes, shadows on media only, Urdu at line height 2.0+, and no emojis.
