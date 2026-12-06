// Recapture the demo previews from the real demo pages.
//   default:  widescreen showcase previews at 2x (1600x1000) for the Samples section
//             (a 1280x800 viewport, top of the page, like the 800x500 originals).
//   --phone:  hero phone previews at the live iframe's own width (375x812 CSS px), saved
//             at 1x and 2x, so the facade matches the live demo exactly and is never cropped.
// Needs Playwright with Chromium (dev tool only, not a site dependency) and a running
// preview server: `npm run build && npx astro preview`, then `node scripts/capture-thumbs.mjs`.
//   BASE=http://localhost:4321 node scripts/capture-thumbs.mjs [id ...]
// ANGARA, ZAFRAAN and SAFA load the Tailwind Play CDN. Where that host is unreachable
// (sandboxed CI), set TAILWIND_CSS_DIR to a folder of precompiled <id>.css files
// (Tailwind v3 built from each demo's inline tailwind.config) and they are served instead.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';
import { statSync, existsSync, readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'public/demos/thumbs');
const base = process.env.BASE || 'http://localhost:4321';
const all = ['angara', 'zafraan', 'safa', 'zarghoon-estates', 'sukoon-clinic'];
const args = process.argv.slice(2);
const phone = args.includes('--phone');
const picked = args.filter((a) => !a.startsWith('--'));
const ids = picked.length ? picked : all;

const browser = await chromium.launch();
for (const id of ids) {
  const ctx = phone
    ? await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 })
    : await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.25 });
  const page = await ctx.newPage();
  const twCss = process.env.TAILWIND_CSS_DIR && path.join(process.env.TAILWIND_CSS_DIR, `${id}.css`);
  if (twCss && existsSync(twCss)) {
    const css = JSON.stringify(readFileSync(twCss, 'utf8'));
    await page.route('https://cdn.tailwindcss.com/**', (r) =>
      r.fulfill({
        contentType: 'text/javascript',
        body: `window.tailwind={};(function(){var s=document.createElement('style');s.textContent=${css};document.head.appendChild(s);})();`,
      }),
    );
  }
  await page.goto(`${base}/demos/${id}.html`, { waitUntil: 'networkidle' });
  // Skip intro screens where a demo has one, then let the hero settle.
  const skip = page.locator('#skipIntroBtn');
  if (await skip.count()) await skip.click({ timeout: 3000 }).catch(() => {});
  await page.waitForTimeout(800);
  await page.evaluate(() => {
    const p = document.getElementById('preloader');
    if (p) p.remove();
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    scrollTo(0, 0);
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2600);
  const png = await page.screenshot({ type: 'png' });
  const files = phone
    ? [[`${id}-phone@2x.webp`, 750, 1624, 70], [`${id}-phone.webp`, 375, 812, 76]]
    : [[`${id}-wide@2x.webp`, 1600, 1000, 74]];
  for (const [name, w, h, q] of files) {
    const file = path.join(out, name);
    await sharp(png).resize(w, h).webp({ quality: q, effort: 6 }).toFile(file);
    console.log(`${id}: ${file.replace(root + '/', '')} (${Math.round(statSync(file).size / 1024)} KB)`);
  }
  await ctx.close();
}
await browser.close();
