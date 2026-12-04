# Next images for the 5 demo pages (batch 3)

These are the spots in `public/demos/*.html` that are still drawn in code (SVG or CSS gradient) and would look better as a real photo.

Already done, so not listed here:
- Batch 1, already wired in.
- Batch 2, being wired in now:
  - ANGARA: sajji platter, karahi, naan, kulfi, majlis, chai bar, green tea/kehwa.
  - ZAFRAAN: dum pukht (wide + square), pistachio handi, Kabuli pulao, malai boti, kehwa, shahi tukra, lounge, majlis, banquet.
  - SAFA: new treatment room (wide).
- Batch 2 also covers both menu books (ANGARA and ZAFRAAN), all 4 chapters each.

## How to use this list

- **Prompt.** Each grey box is the full prompt, with the demo's Style line already added. Use the box's copy button and paste it into Gemini as-is.
- **Aspect ratio.** Pick it in Gemini. Every ratio below is one Gemini offers: 1:1, 3:4, 4:3, 16:9.
- **Convert to WebP** at the size in the "WebP" column, and save it under the file name shown, inside `public/demos/`.
- **Round slots** (thaal, bowls, plates, medallions): the page crops these to a circle. Shoot them straight from above, with the dish centered and filling about 75% of the frame, on a plain surround. Then the circle crop cuts nothing.
- **Accordion panels** (spaces, clinic tour): a closed panel shows only a thin vertical strip. On mobile the panel is a short wide band. Keep the main subject dead center, and keep the bottom third calm, because text sits there.
- **Before/after pairs:** make the AFTER image first. Then, in the same Gemini chat, ask for an edit: "same photo, identical camera angle, framing and light, change only …". If you generate the two separately, the slider halves won't line up.
- **People:** anyone shown is a **sample person (AI-generated, not a real staff member)**. Keep faces turned away, out of focus or cropped where the prompt says so.
- **Text:** Gemini likes to add text on screens, signboards and menus. If a word appears, regenerate.

---

## 1. ANGARA (Pakistani fire kitchen): 22 images

**Style:** `warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens`

### 1. `img/angara/rosh.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#hero` round thaal slot "Quetta Dum Pukht Rosh". Also used in `#dastarkhwan` bowl "Quetta Dum Pukht Rosh" and its bill icon.

```text
Overhead shot of Quetta dum pukht rosh in a round copper handi: tender bone-in mutton pieces, whole roasted potatoes and black peppercorns in a clear golden marrow broth, on a dark surface. The handi is centered and fills most of the frame. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 2. `img/angara/seekh.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#hero` thaal slot "Shahi Seekh & Garlic Naan". Also used in `#dastarkhwan` bowl "Shahi Seekh & Naan".

```text
Overhead shot of a round brass plate with four charred beef seekh kebabs, a blistered tandoori garlic naan and a small bowl of whipped mint raita, on a dark surface. The plate is centered and fills most of the frame. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 3. `img/angara/pulao.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#dastarkhwan` bowl "Kabuli Zafrani Pulao"

```text
Overhead shot of a round brass platter of Kabuli zafrani pulao: long saffron basmati topped with caramelized carrot strips, black raisins and almonds, on a dark surface. Centered. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 4. `img/angara/pink-chai-pot.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#dastarkhwan` bowl "Kashmiri Pink Chai Pot"

```text
Overhead shot of a brass tray holding a small copper chai pot and two glass cups of pink Kashmiri chai topped with crushed pistachio and dried rose petals, on a dark surface. Centered. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 5. `img/angara/space-tandoor.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#spaces` accordion panel "The Tandoor Pit"

```text
A restaurant open kitchen with a glowing clay tandoor and whole sajji lamb skewers roasting beside acacia embers. A cook (sample person, face turned away) slaps naan onto the tandoor wall. Fire glow is the main light. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 6. `img/angara/space-hall.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#spaces` panel "Brass & Saffron"

```text
A grand Pakistani restaurant dining hall with tall terracotta arches, clusters of hammered brass pendant lamps and white marble tables set for dinner. Empty, evening. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 7. `img/angara/space-courtyard.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#spaces` panel "Charcoal Courtyard"

```text
An open-air stone courtyard at night with sunken round firepits, low cushioned seating around them and brass lanterns. Dark blue sky, mountain silhouette in the distance. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 8. `img/angara/space-private.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#spaces` panel "Private Dastarkhwan"

