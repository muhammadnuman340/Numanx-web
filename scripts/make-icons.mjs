// Builds the favicon and the Apple touch icon from one source: the header logo mark
// (yellow square, ink Fraunces 600 "N"). Run with: node scripts/make-icons.mjs
// The N is the real Fraunces 600 glyph outline (fontTools SVGPathPen, cap height = 47% of a
// 64-unit box, centred), so the icons need no font and match the header mark exactly.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const YELLOW = '#ffc414';
const INK = '#16120e';
const N = 'M26.77 46.05Q26.77 46.5 26.46 46.76Q26.15 47.02 25.46 47.04H18.32Q17.66 47.02 17.33 46.76Q16.99 46.5 16.99 46.05Q16.99 45.3 17.94 44.93L18.95 44.63Q19.94 44.27 20.3 43.82Q20.67 43.37 20.67 42.36V23.66Q20.67 22.98 20.49 22.55Q20.32 22.12 19.7 21.36L17.89 19.09Q17.55 18.61 17.42 18.36Q17.29 18.1 17.29 17.84Q17.29 17.41 17.58 17.19Q17.87 16.96 18.37 16.96H23.29Q23.93 16.96 24.35 17.19Q24.77 17.41 25.22 18.01L41.92 40.16L40.91 42.66V21.64Q40.91 20.66 40.57 20.19Q40.24 19.73 39.19 19.37L38.18 19.07Q37.23 18.66 37.23 17.95Q37.23 17.48 37.55 17.22Q37.88 16.96 38.54 16.96H45.68Q46.36 16.96 46.69 17.22Q47.01 17.48 47.01 17.95Q47.01 18.68 46.06 19.07L45.05 19.37Q44.06 19.71 43.71 20.16Q43.36 20.61 43.36 21.64V40.9Q43.36 41.58 43.47 42.08Q43.59 42.57 43.91 43L45.25 44.74Q45.63 45.28 45.73 45.55Q45.83 45.82 45.83 46.09Q45.83 46.52 45.53 46.78Q45.22 47.04 44.69 47.04H38.97Q37.94 47.04 37.94 46.22Q37.94 45.88 37.81 45.57Q37.68 45.26 37.06 44.42L21.07 23.15L23.12 21.73V42.36Q23.12 43.32 23.45 43.78Q23.78 44.25 24.81 44.63L25.82 44.93Q26.77 45.32 26.77 46.05Z';

// Favicon: rounded like the header mark (7px radius on a 32px mark = 14 on 64).
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${YELLOW}"/><path fill="${INK}" d="${N}"/></svg>\n`;

// Touch icon: full-bleed square (iOS rounds the corners itself), N a little smaller for its safe area.
const touch = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="180" height="180"><rect width="64" height="64" fill="${YELLOW}"/><path fill="${INK}" transform="translate(32 32) scale(0.88) translate(-32 -32)" d="${N}"/></svg>`;

await writeFile(new URL('../public/favicon.svg', import.meta.url), favicon);
await sharp(Buffer.from(touch)).png({ compressionLevel: 9, palette: true }).toFile(new URL('../public/apple-touch-icon.png', import.meta.url).pathname);
console.log('icons: public/favicon.svg, public/apple-touch-icon.png (180x180)');
