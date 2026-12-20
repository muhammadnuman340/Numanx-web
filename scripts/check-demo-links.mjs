// Checks that every sample on the site opens: the 28 on the demos site and the flagships here.
//
//   npm run demo-links                         asks the live demos site (DEMO_HOST in src/data/demos.ts)
//   npm run demo-links -- --src ../numanx-design-demos   checks a local copy of the demos repo instead
//
// Exits with an error if any sample is missing, so it can run before a deploy.

import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const src = readFileSync(join(ROOT, 'src/data/demos.ts'), 'utf8');
const host = (src.match(/DEMO_HOST = '([^']+)'/) || [])[1];
const folders = [...src.matchAll(/folder: '(t[123]\/[a-z-]+)'/g)].map((m) => m[1]);
const flagships = [...src.matchAll(/href: '(\/demos\/[a-z-]+\.html)'/g)].map((m) => m[1]);

const args = process.argv.slice(2);
const local = args.includes('--src') ? resolve(args[args.indexOf('--src') + 1]) : null;

let bad = 0;
const report = (ok, what, detail) => {
  if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${detail ? `  (${detail})` : ''}`);
};

for (const f of flagships) report(existsSync(join(ROOT, 'public', f)), f, 'in public/');

for (const folder of folders) {
  if (local) {
    report(existsSync(join(local, folder, 'index.html')), `${folder}/`, 'local copy');
    continue;
  }
  const url = `${host}/${folder}/`;
  try {
    const res = await fetch(url, { redirect: 'follow' });
    report(res.ok, url, `HTTP ${res.status}`);
  } catch (e) {
    report(false, url, e.cause?.code || e.message);
  }
}

console.log(`\n${folders.length + flagships.length - bad} of ${folders.length + flagships.length} samples open.`);
if (bad) process.exit(1);
