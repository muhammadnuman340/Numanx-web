// Site QA: builds the site, serves dist/, opens every page on two phones and a laptop,
// and fails if anything below breaks. Run with: npm run qa
//
//   node scripts/qa.mjs              build, then check every page
//   node scripts/qa.mjs --no-build   check the dist/ that is already there
//
// Checks on every page and screen size:
//   - nothing sticks out past the right or left edge (horizontal overflow)
//   - no JavaScript error, no broken image, no failed request to the site itself
//   - no request to any domain except the site and static.cloudflareinsights.com
//   - buttons, inputs, selects and button-style links are at least 44px tall
//     (for a radio or checkbox, its label is measured)
//   - readable text is at least 13px, Urdu text at least 15px
//     (text inside aria-hidden="true" decoration, like the drawn phone screens, is skipped)
//   - at 1280x800, the hero's main button is fully on the first screen
//   - every wa.me link's message names the page it was sent from
// It also prints each page's height on a phone and its total transfer size,
// and saves full-page screenshots into qa/ (git-ignored).
//
// Playwright is a dev dependency only. It is never shipped to visitors.
// Browser: Playwright's own Chromium (npx playwright install chromium). If that is missing,
// the script tries an installed Google Chrome, then Microsoft Edge. To use another Chromium,
// set QA_CHROMIUM_PATH to its executable.

import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const DIST = join(ROOT, 'dist');
const OUT = join(ROOT, 'qa');
const ALLOWED_EXTERNAL = new Set(['static.cloudflareinsights.com']);

const VIEWPORTS = [
  { name: 'phone-360', width: 360, height: 640, mobile: true },
  { name: 'phone-390', width: 390, height: 844, mobile: true },
  { name: 'desktop-1280', width: 1280, height: 800, mobile: false },
];
const REPORT_VIEWPORT = 'phone-390'; // page height and transfer size are reported for this one

const MIN_TAP = 44;
const MIN_TEXT = 13;
const MIN_URDU = 15;

// The hero's main button on each page that has one.
const HERO_BUTTONS = ['[data-track="demo-hero"]', '[data-track="global-hero-packages"]'];

// What each page's WhatsApp messages must mention, so every lead says where it started.
// Matching ignores case. Add a line here when you add a page.
const PAGE_NAMES = {
  '/': ['your website', 'Home page'],
  '/404': ['your website'],
  '/demo': ['demo form'],
  '/thank-you': ['demo form'],
  '/pricing': ['Pricing page'],
  '/global': ['Global Studio page'],
  '/qr': ['QR Poster'],
  '/restaurants': ['Restaurants page'],
  '/clinics': ['Clinics page', 'Clinics & labs page'],
  '/schools': ['Schools page'],
  '/shops': ['Shops page'],
  '/real-estate': ['Real Estate page'],
  '/salons': ['Salons page'],
  '/pharmacies': ['Pharmacies page'],
  '/academies': ['Academies page'],
  '/ecommerce': ['E-Commerce & COD page'],
  '/hotels': ['Hotels & Travel page'],
  '/contractors': ['Contractors & Solar page'],
};
// Known messages that do not name the page yet. Each one is listed in the output every run,
// so it is not forgotten. Remove a line once its message names the page.
const KNOWN_UNNAMED = [
  { route: '/', includes: 'I want to refer a business to you', note: 'referral link (about referrals)' },
];

// ---------------------------------------------------------------- build

if (!process.argv.includes('--no-build')) {
  console.log('Building the site...');
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const r = spawnSync(npm, ['run', 'build'], { cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32' });
  if (r.status !== 0) {
    console.error('Build failed.');
    process.exit(1);
  }
}
if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/index.html is missing. Run the build first.');
  process.exit(1);
}

// ---------------------------------------------------------------- static server

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.xml': 'application/xml',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8', '.vcf': 'text/vcard', '.webmanifest': 'application/manifest+json',
};
const COMPRESS = new Set(['.html', '.css', '.js', '.mjs', '.json', '.xml', '.svg', '.txt', '.webmanifest']);

