// Builds the 1200×630 Open Graph images in public/og/ (one default + one per business page).
// Run with: npm run og   (the PNGs are committed, so the normal build doesn't need this).
// Uses sharp, which Astro already depends on. System sans-serif font (Arial on Windows).

import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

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
  { file: 'ecommerce', kicker: 'E-Commerce & COD websites', title: ['Your store online,', 'COD orders on WhatsApp.'] },
  { file: 'hotels', kicker: 'Hotel & travel websites', title: ['Direct bookings,', 'zero app commission.'] },
  { file: 'contractors', kicker: 'Contractor & solar websites', title: ['Completed jobs up front.', 'Quote requests fast.'] },
  { file: 'work', kicker: 'Sample websites · NumanX Studio', title: ['See what each', 'package buys.'], cta: 'Open the samples' },
  { file: 'qr', kicker: 'Free counter tool · NumanX Studio', title: ['Printable Counter', 'QR Code Poster.'], cta: 'Create & print your QR poster' },
  { file: 'global', kicker: 'International Web Studio · USD / GBP / AED', title: ['Bespoke, fast sites', 'for global brands.'], cta: 'Free 24-hour live preview', domain: 'web.numanxstudio.com/global', dark: true },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function svg({ kicker, title, cta = 'Get your FREE demo website', domain = 'web.numanxstudio.com', dark = false }) {
  const font = "Arial, 'Helvetica Neue', 'Liberation Sans', sans-serif";
  const bg = dark ? '#0f0c0a' : '#ffffff';
  const stroke = dark ? '#2c251f' : '#ececea';
  const fg = dark ? '#faf7f1' : '#111111';
  const muted = dark ? '#b4a898' : '#5c5c5c';
  const kickerBar = dark ? '#d4a359' : '#ffc414';
  const kickerFg = dark ? '#d4a359' : '#7a5a00';
  const bandFg = dark ? '#16120e' : '#111111';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${bg}"/>
  <rect x="0" y="0" width="1200" height="630" fill="none" stroke="${stroke}" stroke-width="2"/>
  <!-- logo -->
  <rect x="80" y="72" width="64" height="64" rx="16" fill="#ffc414"/>
  <text x="112" y="119" text-anchor="middle" font-family="${font}" font-weight="900" font-size="40" fill="#111111">N</text>
  <text x="166" y="116" font-family="${font}" font-weight="800" font-size="34" fill="${fg}">NumanX <tspan fill="${muted}" font-weight="700">Studio</tspan></text>
  <!-- kicker -->
  <rect x="80" y="214" width="44" height="6" rx="3" fill="${kickerBar}"/>
  <text x="140" y="224" font-family="${font}" font-weight="700" font-size="26" letter-spacing="3" fill="${kickerFg}">${esc(kicker.toUpperCase())}</text>
  <!-- headline -->
  <text font-family="${font}" font-weight="900" font-size="84" letter-spacing="-2" fill="${fg}">
    <tspan x="76" y="330">${esc(title[0])}</tspan>
    <tspan x="76" y="425">${esc(title[1])}</tspan>
  </text>
  <!-- yellow band -->
  <rect x="0" y="510" width="1200" height="120" fill="#ffc414"/>
  <text x="80" y="583" font-family="${font}" font-weight="800" font-size="34" fill="${bandFg}">${esc(cta)}</text>
  <text x="1120" y="583" text-anchor="end" font-family="${font}" font-weight="600" font-size="28" fill="${bandFg}">${esc(domain)}</text>
</svg>`;
}

await mkdir(OUT, { recursive: true });
for (const p of pages) {
  const out = new URL(`${p.file}.png`, OUT);
  await sharp(Buffer.from(svg(p))).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(fileURLToPath(out));
  console.log('og:', `public/og/${p.file}.png`);
}
