// Builds the 1200×630 Open Graph images in public/og/ (one default + one per business page).
// Run with: npm run og   (the PNGs are committed, so the normal build doesn't need this).
// Obsidian design to match the site: Fraunces headline, brass hairlines, yellow N mark + CTA pill.
// The fonts are embedded in the SVG. If Playwright (Chromium) is installed it renders them exactly;
// otherwise sharp renders the same SVG with Georgia / system sans as the fallback fonts.

import sharp from 'sharp';
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const OUT = new URL('../public/og/', import.meta.url);

const pages = [
  { file: 'default', kicker: 'Website design in Quetta', title: ['Your Quetta business,', 'online.'] },
  { file: 'restaurants', kicker: 'Restaurant websites in Quetta', title: ['Your menu online,', 'orders on WhatsApp.'] },
  { file: 'clinics', kicker: 'Clinic & lab websites in Quetta', title: ['Patients find you', 'and book online.'] },
  { file: 'schools', kicker: 'School websites in Quetta', title: ['Admissions start', 'on your website.'] },
  { file: 'shops', kicker: 'Shop websites in Quetta', title: ['Your products online,', 'orders on WhatsApp.'] },
  { file: 'real-estate', kicker: 'Real estate websites in Quetta', title: ['Every listing in', 'one place.'] },
  { file: 'salons', kicker: 'Salon websites in Quetta', title: ['Show your work.', 'Take bookings.'] },
  { file: 'pharmacies', kicker: 'Pharmacy websites in Quetta', title: ['Easy to find.', 'Easy to order.'] },
  { file: 'academies', kicker: 'Academy websites in Quetta', title: ['Students find you', 'and register online.'] },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const font = async (pkg, file) =>
  (await readFile(fileURLToPath(new URL(`../node_modules/@fontsource/${pkg}/files/${file}`, import.meta.url)))).toString('base64');

const faces = `
  @font-face { font-family: 'Fraunces'; font-weight: 500; src: url(data:font/woff2;base64,${await font('fraunces', 'fraunces-latin-500-normal.woff2')}) format('woff2'); }
  @font-face { font-family: 'Fraunces'; font-weight: 600; src: url(data:font/woff2;base64,${await font('fraunces', 'fraunces-latin-600-normal.woff2')}) format('woff2'); }
  @font-face { font-family: 'Inter'; font-weight: 400; src: url(data:font/woff2;base64,${await font('inter', 'inter-latin-400-normal.woff2')}) format('woff2'); }
  @font-face { font-family: 'Inter'; font-weight: 600; src: url(data:font/woff2;base64,${await font('inter', 'inter-latin-600-normal.woff2')}) format('woff2'); }`;

function svg({ kicker, title }) {
  const serif = "Fraunces, Georgia, 'Times New Roman', serif";
  const sans = "Inter, Arial, 'Helvetica Neue', 'Liberation Sans', sans-serif";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <style>${faces}</style>
    <radialGradient id="glow" cx="78%" cy="42%" r="55%">
      <stop offset="0" stop-color="#d4a359" stop-opacity="0.2"/>
      <stop offset="1" stop-color="#d4a359" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0f0c0a"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <!-- two brass hairline rings, the hero motif -->
  <circle cx="985" cy="270" r="250" fill="none" stroke="#d4a359" stroke-opacity="0.24" stroke-width="1.5"/>
  <circle cx="985" cy="270" r="188" fill="none" stroke="#d4a359" stroke-opacity="0.13" stroke-width="1.5"/>
  <!-- logo -->
  <rect x="80" y="72" width="60" height="60" rx="13" fill="#ffc414"/>
  <text x="110" y="115" text-anchor="middle" font-family="${serif}" font-weight="600" font-size="38" fill="#16120e">N</text>
  <text x="160" y="114" font-family="${serif}" font-weight="600" font-size="34" fill="#f4eee4">NumanX <tspan fill="#b4a898" font-weight="500">Studio</tspan></text>
  <!-- kicker -->
  <rect x="80" y="215" width="44" height="1.5" fill="#d4a359"/>
  <text x="140" y="223" font-family="${sans}" font-weight="600" font-size="21" letter-spacing="4.5" fill="#d4a359">${esc(kicker.toUpperCase())}</text>
  <!-- headline -->
  <text font-family="${serif}" font-weight="500" font-size="82" letter-spacing="-2" fill="#f4eee4">
    <tspan x="76" y="330">${esc(title[0])}</tspan>
    <tspan x="76" y="422">${esc(title[1])}</tspan>
  </text>
  <!-- footer row -->
  <rect x="80" y="500" width="1040" height="1" fill="#f4eee4" fill-opacity="0.14"/>
  <rect x="80" y="530" width="388" height="58" rx="29" fill="#ffc414"/>
  <text x="274" y="567" text-anchor="middle" font-family="${sans}" font-weight="600" font-size="24" fill="#16120e">Get your FREE demo website</text>
  <text x="1120" y="567" text-anchor="end" font-family="${sans}" font-weight="400" font-size="24" fill="#b4a898">web.numanxstudio.com</text>
</svg>`;
}

let chromium = null;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.log('Playwright not found: rendering with sharp (fallback fonts).');
}

await mkdir(OUT, { recursive: true });
const browser = chromium ? await chromium.launch() : null;
const page = browser ? await browser.newPage({ viewport: { width: 1200, height: 630 } }) : null;
for (const p of pages) {
  const file = fileURLToPath(new URL(`${p.file}.png`, OUT));
  let png;
  if (page) {
    await page.setContent(`<html><body style="margin:0">${svg(p)}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    png = await page.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } });
  } else {
    png = await sharp(Buffer.from(svg(p))).png().toBuffer();
  }
  await sharp(png).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(file);
  console.log('og:', `public/og/${p.file}.png`);
}
await browser?.close();