```text
A private dining room panelled in warm cedar wood, with one long table set for 16 with brass thaals, copper lanterns overhead and a carving station at the end. Empty. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 9. `img/angara/drink-pink-chai.webp`
**Ratio 3:4** · WebP 900×1200 · Goes in: `#chai-bar` card 01 "Kashmiri Pink Chai"

```text
A tall glass of pink Kashmiri chai with a creamy top, crushed pistachio and rose petals, a copper samovar softly blurred behind. Dark moody background. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 10. `img/angara/drink-kulfi-shake.webp`
**Ratio 3:4** · WebP 900×1200 · Goes in: `#chai-bar` card 02 "Peshawar Matka Kulfi Shake"

```text
A thick saffron malai kulfi shake in an earthen clay matka cup, topped with roasted almond slivers and saffron strands. Dark background. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 11. `img/angara/drink-shikanjabeen.webp`
**Ratio 3:4** · WebP 900×1200 · Goes in: `#chai-bar` card 03 "Charcoal Mint Shikanjabeen"

```text
A tall glass of bright green mint shikanjabeen with ice, a charred lime half on the rim and fresh mint, a wisp of smoke above. Dark background. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 12. `img/angara/drink-thandai.webp`
**Ratio 3:4** · WebP 900×1200 · Goes in: `#chai-bar` card 04 "Saffron Badam Thandai"

```text
A brass tumbler of golden saffron badam thandai with ground almonds, fennel seeds and saffron strands scattered beside it. Dark background. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 13. `img/angara/fire.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: Fire & Smoke split section (no id, just above the footer), left half "FIRE"

```text
Close-up inside a blazing clay tandoor: naan blistering on the glowing terracotta wall, flames and sparks, intense red-orange heat. Subject centered. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 14. `img/angara/smoke.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: Fire & Smoke section, right half "SMOKE"

```text
A dough-sealed copper dum pukht pot on smouldering coals, thick soft grey smoke curling up into darkness, low light. Subject centered. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 15. `img/angara/mood-maghrib.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#moodGrid` card "Maghrib Chai"

```text
Dusk on a restaurant terrace: glasses of pink chai and a plate of crisp samosas on a brass tray, with a purple-pink sunset sky over Quetta's mountains. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 16. `img/angara/mood-winter-fire.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#moodGrid` card "Quetta Winter Fire"

```text
A cosy winter evening: a glowing acacia wood fire pit with a copper handi of rosh warming beside it, brass lanterns around. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 17. `img/angara/mood-family.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#moodGrid` card "Family Dastarkhwan"

```text
A large family dinner table seen from above, with big brass thaals of lamb sajji, baskets of garlic naan and many hands (sample people) reaching in. No faces. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 18. `img/angara/mood-midnight.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#moodGrid` card "Midnight Sajji"

```text
Late night in an open courtyard: an iron karahi and clay cups of matka kulfi on a low table under a dark starry sky, warm lantern glow. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 19. `img/angara/pillar-fire.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#manifestoGrid` card "Quetta Pit Fire" (nice to have)

```text
Seasoned acacia logs burned down to glowing crimson embers, a close macro in the centre of the frame. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 20. `img/angara/pillar-dum.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#manifestoGrid` card "Dough-Sealed Dum" (nice to have)

```text
The rim of a copper handi sealed with a ring of whole-wheat dough, side view, steam escaping at one edge. Centered. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 21. `img/angara/pillar-salt.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#manifestoGrid` card "Rock Salt Purity" (nice to have)

```text
Chunks of pink Himalayan rock salt, freshly cracked black pepper and roasted cumin seeds on dark slate, a macro shot. Centered. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```

### 22. `img/angara/pillar-thaal.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#manifestoGrid` card "Mehman Nawazi" (nice to have)

```text
A large engraved brass thaal on a carved walnut table, with small bowls around it and a samovar's glow behind. Centered. Warm low-key food photography, deep near-black background, crimson red and burnished brass-gold accents, glowing ember light, hammered brass and dark walnut props, rich shadows, photorealistic, 50mm lens. No text, no logos, no watermark.
```


Pillar cards render as a thin strip, about 3 wide to 1 tall. Keep each subject in the middle band of the 16:9 frame.

---

## 2. ZAFRAAN (royal silk-route kitchen): 8 images

**Style:** `royal Mughal-Persian mood, deep emerald green and antique gold palette, saffron-orange highlights, warm parchment tones, soft brass-lantern light, polished copper and white marble props, photorealistic editorial food photography`

### 1. `img/zafraan/dum-after.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#dum-reveal` slider, AFTER layer "After · Unsealed Saffron Dum". **Make this first.**