// Apply public/_headers (Cloudflare Pages format), so the CSP is tested too.
function loadHeaderRules() {
  const file = join(DIST, '_headers');
  if (!existsSync(file)) return [];
  const rules = [];
  let current = null;
  for (const raw of readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    if (!/^\s/.test(raw)) {
      current = { pattern: raw.trim(), headers: [] };
      rules.push(current);
    } else if (current) {
      const i = raw.indexOf(':');
      if (i > 0) current.headers.push([raw.slice(0, i).trim(), raw.slice(i + 1).trim()]);
    }
  }
  return rules;
}
const headerRules = loadHeaderRules();
const matches = (pattern, path) => {
  const re = new RegExp('^' + pattern.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$');
  return re.test(path);
};

function resolveFile(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const safe = normalize(join(DIST, p));
  if (!safe.startsWith(DIST + sep) && safe !== DIST) return null;
  const tries = [safe, safe + '.html'];
  for (const t of tries) if (existsSync(t) && statSync(t).isFile()) return t;
  return null;
}

const server = createServer((req, res) => {
  const urlPath = req.url || '/';
  let file = resolveFile(urlPath);
  let status = 200;
  if (!file) {
    file = join(DIST, '404.html');
    status = 404;
  }
  const ext = extname(file);
  let body = readFileSync(file);
  const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' };
  for (const rule of headerRules) if (matches(rule.pattern, urlPath.split('?')[0])) for (const [k, v] of rule.headers) headers[k] = v;
  if (COMPRESS.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    body = gzipSync(body, { level: 9 });
    headers['Content-Encoding'] = 'gzip';
  }
  headers['Content-Length'] = body.length;
  res.writeHead(status, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;

// ---------------------------------------------------------------- routes

const routes = readdirSync(DIST)
  .filter((f) => f.endsWith('.html'))
  .map((f) => (f === 'index.html' ? '/' : '/' + f.replace(/\.html$/, '')))
  .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

// ---------------------------------------------------------------- browser

async function launchBrowser() {
  if (process.env.QA_CHROMIUM_PATH) return chromium.launch({ executablePath: process.env.QA_CHROMIUM_PATH });
  try {
    return await chromium.launch();
  } catch (first) {
    for (const channel of ['chrome', 'msedge']) {
      try {
        const b = await chromium.launch({ channel });
        console.log(`Using installed ${channel} (Playwright's Chromium is not installed).`);
        return b;
      } catch { /* try the next one */ }
    }
    console.error('No browser found. Run: npx playwright install chromium');
    console.error(String(first.message || first).split('\n')[0]);
    server.close();
    process.exit(1);
  }
}

// Everything below runs inside the page.
function inspectPage({ minTap, minText, minUrdu, heroSelectors, checkHero }) {
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const out = { overflow: [], taps: [], text: [], images: [], hero: null, wa: [], height: 0 };
  const label = (el) => {
    const id = el.id ? `#${el.id}` : '';
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : '';
    const text = (el.innerText || el.getAttribute('aria-label') || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `${el.tagName.toLowerCase()}${id}${cls}${text ? ` "${text}"` : ''}`;
  };
  const shown = (el) => {
    if (!el.checkVisibility || !el.checkVisibility({ checkVisibilityCSS: true })) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1; // skips sr-only text
  };
  const inDecoration = (el) => !!el.closest('[aria-hidden="true"]');

  // Horizontal overflow: any element past the edges that no scroll or clip box contains.
  const clips = (el) => {
    for (let a = el.parentElement; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.overflowX !== 'visible') return true;
    }
    return false;
  };
  if (document.documentElement.scrollWidth > vw + 1) out.overflow.push(`page is ${document.documentElement.scrollWidth}px wide on a ${vw}px screen`);
  for (const el of document.body.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right <= vw + 1 && r.left >= -1) continue;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.display === 'none') continue;
    if (r.width <= 1 && r.height <= 1) continue; // sr-only
    if (clips(el)) continue;
    // Report the outermost element only.
    const parent = el.parentElement;
    if (parent && parent !== document.body) {
      const pr = parent.getBoundingClientRect();
      if ((pr.right > vw + 1 || pr.left < -1) && !clips(parent)) continue;
    }
    out.overflow.push(`${label(el)} spans ${Math.round(r.left)}..${Math.round(r.right)}px`);
  }

  // Tap targets.
  const seen = new Set();
  for (const el of document.querySelectorAll('button, input:not([type="hidden"]), select, textarea, summary, a.btn, a[class*="btn--"], [role="button"]')) {
    let target = el;
    if (el.matches('input[type="radio"], input[type="checkbox"]')) {
      target = el.closest('label') || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) || el;
    }
    if (seen.has(target)) continue;
    seen.add(target);
    if (!shown(target) || inDecoration(target)) continue;
    const h = target.getBoundingClientRect().height;
    if (h < minTap - 0.5) out.taps.push(`${label(target)} is ${Math.round(h * 10) / 10}px tall`);
  }

  // Text size.
  const urdu = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textSeen = new Set();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = n.textContent.trim();
    if (!t) continue;
    const el = n.parentElement;
    if (!el || textSeen.has(el) || el.closest('script, style, noscript, template')) continue;
    textSeen.add(el);
    if (inDecoration(el) || !shown(el)) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    const isUrdu = urdu.test(t) || !!el.closest('[lang="ur"]');
    const min = isUrdu ? minUrdu : minText;
    if (fs < min - 0.05) out.text.push(`${isUrdu ? 'Urdu ' : ''}"${t.replace(/\s+/g, ' ').slice(0, 40)}" is ${Math.round(fs * 10) / 10}px (${label(el).split(' ')[0]})`);
  }

  // Images.
  for (const img of document.images) {
    if (img.loading === 'lazy' && !img.complete) continue;
    const src = img.currentSrc || img.getAttribute('src') || '';
    if (!src) {
      if (shown(img)) out.images.push(`${label(img)} has no source`);
      continue;
    }
    if (img.complete && img.naturalWidth === 0) out.images.push(`${src} did not load`);
  }

  // Hero button on the first screen.
  if (checkHero) {
    const btn = heroSelectors.map((s) => document.querySelector(s)).find(Boolean);
    if (btn) {
      const r = btn.getBoundingClientRect();
      out.hero = { bottom: Math.round(r.bottom + window.scrollY), screen: vh, ok: r.bottom + window.scrollY <= vh };
    }
  }

  // WhatsApp messages.
  for (const a of document.querySelectorAll('a[href*="wa.me/"]')) {
    try {
      out.wa.push(new URL(a.href).searchParams.get('text') || '');
    } catch {
      out.wa.push('');
    }
  }

  out.height = Math.round(document.documentElement.scrollHeight);
  return out;
}

