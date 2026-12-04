# NumanX Design System

The visual rules for every NumanX Studio site. The code version lives in two files you can copy into any project:

- `src/styles/tokens.css`: colours, type, spacing, radius and motion, as CSS variables (`--nx-*`).
- `src/styles/global.css`: reset, base type, buttons, cards, badges, forms and utilities, built only from those tokens.

If a rule here and the code disagree, fix the code.

---

## 1. Principles

1. **Editorial, not template.** Strong type, lots of white space, clear hierarchy. It should read like a well-set magazine page, not a SaaS landing kit.
2. **Flat and honest.** No gradients, glows, glassmorphism, neon, blobs, 3D or stock "rocket" art. Every element is a flat surface with a 1px line.
3. **Yellow is a fill, never a text colour.** It marks the one thing to press or notice.
4. **Phone first, slow internet first.** Every decision is checked at 375px on a slow connection.
5. **Bilingual by design.** Urdu sits next to English as an equal, with its own font, direction and line height.
6. **Only true things.** No fake reviews, stars, counters, client logos or urgency. Empty proof components stay hidden until real data exists.

---

## 2. Colour

| Token | Hex | Use | Contrast on white |
|---|---|---|---|
| `--nx-page` | `#ffffff` | Page background | n/a |
| `--nx-panel` | `#fafaf8` | Panels, alternate sections, table headers | n/a |
| `--nx-line` | `#ececea` | All 1px borders and dividers | decorative |
| `--nx-text` | `#111111` | Body text and headings | 18.9 : 1 |
| `--nx-muted` | `#5c5c5c` | Secondary text | 6.7 : 1 (AA) |
| `--nx-gold-text` | `#7a5a00` | Accent text: eyebrows, small highlights | 6.4 : 1 (AA) |
| `--nx-yellow` | `#ffc414` | **Fills only**: primary buttons, badges, highlight bars, footer band | n/a |
| `--nx-on-yellow` | `#111111` | The only text colour allowed on yellow | 11.8 : 1 on yellow |
| `--nx-danger` | `#a32020` | Form errors | 7.5 : 1 |

### Hard rules

- **Never put yellow text on white.** It fails contrast (about 1.6 : 1). For accent text, use `--nx-gold-text`.
- Text on yellow is always `#111`. Never white.
- No purple, no blue-to-purple, no extra brand colours. The palette is black, white, warm greys and one yellow.
- Form control borders use `#8a8a86`, which passes the 3 : 1 non-text contrast rule. `--nx-line` is for decorative dividers only.

---

## 3. Typography

| Role | Font | Weights | Token |
|---|---|---|---|
| Headings, big numbers, logo | **Archivo** | 700, 800, 900 | `--nx-font-display` |
| Body, UI, buttons | **Inter** | 400, 600 | `--nx-font-body` |
| Urdu | **Noto Nastaliq Urdu** | 400 | `--nx-font-urdu` |

All fonts are self-hosted through `@fontsource` (no Google Fonts requests). Archivo and Inter load the Latin subset only. Only the heaviest heading weight (Archivo 900) is preloaded.

### Scale

The scale is fluid, using `clamp()`, from 375px to 1280px:

| Token | Mobile → Desktop | Use |
|---|---|---|
| `--nx-step-5` | 40 → 74px | H1 |
| `--nx-step-4` | 34 → 58px | H2 |
| `--nx-step-3` | 27 → 40px | Big statements, footer line |
| `--nx-step-2` | 22 → 28px | H3, card titles, CTA band |
| `--nx-step-1` | 18 → 21px | Lede paragraphs |
| `--nx-step-0` | 16 → 17px | Body |
| `--nx-step--1` | 13 → 14px | Small print, eyebrows |

- Headings: tight tracking (`-0.02em` to `-0.035em`) and `text-wrap: balance`.
- Body line height is 1.6, with a reading measure of about 40rem.
- Eyebrows: small uppercase Inter 600 in `--nx-gold-text`, with a short yellow bar before them.

### Urdu

- Always mark Urdu text with `lang="ur" dir="rtl"`. The global CSS then applies the Nastaliq font automatically.
- Line height must be **2.0 or more** (`--nx-urdu-leading: 2.1`). Nastaliq has tall ascenders and deep descenders, and anything tighter clips them.
- Urdu runs about **12% bigger** than the Latin text next to it (`--nx-urdu-scale: 1.12`).
- Weight is always 400. The browser would otherwise fake a bold, which looks broken in Nastaliq.
- No letter-spacing. Spacing breaks the joins between letters.
- Use Urdu for feelings and trust: headlines, promises, FAQ. Use English for technical words. Every key section gets both.

---

## 4. Spacing and layout

