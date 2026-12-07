// Smaller copies of the live-demo photos, so phones download the size they show, not the desktop file.
//
// For every photo a demo page references (public/demos/img/<demo>/<name>.webp), this writes
// <name>-240.webp, -480, -800, -960 and -1200 next to it (only the widths smaller than the original),
// then writes the list of widths into the page's <script id="img-widths">. The page's
// srcsetFor('img/…/name.webp') turns that list into a srcset; each <img> carries its own `sizes`.
// srcset lists written straight into the HTML (static <img> and <source>) are refreshed too.
// Originals are never changed. 960 is there for the most common Android screens (412px at 2.625x).
//
// Run after adding or replacing a demo photo:  node scripts/demo-images.mjs
import sharp from 'sharp';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const demos = path.join(root, 'public/demos');
const LADDER = [240, 480, 800, 960, 1200];
const QUALITY = 78;
// Hero photos in a <picture>: every screen already needs (nearly) the full file, so no copies.
// Sukoon's doctor photo is set by script (no srcset) and is small already.
const SKIP = new Set([
  'img/angara/sajji-tall.webp', 'img/angara/sajji-wide.webp',
  'img/zafraan/dum-tall.webp', 'img/zafraan/dum-wide.webp',
  'img/safa/room-tall.webp', 'img/safa/room-wide.webp', 'img/safa/smile-tall.webp',
  'img/sukoon/doctor.webp',
]);
const BLOCK = /<script id="img-widths">[\s\S]*?<\/script>/;

for (const page of ['angara', 'zafraan', 'safa', 'zarghoon-estates', 'sukoon-clinic']) {
  const file = path.join(demos, `${page}.html`);
  const html = readFileSync(file, 'utf8');
  const refs = [...new Set(html.match(/img\/[a-z-]+\/[a-z0-9-]+\.webp/g) || [])].filter(
    (r) => !/-\d+\.webp$/.test(r) && !SKIP.has(r),
  );
  const widths = {};
  let made = 0;
  for (const ref of refs.sort()) {
    const src = path.join(demos, ref);
    if (!existsSync(src)) throw new Error(`${page}: ${ref} is referenced but missing`);
    const { width } = await sharp(src).metadata();
    const steps = LADDER.filter((w) => w < width * 0.9);
    if (!steps.length) continue;
    for (const w of steps) {
      const out = src.replace(/\.webp$/, `-${w}.webp`);
      if (existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs) continue;
      await sharp(src).resize(w).webp({ quality: QUALITY, effort: 6 }).toFile(out);
      made++;
    }
    widths[ref] = [...steps, width];
  }
  if (!BLOCK.test(html)) throw new Error(`${page}: <script id="img-widths"> not found`);
  // Refresh srcset lists written straight into the markup (static <img>, <source>, fixed template strings)
  let out = html;
  for (const [ref, ws] of Object.entries(widths)) {
    const base = ref.replace(/\.webp$/, '');
    const list = ws.map((w, i) => `${i === ws.length - 1 ? ref : `${base}-${w}.webp`} ${w}w`).join(', ');
    const esc = base.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
    out = out.replace(new RegExp(`srcset="(?:${esc}(?:-\\d+)?\\.webp \\d+w(?:, )?)+"`, 'g'), () => `srcset="${list}"`);
  }
  const script =
    '<script id="img-widths">\n' +
    '    // Widths of each photo\'s smaller copies (written by scripts/demo-images.mjs; do not edit by hand).\n' +
    `    window.IMG_W = ${JSON.stringify(widths)};\n` +
    '    window.srcsetFor = function (src) {\n' +
    '      var w = window.IMG_W[src];\n' +
    "      if (!w) return '';\n" +
    "      return w.map(function (x, i) { return (i === w.length - 1 ? src : src.replace(/\\.webp$/, '-' + x + '.webp')) + ' ' + x + 'w'; }).join(', ');\n" +
    '    };\n' +
    '  </script>';
  writeFileSync(file, out.replace(BLOCK, () => script));
  console.log(`${page}: ${Object.keys(widths).length} photos with smaller copies, ${made} files written`);
}