// ---------------------------------------------------------------- run

mkdirSync(OUT, { recursive: true });
const browser = await launchBrowser();
const failures = [];
const notes = [];
const report = [];
const fail = (route, vp, kind, items) => {
  for (const item of items) failures.push(`${route} @ ${vp}: ${kind}: ${item}`);
};

for (const route of routes) {
  const row = { route, height: null, bytes: null, initialBytes: null };
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: vp.mobile,
      hasTouch: vp.mobile,
      deviceScaleFactor: vp.mobile ? 2 : 1,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const jsErrors = [];
    const external = new Set();
    const badResponses = [];
    let bytes = 0;

    await page.route('**/*', (r) => {
      const url = new URL(r.request().url());
      if (url.protocol === 'data:' || url.protocol === 'blob:' || url.origin === ORIGIN) return r.continue();
      if (ALLOWED_EXTERNAL.has(url.hostname)) {
        // Allowed, but not fetched: the check stays offline and repeatable.
        return r.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
      }
      external.add(url.hostname);
      return r.abort();
    });
    page.on('pageerror', (e) => jsErrors.push(String(e.message || e).split('\n')[0]));
    page.on('console', (m) => {
      if (m.type() !== 'error') return;
      const t = m.text();
      if (/^Failed to load resource/.test(t)) return; // reported through responses below
      jsErrors.push(t.split('\n')[0]);
    });
    page.on('response', (r) => {
      if (r.url().startsWith(ORIGIN) && r.status() >= 400 && !(route === '/404' && r.url() === ORIGIN + route)) {
        badResponses.push(`${r.status()} ${r.url().slice(ORIGIN.length)}`);
      }
    });
    page.on('requestfinished', async (req) => {
      if (!req.url().startsWith(ORIGIN)) return;
      try {
        const s = await req.sizes();
        bytes += s.responseBodySize + s.responseHeadersSize;
      } catch { /* request gone */ }
    });

    await page.goto(ORIGIN + route, { waitUntil: 'load' });
    await page.waitForLoadState('networkidle').catch(() => {});
    const initialBytes = bytes;

    // Hero position is read on the untouched first screen.
    const firstScreen = await page.evaluate(inspectPage, {
      minTap: MIN_TAP, minText: MIN_TEXT, minUrdu: MIN_URDU, heroSelectors: HERO_BUTTONS, checkHero: !vp.mobile,
    });

    // Scroll through so lazy images load and every section is laid out, then look again.
    await page.evaluate(async () => {
      const step = Math.max(200, window.innerHeight * 0.8);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(150);
    const res = await page.evaluate(inspectPage, {
      minTap: MIN_TAP, minText: MIN_TEXT, minUrdu: MIN_URDU, heroSelectors: HERO_BUTTONS, checkHero: false,
    });

    fail(route, vp.name, 'overflow', [...new Set([...firstScreen.overflow, ...res.overflow])]);
    fail(route, vp.name, 'JavaScript error', [...new Set(jsErrors)]);
    fail(route, vp.name, 'broken image', [...new Set(res.images)]);
    fail(route, vp.name, 'failed request', [...new Set(badResponses)]);
    fail(route, vp.name, 'request to another domain', [...external]);
    fail(route, vp.name, 'tap target under 44px', [...new Set(res.taps)]);
    fail(route, vp.name, 'text too small', [...new Set(res.text)]);
    if (!vp.mobile && firstScreen.hero && !firstScreen.hero.ok) {
      fail(route, vp.name, 'hero button below the first screen', [`ends at ${firstScreen.hero.bottom}px, screen is ${firstScreen.hero.screen}px`]);
    }
    if (!vp.mobile && firstScreen.hero) row.hero = firstScreen.hero.bottom;

    // WhatsApp messages must name the page.
    const names = PAGE_NAMES[route];
    if (!names) {
      fail(route, vp.name, 'WhatsApp check', ['no page name listed for this route in PAGE_NAMES (scripts/qa.mjs)']);
    } else {
      for (const text of new Set(res.wa)) {
        const named = names.some((n) => text.toLowerCase().includes(n.toLowerCase()));
        if (named) continue;
        const known = KNOWN_UNNAMED.find((k) => k.route === route && text.includes(k.includes));
        if (known) {
          if (vp.name === REPORT_VIEWPORT) notes.push(`${route}: known unnamed WhatsApp message, ${known.note}: "${text}"`);
          continue;
        }
        fail(route, vp.name, 'WhatsApp message missing the page name', [`"${text}"`]);
      }
    }

    if (vp.name === REPORT_VIEWPORT) {
      row.height = res.height;
      row.bytes = bytes;
      row.initialBytes = initialBytes;
    }
    const shot = `${route === '/' ? 'home' : route.slice(1)}-${vp.width}x${vp.height}.png`;
    await page.screenshot({ path: join(OUT, shot), fullPage: true });
    await context.close();
  }
  report.push(row);
}

await browser.close();
server.close();

// ---------------------------------------------------------------- report

const kb = (n) => (n == null ? '-' : `${(n / 1024).toFixed(0)} KB`);
console.log('\nPage                 Phone height (390px)   Transfer, first load   Transfer, after scroll   Hero button end (1280x800)');
for (const r of report) {
  console.log(
    `${r.route.padEnd(20)} ${String(r.height ?? '-').padStart(8)}px ${kb(r.initialBytes).padStart(22)} ${kb(r.bytes).padStart(24)} ${r.hero != null ? `${r.hero}px`.padStart(20) : '-'.padStart(20)}`,
  );
}
console.log('(Transfer sizes are gzip-compressed, as served by the local QA server.)');
console.log(`Screenshots saved in ${OUT}`);
if (notes.length) {
  console.log('\nNotes:');
  for (const n of new Set(notes)) console.log(`  - ${n}`);
}
if (failures.length) {
  console.log(`\nQA FAILED: ${failures.length} problem(s)`);
  for (const f of failures) console.log(`  - ${f}`);
  process.exit(1);
}
console.log(`\nQA passed: ${routes.length} pages x ${VIEWPORTS.length} screen sizes.`);
