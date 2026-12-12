# NumanX Design System: Signboard (v2)

The visual rules for this site. The source of truth is the design repo **[muhammadnuman340/Numanx-design-](https://github.com/muhammadnuman340/Numanx-design-)**. This site uses its default **Signboard** theme, rebuilt on Astro:

- `src/styles/tokens.css`: the design repo's tokens (`--sign`, `--ink`, `--wa`, …) plus the older `--nx-*` names, which now point at them.
- `src/styles/global.css`: reset, type, buttons, cards, signboard components and motion, built only from those tokens.

If a rule here and the code disagree, fix the code. If the design repo changes, update both.

---

## 1. Idea

- **Idea:** a bright bazaar signboard. Yellow board, black lettering, the offer painted large.
- **Voice:** a confident local shop offer. Plain words, no hype.
- **Colour rule:** signboard yellow ground, black ink, WhatsApp green only on the action.

Still true from v1:

1. **Phone first, slow internet first.** Check everything at 375px.
2. **Bilingual by design.** Urdu sits next to English as an equal.
3. **Only true things.** No fake reviews, stars, counters, client logos or urgency. Empty proof components stay hidden until real data exists.
4. **No emojis.** Icons are Lucide only.

---

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `--sign` | `#ffc414` | Yellow boards, tags, offset shadow, footer. **Fill only** |
| `--signD` | `#e6a800` | Hover on yellow |
| `--signInk` | `#111111` | The only text colour on yellow (11.8 : 1) |
| `--ink` | `#111111` | Text, strong borders, the black demo button (18.9 : 1) |
| `--muted` | `#5c5c5c` | Secondary text (6.7 : 1) |
| `--line` | `#ececea` | Card borders, hairlines (decorative) |
| `--soft` | `#fafaf8` | Alternate bands |
| `--wa` / `--waD` | `#157a3f` / `#106233` | **WhatsApp actions only**. White label 5.4 : 1 |
| `--red` | `#e5372b` | Focus ring |
| `--deep` / `--onDeep` | `#111` / `#fff` | The one dark band per page |

### Hard rules

- **Never yellow text on white** (1.6 : 1). Yellow is a plate behind black text.
- **Green means WhatsApp.** Never use `--wa` for anything that does not open WhatsApp.
- On yellow, focus rings are black with a white halo, because red on yellow is only 2.7 : 1.
- Form control borders use `#8a8a86` (3 : 1 non-text contrast).

---

## 3. Typography

| Role | Font | Weights |
|---|---|---|
| Display, headings, buttons, prices | **Archivo** | 700, 800, 900 |
| Body, UI | **Inter** | 400, 600 |
| Urdu | **Noto Nastaliq Urdu** | 400 |

- Fonts are self-hosted via `@fontsource`. There are no Google Fonts requests. The design repo links Google Fonts; this site deliberately does not.
- Headings use line height 1.05, tracking `-0.02em` to `-0.035em`, and `text-wrap: balance`.
- `.poster` (`--fs-poster`, 48 to 128px) is for at most one signboard-size line per page.
- **Urdu:** use `lang="ur" dir="rtl"`. Line height 2.0 or more, about 12% larger than the Latin next to it, weight 400 only (the design repo's 600 would be a faked bold), and no letter-spacing.

---

## 4. Layout

- Content width is 1180px (`--nx-max`) plus `--nx-gutter`.
- Bands alternate between white and `.section--panel` (`--soft`, no borders).
- Use **one** `.section--dark` band per page. On this site it holds the Guarantee.
- Every CTA band and the final CTA sit on a **yellow board** (`.board`, 28px radius, flat yellow, no texture).

---

## 5. Components

### Buttons (`.btn`, 12px radius, Archivo 700, at least 52px tall)

| Class | Look | Use |
|---|---|---|
| `.btn--primary` / `.btn--ink` | Black fill, white text | "Get your FREE demo website". The main action that is not WhatsApp |
| `.btn--wa` | Green fill, white text | Every WhatsApp action. `WhatsAppButton.astro` renders this by default |
| `.btn--ghost` / `.btn--secondary` | Outline in the current text colour | Quiet actions: non-featured packages, "Open live sample", 404 |

- Hover lifts the button 2px (mouse only). Pressing scales it to 0.98.
- `.magnetic` on the hero demo button drifts up to 6px toward the cursor. It is mouse only and off with reduced motion.

### Cards

- `.card`: 2px `--line` border, 18px radius, no shadow.
- `.card--top`: black border plus `--shadow-sign` (8px yellow offset). Use at most one per group, for the featured package.
- Linked cards lift 4px and turn their border black on hover.

### Labels

- `.eyebrow` and `.badge`: a yellow plate with black Archivo 800 text and a 6px radius.
- `.badge--outline`: a white pill with a black line, for "Sample design".
- `.pill` / `.pill--on`: small grey or yellow chips.

### Signboard pieces

- `.board`: the yellow panel. Text inside is always `--signInk`.
- `.price`: Archivo 900 with tabular numbers.
- `.ticks`: a row of green Lucide checks with muted bold text, for short true claims.
- `.icon-dot`: the logo tile. A black plate with a yellow icon. `.icon-dot--yellow` is the reverse.
- Hero: the live phone sits on a flat yellow board, with two white floating badges (`.float`). The badges are decoration only and say only true things.
- How it works: numbered black circles. A curved line draws through them on wide screens and a vertical line joins them on phones.

### Header, bars, footer

- Header: sticky white glass (`blur(12px)`), black "N" logo tile with a yellow letter, and a yellow scroll-progress line.
- Phones & tablets (`0–1271px`): a 3-button bottom bar with "Call" (white/ink), "WhatsApp" (green), and "Free demo" (black). Wide desktop (`>=1272px`): a floating green WhatsApp button that appears only after scrolling past the hero fold.
- Footer: a solid yellow band with black text.

### Forms

- The form is a white card with a black border and `--shadow-float`. On the final CTA it sits on the yellow board.
- Labels sit above fields. Inputs are at least 52px tall with a 16px font. The chosen radio pill turns yellow with a black border.
- Submit is `.btn--wa`, because it opens WhatsApp.

---

## 6. Motion

- Easing `cubic-bezier(.22, 1, .36, 1)`. Buttons take 160ms, the FAQ 280ms, and the hero highlight sweep 460ms.
- Patterns in use:
  - `.reveal`: CSS scroll-driven fade-up, 768px and wider, on section headings and cards. Cards in a row are staggered (2nd and 3rd of every 3 start a little later).
  - Press feedback on tap: cards, hero tabs, FAQ icon, language toggle and menu button shrink slightly while pressed (phones included).
  - FAQ answers fade up 6px when opened.
  - Path-draw line in How it works: CSS `view()` timeline.
  - `.float`: badge bob.
  - `.magnetic`: hero CTA (`src/scripts/motion.ts`, under 300 bytes).
  - `@view-transition`, `.sweep`, `.mask`, and `.hero__tab-bar`: zero-JS view transitions, link underline sweeps, masked image reveals, and hero tab slider.
- Everything sits inside `prefers-reduced-motion: no-preference`. Nothing hides content before motion runs, and nothing delays a CTA.
- The heavier client patterns (`themes.css`, `motion-ultra.*` T3 effects, `sections.css` drawers/lightbox) are for client sites, not this one.

---

## 7. Imagery

- Prefer CSS-drawn mockups and the live demo phone over screenshots.
- Real photos go through `astro:assets` (AVIF/WebP, explicit size, lazy, real alt text).
- Any made-up design carries a "Sample design" badge.

---

## 8. Accessibility checklist

- WCAG AA contrast. The pairs are listed in section 2.
- Visible focus everywhere: a 3px red ring, or black with a white halo on yellow.
- Touch targets of 44px or more. One `<h1>` per page. A skip link comes first.
- Every field has a `<label>`. Urdu carries `lang="ur"`.
- WhatsApp links say "(opens WhatsApp)" to screen readers.

---

### Live demos (`public/demos/*.html`)

The five live demos self-host their CSS, fonts (`public/demos/fonts/`), and responsive images (`public/demos/img/`) with strict CSP headers in `public/_headers`. After editing a demo:
- **Tailwind CSS (ANGARA, ZAFRAAN, SAFA):** run `npm run demo-css` (`scripts/build-demo-css.mjs`, configs in `scripts/demo-tailwind/`).
- **Responsive photos:** run `npm run demo-images` (`scripts/demo-images.mjs`) to regenerate `240–1200px` WebP variants.

---

## 9. Not used on this site

The design repo also has `themes.css` (Luxe, Clinic, Café, Heritage, Fresh, Blush), `motion-ultra.*` Tier 3 effects, `sections.css` galleries/drawers, and the 49 site recipes in `builder.html`. Those are for building **client** demo sites, not the NumanX sales site.
