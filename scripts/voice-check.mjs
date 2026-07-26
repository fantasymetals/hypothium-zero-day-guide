// Deterministic voice check.
//
// Fails on any em dash, en dash, or profile-blocked word or phrase in
// deliverable source. Scans all deliverable text files (dotfiles, README,
// workflows, scripts, tests, Astro templates, TypeScript, CSS, JSON, YAML,
// TOML, SVG, TXT). Excludes .git, .hermes, dependencies, generated build
// output, and caches, matching the repository's other checks.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, extname, basename } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['node_modules', 'dist', '.astro', '.git', '.hermes']);
const TEXT_EXT = new Set([
  '.md', '.astro', '.ts', '.mjs', '.js', '.css',
  '.json', '.yml', '.yaml', '.toml', '.svg', '.txt',
]);
const INCLUDE_NAMES = new Set(['.gitignore']);
// The dependency lockfile is generated; exclude it like other dependencies.
const EXCLUDE_NAMES = new Set(['package-lock.json']);
// This checker legitimately holds the blocked list below as test data, so it
// is exempt from the blocked-term scan (it is still checked for dashes).
const SELF = 'scripts/voice-check.mjs';

// Em dash (U+2014) and en dash (U+2013). Both are forbidden anywhere. Written
// as escapes so this checker's own source stays free of the characters it bans.
const EM = String.fromCharCode(0x2014);
const EN = String.fromCharCode(0x2013);
const DASH = new RegExp(`[${EM}${EN}]`);

// TEST DATA (not prose): the profile's blocked words and phrases. These live
// here as a checked-against list, never as authored copy.
const BLOCKED_WORDS = [
  'delve', 'tapestry', 'testament', 'realm', 'journey', 'landscape',
  'navigate', 'underscore', 'robust', 'seamless', 'leverage', 'elevate',
  'embark', 'unlock', 'unleash', 'harness', 'foster', 'crucial', 'vital',
  'pivotal', 'nuanced', 'intricate', 'meticulous', 'profound', 'vibrant',
  'showcase', 'streamline', 'empower', 'holistic', 'resonate', 'boasts',
  'comprehensive', 'cutting-edge', 'game-changer', 'unwavering', 'bustling',
];
const BLOCKED_PHRASES = [
  'when it comes to', "in today's world", 'look no further', 'shed light on',
  'pave the way', 'a testament to', 'plays a crucial role', 'in conclusion',
  'in summary', 'dive deeper', 'dive into', 'take it to the next level',
];

const wordRe = new RegExp(`\\b(${BLOCKED_WORDS.join('|')})\\b`, 'i');
const files = [];

function walk(dir) {
  for (const name of readdirSync(dir).sort()) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (wanted(name)) files.push(full);
  }
}

function wanted(name) {
  if (EXCLUDE_NAMES.has(name)) return false;
  return TEXT_EXT.has(extname(name)) || INCLUDE_NAMES.has(name);
}

walk(root);

const violations = [];

for (const file of files) {
  const rel = relative(root, file);
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    const n = i + 1;
    if (DASH.test(line)) {
      const which = line.includes(EM) ? 'em dash' : 'en dash';
      violations.push(`${rel}:${n}: ${which}`);
    }
    if (rel === SELF) return; // self-exempt from blocked-term matching only
    const lower = line.toLowerCase();
    const wm = line.match(wordRe);
    if (wm) violations.push(`${rel}:${n}: blocked word "${wm[1].toLowerCase()}"`);
    for (const phrase of BLOCKED_PHRASES) {
      if (lower.includes(phrase)) violations.push(`${rel}:${n}: blocked phrase "${phrase}"`);
    }
  });
}

if (violations.length > 0) {
  console.error('Voice check failed:');
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}
console.log(
  `Voice check OK: ${files.length} files, no em or en dashes and no blocked terms.`,
);
