// Enforce the packet's size limits:
//   - every source file at or below 200 lines
//   - every Markdown file below 200 lines AND below 20,000 characters
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, extname } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', 'dist', '.astro', '.git', '.hermes']);
const SOURCE_EXT = new Set(['.astro', '.ts', '.mjs', '.js', '.css', '.json', '.yml', '.yaml', '.toml']);
const MAX_SOURCE_LINES = 200;
const MAX_MD_LINES = 200;
const MAX_MD_CHARS = 20000;

const failures = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full);
    else check(full);
  }
}

function check(file) {
  const ext = extname(file);
  const rel = relative(root, file);
  if (ext === '.md') {
    const text = readFileSync(file, 'utf8');
    const lines = text.split('\n').length;
    const chars = text.length;
    if (lines >= MAX_MD_LINES) failures.push(`${rel}: ${lines} lines (must be < ${MAX_MD_LINES})`);
    if (chars >= MAX_MD_CHARS) failures.push(`${rel}: ${chars} chars (must be < ${MAX_MD_CHARS})`);
    return;
  }
  if (!SOURCE_EXT.has(ext)) return;
  if (rel === 'package-lock.json') return; // generated lockfile
  const lines = readFileSync(file, 'utf8').split('\n').length;
  if (lines > MAX_SOURCE_LINES) failures.push(`${rel}: ${lines} lines (must be <= ${MAX_SOURCE_LINES})`);
}

walk(root);

if (failures.length > 0) {
  console.error('Size limit violations:');
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log('Line and Markdown character limits OK.');
