# REDESIGN PLAN: rebuild web.numanxstudio.com on the NumanX Design repo

Status: **built on branch `redesign-signboard` (2026-12-06).** Demo CTA colour decided: **black**.

What changed from the plan while building:
- `StickyBar` and `FloatingWhatsApp` stay two components (phone bar / desktop button) restyled to the signboard look, instead of one `.action-bar`. Same `data-track` names.
- Header keeps its current structure (glass blur, black logo tile); no hide-on-scroll.
- The path-draw line and `.reveal` are CSS scroll-driven (no JS). The only new JS is the magnetic hero CTA (`src/scripts/motion.ts`).
- The `--nx-*` names stay as aliases of the new tokens instead of being removed, so no component needed a rename.
- Verified: every `data-track` name and every `wa.me` link in `dist/` is identical to the build before the redesign; `public/demos/` unchanged; no horizontal scroll at 375px on any page; client JS 2.9KB gzipped in total.

Source design: [muhammadnuman340/Numanx-design-](https://github.com/muhammadnuman340/Numanx-design-) (latest: merge of PR #3, 2026-12-06).

---

## 1. What we found

- The design repo is the **"bright bazaar signboard"** system: yellow board `#ffc414`, black ink, WhatsApp green `#157a3f` only on the action, Archivo 900 + Inter + Noto Nastaliq Urdu.
- Its README says it was **taken from the original NumanX Websites sales page**. That page is commit `a5815e8` in this repo ("Add NumanX Websites sales page", 22 Nov). It was later replaced by the current Astro funnel (`55bd3fc`), which uses a flatter "editorial" look (yellow pill buttons, black WhatsApp button, no shadows).
- So "make it again" means: **bring the signboard look back, but keep everything the Astro funnel added** (8 business pages, demo form, pricing, Urdu toggle, tracking, SEO, live demos).

The design repo has more than the site needs:

| Part | Use on this site? |
|---|---|
| `tokens.css`, `numanx.css` (buttons, tag, pill, card, `.card.top`, price, steps, board, form, FAQ, trust, brand) | **Yes**: core of the reskin |
| `motion.css` / `motion.js` (reveal, magnetic CTA, path-draw steps, float badges, tabs, accordion) | **Some**: only the patterns listed in section 5 |
| `sections.css` / `sections.js` (`nav-bar`, `action-bar`, `hero-split`, `quote-hero` + stats, `stepper`) | **Some**: see section 4 |
| `themes.css`, `motion-ultra.*`, `page-transitions.css`, `builder.html`, 49 recipes | **No**: these are for *client* sites. Signboard (the default, no `data-theme`) is the NumanX theme |

## 2. Scope

**Reskin, not rebuild.** Keep:

- Astro 7 static build, all routes, `src/data/*` content
- `src/lib/whatsapp.ts`, `src/scripts/wa.ts` (`?src=` tracking), `src/scripts/track.ts`
- Every `data-track` name (`demo-hero`, `wa-sticky`, `wa-cta-N`, `package-*`, `demo-form-submit`, …) so Zaraz events don't break
- Sitemap, schema (`src/lib/schema.ts`), OG images, `_headers`, canonical URLs
- `public/demos/*.html` (the 5 live demos) unchanged in this pass

Change: tokens, global CSS, every component's markup/classes, motion, and `DESIGN.md`.

## 3. Design decisions to settle

The current `DESIGN.md` forbids several things the design repo uses. Proposed answers:

| Topic | Site now | Design repo | Proposal |
|---|---|---|---|
| WhatsApp button | black `.btn--dark` | green `.btn.wa` `#157a3f` | **Green** (it's the brand rule: green only on the action) |
| "Get your FREE demo" CTA | yellow pill | no rule (not WhatsApp) | **Open question** (see end): black `.btn.ink`, or yellow with ink border |
| Shadows | none | `--shadow-sign` (8px yellow offset), `--shadow-float` | **Allow**: yellow offset on the featured package and the hero board only; float shadow on the form |
| Button radius | pill (999px) | 12px | **12px** |
| Card border | 1px line | 2px line, 18px radius | **2px / 18px** |
| Focus ring | black + yellow halo | red `#e5372b` | **Red**, 3px, offset 3px (white halo on the yellow footer) |
| Fonts | self-hosted `@fontsource` | Google Fonts link | **Keep self-hosted** (privacy, no third-party request, already subset) |
| Urdu weight | 400 (subset file) | 600 | **Keep 400**: no new font file, Nastaliq fake-bold looks broken |
| Hero art | CSS phone mockup + switcher | two phones on a dotted yellow board + floating "pop" badges (from `a5815e8`) | **Two phones on the yellow board**, reusing `PhoneMockup.astro` screens |
| Checkmarks | Lucide icons | `✓` text glyph in green | **Keep Lucide** `Check` icon, coloured `--wa` (no emoji/glyph drift) |

## 4. Component map

| Site component | Becomes | Notes |
|---|---|---|
| `Header.astro` | sticky glass nav from `a5815e8` (`nav`, `.brand` with black "N" tile) or `.nx-nav.nav-bar` (hides on scroll down) | Keep EN/Urdu toggle and mobile menu |
| `StickyBar.astro` + `FloatingWhatsApp.astro` | `.action-bar` (phone bottom bar: WhatsApp / Call / Demo) | Merge into one; keep `wa-sticky` track name |
| `sections/Hero.astro` | H1 + `.ur` line + `.trust` ticks left, two phones on yellow board right, `.pop` badges with `.float` | Phone view: title, phones, buttons |
| `TrustStrip.astro` | `.trust` row | |
| `Problem.astro`, `Solution.astro` | `.card` grid; one `.band.soft` between plain bands | |
| `FacebookVsWebsite.astro` | table inside `.card`, `.pill` / `.pill.on` header ("Facebook page" vs "With NumanX") | |
| `BusinessGrid.astro` | `.card` links with `.lift` hover | |
| `Samples.astro` | `.card` + `.tag` "Sample design"; masked image reveal (`.mask`) on the previews | Max 2–3 masks per page |
| `HowItWorks.astro` | `.path-steps` (curved line draws through 4 steps; vertical on phones) | Fallback: plain `.steps` |
| `Packages.astro` + `pricing.astro` | `.card` / `.card.top` + `.tag` "Most popular" + `.price` (tabular numbers) | Keep package finder |
| `CarePlan.astro`, `Guarantee.astro` | one `.band.dark` (black band, yellow accents): one per page only | Guarantee is the best fit |
| `About.astro` | portrait + text; `.quote-hero` + `.stats` only with real numbers | No made-up stats |
| `Testimonials.astro`, `ClientLogos.astro` | unchanged logic (hidden while empty), new card style | |
| `Faq.astro` | design-repo `details/summary` with `+` / `–` | Keep EN + UR |
| `CtaBand.astro` | `.board` (yellow signboard panel), ink text, green WhatsApp + demo button | |
| `FinalCta.astro` + `DemoForm.astro` | `.board` with `.form` on the right (from showcase) | Optional later: 3-step `form.stepper` |
| `Footer.astro` | yellow band stays (already matches) | Focus ring white halo |
| `demo.astro`, `thank-you.astro`, `404.astro` | same tokens/components, no new layout | |
| `[slug].astro` | same section set as home | One template, 8 pages update at once |

## 5. Motion (only what earns its place)

Port as small Astro `<script>` modules, not the whole `motion.js` / `sections.js`:

1. `.reveal` fade-up on scroll (replace current CSS scroll-driven reveal or keep it: whichever is smaller)
2. `.path-steps` line draw (How it works)
3. `.float` slow bob on the 2 hero badges
4. `.magnetic` on the one main CTA (mouse only)
5. `nav-bar` hide-on-scroll (if that nav is chosen)

Rules: under the current **4KB gzipped** client-JS budget (measure with gzip before adding each), `prefers-reduced-motion` turns everything off, `no-js` keeps content visible, nothing delays the CTA.

## 6. Build order

Work on a branch `redesign-signboard`, one commit per phase.

1. **Tokens.** Add design-repo tokens (`--sign`, `--signInk`, `--signD`, `--ink`, `--muted`, `--line`, `--soft`, `--wa`, `--waD`, `--red`, radii, shadows, `--fs-poster`) to `src/styles/tokens.css`. Alias the old names to them (`--nx-yellow: var(--sign)`, `--nx-text: var(--ink)`, `--nx-panel: var(--soft)`, …) so nothing breaks mid-way.
2. **Global CSS.** Port `.btn` (`.wa`, `.ink`, `.ghost`), `.tag`, `.pill`, `.card`, `.card.top`, `.price`, `.steps`, `.board`, `.form`, FAQ, `.trust`, `.brand`, `.band`, `.in`, `.poster` into `global.css`. Keep the reset, Urdu rules and focus rules.
3. **Shell.** `Header`, `action-bar` (StickyBar + FloatingWhatsApp), `Footer`, `Base.astro`. Update `WhatsAppButton` / `DemoButton` to the new classes (keep props, `data-track`, aria text).
4. **Home sections** in page order (Hero → FAQ → FinalCta), per section 4.
5. **Other pages:** `[slug]`, `pricing`, `demo`, `thank-you`, `404`.
6. **Motion** (section 5).
7. **Clean up:** remove the `--nx-*` aliases once nothing uses them; rewrite `DESIGN.md` to the signboard rules (link the design repo as the source of truth); update the OG image script colours if needed and run `npm run og`.

## 7. Verify (each phase, and at the end)

- `npm run build` passes (Windows: `npm i --no-save @rolldown/binding-win32-x64-msvc` if rolldown binding is missing)
- Preview at **375px** and **1280px**: no horizontal scroll, 44px+ tap targets
- Contrast: white on `#157a3f` 5.4:1, ink on yellow 11.8:1, never yellow text on white
- Every WhatsApp link and `data-track` name in `dist/` matches the list from the current `dist/` (diff them)
- Lighthouse mobile: performance and accessibility not lower than today
- Reduced-motion on: page fully static and usable

## 8. Out of scope (possible follow-ups)

- Rebuilding the 5 live demos (`public/demos/*`) from the design repo's recipes and themes
- Pulling the design repo in as a git submodule or npm package instead of copying CSS
