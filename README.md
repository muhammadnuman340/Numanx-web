# NumanX Websites — Quetta

Sales page for NumanX Studio's website service for local businesses (clinics, gyms, salons, academies, restaurants).

- Live: https://web.numanxstudio.com
- Stack: one static HTML file (HTML5 + CSS + a few lines of vanilla JS), Google Fonts. No build step.
- Hosting: Cloudflare Pages (no build command, output directory `/`).

## Edit the WhatsApp number

In `index.html`, near the bottom, change:

```js
const WA = "923368983061";   // international format, no + or spaces
const SHOW = "0336 8983061"; // how it's displayed
```

## Files

- `index.html`: the page
- `og.png`: 1200×630 link-preview image for WhatsApp and social media