```text
Side view of an opened copper dum handi on glowing coals: the dough seal broken back, revealing steaming saffron biryani rice and braised lamb pieces, steam rising. The handi is centered in the frame. Royal Mughal-Persian mood, deep emerald green and antique gold palette, saffron-orange highlights, warm parchment tones, soft brass-lantern light, polished copper and white marble props, photorealistic editorial food photography. No text, no logos, no watermark.
```

### 2. `img/zafraan/dum-before.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#dum-reveal` slider, BEFORE layer "Before · Dough-Sealed Handi"

Send this in the **same Gemini chat**, right after image #1:

```text
Same photo, identical camera, framing and light. The handi is now fully sealed with an unbroken golden whole-wheat dough lid, no rice visible, a faint wisp of steam. Royal Mughal-Persian mood, deep emerald green and antique gold palette, saffron-orange highlights, warm parchment tones, soft brass-lantern light, polished copper and white marble props, photorealistic editorial food photography. No text, no logos, no watermark.
```

### 3. `img/zafraan/roghni.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#royal-table` plate "Sesame Roghni Naan Basket"

```text
Overhead shot of a round brass basket of four sesame roghni naans brushed with butter, on a dark emerald surface. Centered. Royal Mughal-Persian mood, deep emerald green and antique gold palette, saffron-orange highlights, warm parchment tones, soft brass-lantern light, polished copper and white marble props, photorealistic editorial food photography. No text, no logos, no watermark.
```

### 4. `img/zafraan/raita.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#royal-table` plate "Pomegranate & Mint Raita"

```text
Overhead shot of a white marble bowl of thick mint raita topped with ruby pomegranate seeds and a mint sprig, on a dark emerald surface. Centered. Royal Mughal-Persian mood, deep emerald green and antique gold palette, saffron-orange highlights, warm parchment tones, soft brass-lantern light, polished copper and white marble props, photorealistic editorial food photography. No text, no logos, no watermark.
```

### 5. `img/zafraan/pink-chai.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#royal-table` plate "Quetta Pink Kashmiri Chai Pot". Also used in `#spaces` sweets card 01 "Quetta Pink Kashmiri Chai".

```text
Overhead shot of a copper tray with a small pink Kashmiri chai pot and two cups topped with crushed pistachio and rose petals, on a dark emerald surface. Centered. Royal Mughal-Persian mood, deep emerald green and antique gold palette, saffron-orange highlights, warm parchment tones, soft brass-lantern light, polished copper and white marble props, photorealistic editorial food photography. No text, no logos, no watermark.
```

### 6. `img/zafraan/kulfi.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#royal-table` plate "Zafrani Badam Kulfi Trio". Also used in `#spaces` sweets card 02 "Zafrani Badam Kulfi".

```text
Overhead shot of three small clay matka pots of saffron badam kulfi with saffron strands and chopped almonds, on a dark emerald surface. Centered. Royal Mughal-Persian mood, deep emerald green and antique gold palette, saffron-orange highlights, warm parchment tones, soft brass-lantern light, polished copper and white marble props, photorealistic editorial food photography. No text, no logos, no watermark.
```

### 7. `img/zafraan/courtyard.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#spaces` accordion panel "The Courtyard"

```text
An open-sky white marble courtyard at dusk, framed by olive trees, brass lanterns on the floor and low emerald cushioned seating. Calm, empty. Royal Mughal-Persian mood, deep emerald green and antique gold palette, saffron-orange highlights, warm parchment tones, soft brass-lantern light, polished copper and white marble props, photorealistic editorial food photography. No text, no logos, no watermark.
```

### 8. `img/zafraan/handi-bar.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#spaces` panel "Live Handi Bar"

```text
A dark granite counter lined with dough-sealed copper handis. A chef (sample person, face out of frame) cracks one open with a knife and steam bursts out. Warm spotlights. Royal Mughal-Persian mood, deep emerald green and antique gold palette, saffron-orange highlights, warm parchment tones, soft brass-lantern light, polished copper and white marble props, photorealistic editorial food photography. No text, no logos, no watermark.
```


Notes:
- **Shortcut for #1:** the hero photo `dum-wide.webp` already shows an opened handi. You could upload it to Gemini and ask for the sealed version as #2. But then the hero and the slider below it would show the same photo, so a fresh pair looks better.
- **Sweets card 03** ("Cardamom Shahi Tukra") currently shows the naan drawing in code. Batch 2's `shahi-tukra.webp` belongs there, so no new image is needed.

---