- 4px base: `--nx-space-1` (4px) up to `--nx-space-9` (96px).
- Sections use `--nx-section-y`, which is 64px on phones and 120px on desktop.
- Content width is `--nx-max` (72rem / 1152px) plus `--nx-gutter` on each side.
- Grids are 1 column on phones, then 2, 3 or 4 columns from 640, 768 and 1024px.
- Alternate sections with `.section--panel` (`#fafaf8` plus top and bottom lines) for rhythm. Don't use colour blocks.

---

## 5. Components

### Buttons (`.btn`)

| Variant | Look | Use |
|---|---|---|
| `.btn--primary` | Yellow fill, `#111` text | The main action: "Get your FREE demo website" |
| `.btn--secondary` | `#111` 2px outline, transparent | The backup action: "Chat on WhatsApp" |
| `.btn--dark` | `#111` fill, white text | WhatsApp in the sticky bar and floating button |

- Minimum height 52px (44px for `.btn--sm`). Pill radius.
- **Hover:** primary goes to `#f0b400`; secondary fills black with white text.
- **Active:** a 1px press-down (only when motion is allowed) and a darker fill.
- **Focus:** a 3px `#111` outline with a 6px yellow halo, visible on any background.
- At most one primary button per view, apart from the mobile sticky bar.

### Cards (`.card`)

- Flat. 16px radius, 1px `#ececea` border, white or `#fafaf8` background.
- **No shadows**, gradients or glows.
- Linked cards turn their border `#111` on hover and lift 2px.

### Badges (`.badge`)

- A yellow pill with `#111` bold text, for "Most popular".
- `.badge--outline` is a white pill with a line, for "Sample design".

### Highlight bar (`.mark`)

- A yellow bar behind the lower part of a word. The text stays `#111`.
- Use it once per heading at most.

### Icons

- **Lucide only**, rendered at build time as inline SVG with stroke width 1.75. Icons are registered in `src/lib/icons.ts`, so no unregistered icon can creep in.
- Inside `.icon-dot` (a 44px square with a 12px radius and a panel background) when an icon introduces a card.
- **No emojis anywhere.**
- Lucide has no brand icons, so WhatsApp uses the `MessageCircle` chat bubble, always with the word "WhatsApp" next to it.

### Footer

- A solid yellow band (`--nx-yellow`) with `#111` text and links.
- On yellow, focus rings use a white halo instead.

### Forms

- Labels sit above fields and are always visible, never just placeholder text.
- Inputs are at least 52px tall with a 16px font, so iOS doesn't zoom on focus.
- Radio choices are pill-shaped and turn yellow when selected.
- Errors show a `--nx-danger` border, using `:user-invalid`.

---

## 6. Motion

- Native CSS transitions and CSS Scroll-Driven Animations only. No animation libraries.
- Durations: `--nx-dur` (`160ms`) for hover/icon nudges, `--nx-dur-md` (`280ms`) for `<details>` FAQ expansion and tab swaps, `--nx-dur-lg` (`460ms`) for the hero `.mark` yellow highlight sweep. Easing: `cubic-bezier(0.2, 0, 0, 1)`.
- Compositor-friendly properties (`opacity`, `transform` / `translate`, `rotate`) plus native `::details-content` `block-size` with `interpolate-size: allow-keywords`.
- Scroll progress bar (`animation-timeline: scroll(root block)`) and below-the-fold `.reveal` entries (`animation-timeline: view()`, `animation-range: entry 0% entry 26%`) are strictly gated by `@supports` and `@media (prefers-reduced-motion: no-preference)` as progressive enhancements — never hiding hero content or trapping elements at `opacity: 0`.
- Everything sits inside `@media (prefers-reduced-motion: no-preference)` so users who prefer reduced motion get immediate static states.

---

## 7. Imagery

- Prefer drawn-in-CSS mockups, like the phone in `PhoneMockup.astro`, over screenshots. They weigh about 1KB.
- Real photos use `astro:assets` `<Image>`: AVIF or WebP, explicit `width` and `height`, `loading="lazy"`, and real alt text.
- No stock photos of handshakes, rockets, laptops or people pointing at screens.
- Any made-up design must carry a "Sample design" badge.

---

## 8. Accessibility checklist

- WCAG AA contrast for all text. Pairs are listed in section 2.
- Visible focus on everything. Never remove the outline without replacing it.
- Touch targets of 44px or more.
- One `<h1>` per page, and headings in order.
- A skip link is the first focusable element.
- Every form field has a `<label>`.
- Urdu blocks carry `lang="ur"` so screen readers switch voice.
- Links that open WhatsApp say so to screen readers: "(opens WhatsApp)".

---

## 9. Reusing on another NumanX site

1. Copy `tokens.css`, `global.css` and `fonts.css`.
2. Install the fonts: `npm i @fontsource/archivo @fontsource/inter @fontsource/noto-nastaliq-urdu @lucide/astro`.
3. Import the three CSS files, in that order, in the base layout.
4. Keep the rules in this file: yellow as a fill only, flat cards, Urdu at line height 2.0+, and no emojis.
