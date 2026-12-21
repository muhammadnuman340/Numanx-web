// Screenshots of the 28 sample sites, saved as small WebP thumbnails for /work, the hero phone,
// the package cards and the business pages.
//
//   npm run demo-thumbs -- --src ../numanx-design-demos   from a local copy of the demos repo
//   npm run demo-thumbs -- --base https://demos.numanxstudio.com   from the live demos site
//
// Writes public/demos/thumbs/x/<id>-phone.webp (375x812) and <id>-wide.webp (800x500).
// The list of demos comes from src/data/demos.ts, so add a demo there first.
// Each file must stay under 40 KB; the script lowers the quality until it fits.

import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = join(ROOT, 'public/demos/thumbs/x');
const MAX_BYTES = 40 * 1024;

const args = process.argv.slice(2);
const arg = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const only = arg('--only'); // optional: one demo id, e.g. t1-dhaba

// Read the demo list from the TypeScript data file without a build step.
const dataSrc = readFileSync(join(ROOT, 'src/data/demos.ts'), 'utf8');
const folders = [...dataSrc.matchAll(/folder: '(t[123]\/[a-z-]+)'/g)].map((m) => m[1]);
if (!folders.length) throw new Error('No demos found in src/data/demos.ts');

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.json': 'application/json',
};

let base = arg('--base');
let server;
const src = arg('--src');
if (src) {
  const dir = resolve(src);
  if (!existsSync(join(dir, 't1'))) throw new Error(`${dir} does not look like the numanx-design-demos repo`);
  server = createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = normalize(join(dir, p));
    if (!file.startsWith(dir + sep) || !existsSync(file) || statSync(file).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
}
if (!base) throw new Error('Pass --src <path to numanx-design-demos> or --base <url>');
base = base.replace(/\/$/, '');

async function launch() {
  if (process.env.QA_CHROMIUM_PATH) return chromium.launch({ executablePath: process.env.QA_CHROMIUM_PATH });
  try {
    return await chromium.launch();
  } catch {
    for (const channel of ['chrome', 'msedge']) {
      try {
        return await chromium.launch({ channel });
      } catch { /* try the next one */ }
    }
    throw new Error('No Chromium found. Run: npx playwright install chromium');
  }
}

async function save(buf, file, width, height) {
  for (const quality of [72, 64, 56, 48, 40, 34]) {
    const out = await sharp(buf).resize(width, height, { fit: 'cover', position: 'top' }).webp({ quality }).toBuffer();
    if (out.length <= MAX_BYTES || quality === 34) {
      await sharp(out).toFile(file);
      return { bytes: out.length, quality };
    }
  }
}

mkdirSync(OUT, { recursive: true });
const browser = await launch();
const shots = [
  { kind: 'phone', viewport: { width: 375, height: 812 }, size: [375, 812], mobile: true },
  { kind: 'wide', viewport: { width: 1280, height: 800 }, size: [800, 500], mobile: false },
];
let failed = 0;
for (const folder of folders) {
  const id = folder.replace('/', '-');
  if (only && id !== only) continue;
  for (const s of shots) {
    const ctx = await browser.newContext({
      viewport: s.viewport, isMobile: s.mobile, hasTouch: s.mobile,
      reducedMotion: 'reduce',
    });
    const page = await ctx.newPage();
    const res = await page.goto(`${base}/${folder}/`, { waitUntil: 'load' });
    if (!res || !res.ok()) {
      console.log(`FAIL ${id} ${s.kind}: HTTP ${res?.status()}`);
      failed++;
      await ctx.close();
      continue;
    }
    await page.evaluate(() => document.fonts.ready);
    // The "Demo / All demos" pill is for people browsing the demos site, not for a thumbnail.
    await page.addStyleTag({ content: '.demo-flag{display:none!important}' });
    await page.waitForTimeout(600);
    const buf = await page.screenshot({ type: 'png' });
    const file = join(OUT, `${id}-${s.kind}.webp`);
    const r = await save(buf, file, ...s.size);
    console.log(`${id.padEnd(22)} ${s.kind.padEnd(5)} ${Math.round(r.bytes / 1024)} KB (q${r.quality})`);
    await ctx.close();
  }
}
await browser.close();
server?.close();
if (failed) {
  console.log(`\n${failed} screenshot(s) failed.`);
  process.exit(1);
}