## 3. SAFA (dental and aesthetics studio): 11 images

**Style:** `bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus`

### 1. `img/safa/smile-after.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#results` slider (`#baCompareFrame`), AFTER layer "E.max Harmony · Shade BL3". **Make this first.**

```text
Extreme close-up of a smiling mouth, lips and teeth only (sample person, no eyes or full face): even, natural bright-white teeth, neatly aligned. Soft studio light, pale background. Mouth centered. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

### 2. `img/safa/smile-before.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#results` slider, BEFORE layer "Pre-Treatment · Shade B3"

Send this in the **same Gemini chat**, right after image #1:

```text
Same photo, identical mouth, angle, framing and light. The teeth are now slightly yellowish (shade B3), with mild crowding of the lower front teeth. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

### 3. `img/safa/veneers.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#treatments` round medallion "Porcelain E.max Veneers"

```text
Overhead macro of a set of thin translucent porcelain veneers arranged in an arc on a pearl-white tray, with a dental tweezer. Centered, plain surround. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

### 4. `img/safa/aligners.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#treatments` medallion "3D Clear Aligners"

```text
A pair of crystal-clear dental aligner trays beside a small teal case, on a pearl-white surface. Centered, plain surround. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

### 5. `img/safa/implant.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#treatments` medallion "Swiss Titanium Implants"

```text
A clean dental model showing a titanium implant screw with a white zirconia crown on top, studio macro on a pearl-white surface. Centered, plain surround. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

### 6. `img/safa/whitening.webp`
**Ratio 1:1** · WebP 900×900 · Goes in: `#treatments` medallion "Cold-Light Laser Whitening"

```text
A soft blue LED whitening light glowing near a smile (sample person, lips and teeth only), clean pearl-white surroundings. Centered. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

### 7. `img/safa/tour-sterilization.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#clinic-tour` accordion panel "Class-B Autoclave Sterilization"

```text
A glass-walled sterilization room in a dental clinic with steel autoclaves and neat rows of sealed instrument pouches, bright and spotless. Centered. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

### 8. `img/safa/tour-scan.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#clinic-tour` panel "3D Intraoral Digital Scanning"

```text
A small intraoral scanner wand resting by a dental chair, with a monitor showing a glowing abstract 3D tooth model. Abstract display, no readable text. Centered. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

### 9. `img/safa/tour-lounge.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#clinic-tour` panel "Calm Recovery Lounge"

```text
A calm patient recovery lounge with soft alabaster walls, cream armchairs, a side table with a glass cup of chamomile tea and indoor plants. Empty. Centered. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

### 10. `img/safa/tour-board.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#clinic-tour` panel "Specialist Clinical Board"

```text
Three dental specialists (sample people, seen from behind or out of focus) reviewing a large screen of an abstract dental X-ray in a modern meeting room. Abstract display, no readable text. Centered. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

### 11. `img/safa/tour-laser.webp`
**Ratio 4:3** · WebP 1200×900 · Goes in: `#clinic-tour` panel "Painless Laser Suite"

```text
A modern dental laser unit with a slim handpiece next to a teal dental chair, soft clinical lighting. Centered. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```


Notes:
- **Not photo spots, so not listed:**
  - The hero (`#journey`) is a canvas animation and should stay that way.
  - The protocol book (`#protocol-guide`) has no image slot.
- **Keep #1 and #2 distinct from `smile-wide.webp`.** That photo sits right above the slider, so make #1 and #2 a tighter macro.

**Optional, needs a new spot in the page first (not counted):** the 4 dentists appear only in the booking dropdown and the pass text, and the page has no slot for a photo. If a team strip gets added later:

#### `img/safa/dr-hina.webp`
**Ratio 1:1** · WebP 600×600

```text
**SAMPLE PERSON, AI-generated, not a real dentist.** Professional headshot of a Pakistani woman dentist in her 30s, white coat, soft smile, plain pale-teal background. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

#### `img/safa/dr-salman.webp`
**Ratio 1:1** · WebP 600×600

```text
**SAMPLE PERSON, AI-generated, not a real dentist.** Professional headshot of a Pakistani man dentist in his 40s, white coat, trimmed beard, plain pale-teal background. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

#### `img/safa/dr-zainab.webp`
**Ratio 1:1** · WebP 600×600

```text
**SAMPLE PERSON, AI-generated, not a real dentist.** Professional headshot of a young Pakistani woman orthodontist, white coat, light headscarf, plain pale-teal background. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```

#### `img/safa/dr-kamran.webp`
**Ratio 1:1** · WebP 600×600

