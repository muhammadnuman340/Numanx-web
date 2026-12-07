// Builds the Tailwind CSS for the ANGARA, ZAFRAAN and SAFA demos and writes it into each page,
// in <style id="tw-build"> at the end of <head>: the same place the Tailwind Play CDN used to
// put the styles it generated in the visitor's browser. Configs live in scripts/demo-tailwind/.
//
// Run after changing any class in those pages:  npm run demo-css
// (npx fetches tailwindcss 3.4.19 the first time; autoprefixer is built into its CLI.)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'scripts/demo-tailwind');
const BLOCK = /<style id="tw-build">[\s\S]*?<\/style>/;

for (const id of ['angara', 'zafraan', 'safa']) {
  const css = execFileSync(
    'npx',
    ['--yes', 'tailwindcss@3.4.19', '-c', path.join(dir, `${id}.config.cjs`), '-i', path.join(dir, 'input.css'), '--minify'],
    { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], shell: process.platform === 'win32' },
  ).trim();
  if (!css.includes('--tw-')) throw new Error(`${id}: Tailwind produced no utilities`);
  const page = path.join(root, 'public/demos', `${id}.html`);
  const html = readFileSync(page, 'utf8');
  if (!BLOCK.test(html)) throw new Error(`${id}: <style id="tw-build"> not found in ${page}`);
  writeFileSync(page, html.replace(BLOCK, () => `<style id="tw-build">${css}</style>`));
  console.log(`${id}: ${(css.length / 1024).toFixed(1)} KB of CSS`);
}
