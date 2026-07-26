// Post-build checks against dist/:
//   1. Every expected page exists.
//   2. Required content survived into the HTML (steps, matrix, proof split).
//   3. No internal href 404s (broken-link check over the static output).
//   4. Only `hypothium` appears as an execution profile / assignee in copy.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const BASE = '/hypothium-zero-day-guide';
const errors = [];

if (!existsSync(dist)) {
  console.error('dist/ does not exist. Run `astro build` first.');
  process.exit(1);
}

const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name.endsWith('.html')) htmlFiles.push(full);
  }
})(dist);

const read = (p) => readFileSync(p, 'utf8');
const has = (page) => existsSync(join(dist, page));

// 1. Expected pages.
for (const page of [
  'index.html',
  'prerequisites/index.html',
  'run/index.html',
  'schedule/index.html',
  'status/index.html',
  'troubleshooting/index.html',
  'acceptance/index.html',
  '404.html',
  'robots.txt',
  'favicon.svg',
  'sitemap-index.xml',
]) {
  if (!has(page)) errors.push(`missing expected output: ${page}`);
}

// 2. Required content.
const run = has('run/index.html') ? read(join(dist, 'run/index.html')) : '';
for (const needle of ['Enter the workspace', 'Publish, test, and reconcile', '176 commits ahead', '--assignee hypothium']) {
  if (!run.includes(needle)) errors.push(`run page missing content: "${needle}"`);
}
const stepCount = (run.match(/Step \d+ of 10/g) ?? []).length;
if (stepCount < 10) errors.push(`run page shows ${stepCount} steps, expected 10`);

const trouble = has('troubleshooting/index.html') ? read(join(dist, 'troubleshooting/index.html')) : '';
if (!trouble.includes('No row matches')) errors.push('troubleshooting missing the catch-all row');

const home = has('index.html') ? read(join(dist, 'index.html')) : '';
for (const needle of ['Plan complete', 'Demand validated', 'Revenue validated']) {
  if (!home.includes(needle)) errors.push(`home page missing proof term: "${needle}"`);
}

// 3. Broken internal links.
const known = new Set(htmlFiles.map((f) => '/' + relative(dist, f).replace(/index\.html$/, '').replace(/\\/g, '/')));
known.add(`${BASE}/sitemap-index.xml`);
known.add(`${BASE}/favicon.svg`);
for (const file of htmlFiles) {
  const html = read(file);
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (!url.startsWith(BASE + '/') && url !== BASE) continue; // skip external / anchors
    const path = url.split('#')[0];
    const norm = path.endsWith('/') ? path : path;
    const asDir = norm.endsWith('/') ? norm.slice(BASE.length) : null;
    const target =
      asDir !== null
        ? join(dist, asDir, 'index.html')
        : join(dist, norm.slice(BASE.length));
    if (!existsSync(target)) errors.push(`${relative(dist, file)} links to missing ${url}`);
  }
}

// 4. Profile purity in rendered copy.
for (const file of htmlFiles) {
  const html = read(file);
  const profiles = [...html.matchAll(/-p\s+([a-z0-9-]+)/g)].map((m) => m[1]);
  const bad = profiles.filter((p) => p !== 'hypothium');
  if (bad.length) errors.push(`${relative(dist, file)} names non-hypothium profile(s): ${[...new Set(bad)].join(', ')}`);
}

if (errors.length > 0) {
  console.error('dist verification failed:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`dist verification OK: ${htmlFiles.length} HTML pages, links and content checked.`);
