// Repository secret-pattern scan, excluding dependencies and build output.
// Fails the build if any high-signal secret shape appears in tracked source.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, extname } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', 'dist', '.astro', '.git']);
const BINARY_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.woff', '.woff2', '.ico']);

// This scanner's own patterns would otherwise match themselves.
const SELF = 'scripts/scan-secrets.mjs';

const PATTERNS = [
  [/sk_live_[0-9a-zA-Z]{16,}/, 'Stripe live secret key'],
  [/sk_test_[0-9a-zA-Z]{16,}/, 'Stripe test secret key'],
  [/-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/, 'private key block'],
  [/gh[posru]_[0-9A-Za-z]{30,}/, 'GitHub token'],
  [/AKIA[0-9A-Z]{16}/, 'AWS access key id'],
  [/xox[baprs]-[0-9A-Za-z-]{10,}/, 'Slack token'],
  [/AIza[0-9A-Za-z_-]{35}/, 'Google API key'],
];

const findings = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else scan(full);
  }
}

function scan(file) {
  if (BINARY_EXT.has(extname(file))) return;
  const rel = relative(root, file);
  if (rel === SELF) return;
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    return;
  }
  for (const [re, label] of PATTERNS) {
    if (re.test(text)) findings.push(`${rel}: ${label}`);
  }
}

walk(root);

if (findings.length > 0) {
  console.error('Potential secrets found:');
  for (const f of findings) console.error(`  - ${f}`);
  process.exit(1);
}
console.log('Secret-pattern scan clean.');