```text
**SAMPLE PERSON, AI-generated, not a real dentist.** Professional headshot of a Pakistani man dentist in his 30s, teal scrubs, plain pale-teal background. Bright calm luxury dental clinic, pearl-white and porcelain surfaces, deep teal accents, soft champagne-gold details, diffused daylight, clean and minimal, photorealistic, sharp focus. No text, no logos, no watermark.
```


---

## 4. Sukoon Family Clinic: 0 images (done)

**Style (for any future image):** `bright clean family clinic, white walls with soft teal accents, natural daylight, friendly and calm, photorealistic`

There is nothing to make:
- The doctor photo (`doctor.webp`, a sample person) and the consultation room are already wired in.
- The services use small icons, which is the right look for this page.
- The location is a live map.

---

## 5. Zarghoon Estates (Quetta property portal): 5 images

**Style:** `realistic Quetta, Pakistan, clear dry high-altitude daylight, brown rocky mountains in the distance, beige brick and concrete buildings, small deep-emerald and brass-gold details, photorealistic real-estate photography, eye level`

The listing cards are short and wide (148px tall). Keep each subject in the middle band, and leave the top-left and top-right corners plain, because badges sit there.

### 1. `img/zarghoon/plot-dha.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#listings` card "1 Kanal Residential Plot — Early Bird Sector" (DHA Quetta)

```text
An empty, levelled 1-kanal residential plot facing a green park, with a wide new carpeted road in front and boundary pillars at the corners. Mountains behind. No signboards, no text, no logos, no watermark. Realistic Quetta, Pakistan, clear dry high-altitude daylight, brown rocky mountains in the distance, beige brick and concrete buildings, small deep-emerald and brass-gold details, photorealistic real-estate photography, eye level. No text, no logos, no watermark.
```

### 2. `img/zarghoon/plot-satellite.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#listings` card "8 Marla Corner Residential Plot" (Satellite Town)

```text
An empty corner residential plot on a quiet street, with neighbouring brick houses on two sides and a small mosque minaret in the distance, in warm sun. No signboards, no text, no logos, no watermark. Realistic Quetta, Pakistan, clear dry high-altitude daylight, brown rocky mountains in the distance, beige brick and concrete buildings, small deep-emerald and brass-gold details, photorealistic real-estate photography, eye level. No text, no logos, no watermark.
```

### 3. `img/zarghoon/showroom.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#listings` card "Main Boulevard Commercial Showroom" (Samungli Road)

```text
The glass front of a ground-floor commercial showroom on a busy main road, empty inside, with parking in front. Blank storefront with no signage. Realistic Quetta, Pakistan, clear dry high-altitude daylight, brown rocky mountains in the distance, beige brick and concrete buildings, small deep-emerald and brass-gold details, photorealistic real-estate photography, eye level. No text, no logos, no watermark.
```

### 4. `img/zarghoon/portion.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#listings` card "12 Marla Family Portion — Ground Floor" (Shahbaz Town)

```text
A clean family drawing room and lounge in a ground-floor house portion: cream walls, a simple sofa set, a window onto a shaded car porch. Empty, in daylight. Realistic Quetta, Pakistan, clear dry high-altitude daylight, brown rocky mountains in the distance, beige brick and concrete buildings, small deep-emerald and brass-gold details, photorealistic real-estate photography, eye level. No text, no logos, no watermark.
```

### 5. `img/zarghoon/commercial-plot.webp`
**Ratio 16:9** · WebP 1600×900 · Goes in: `#listings` card "4 Marla Commercial Plot — Main Avenue" (DHA Quetta)

```text
An empty corner commercial plot on a wide main boulevard, with new shop buildings along the road and street lights. Mountains behind. No signboards, no text, no logos, no watermark. Realistic Quetta, Pakistan, clear dry high-altitude daylight, brown rocky mountains in the distance, beige brick and concrete buildings, small deep-emerald and brass-gold details, photorealistic real-estate photography, eye level. No text, no logos, no watermark.
```


---

## Total

| Demo | Images |
| ANGARA | 22 (the 4 manifesto pillars are nice to have) |
| ZAFRAAN | 8 |
| SAFA | 11 |
| Sukoon | 0 |
| Zarghoon | 5 |
| **Total** | **46** (plus 4 optional SAFA sample headshots if a team spot is added) |

If you're short on time, make these first:
1. The ANGARA thaal and bowls (#1–4).
2. Both before/after pairs: ZAFRAAN #1–2 and SAFA #1–2.
3. The Zarghoon listings.
