// Deterministic GitHub Actions pin check.
//
// Fails if any of the five required action pins drift in the workflows, or if
// README.md documents a contradicting version for any of them. This keeps the
// CI workflows and their documentation in lockstep with the first-party
// sources reviewed on 2026-07-26.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(root, rel), 'utf8');

// action name -> required major version (as used in `@vN`).
const REQUIRED = {
  'actions/checkout': 7,
  'actions/setup-node': 7,
  'jdx/mise-action': 4,
  'withastro/action': 6,
  'actions/deploy-pages': 5,
};

// Which pins each workflow file must actually contain (presence, not just
// absence of a wrong version).
const WORKFLOW_REQUIRES = {
  '.github/workflows/ci.yml': ['actions/checkout', 'actions/setup-node', 'jdx/mise-action'],
  '.github/workflows/deploy-pages.yml': [
    'actions/checkout',
    'actions/setup-node',
    'jdx/mise-action',
    'withastro/action',
    'actions/deploy-pages',
  ],
};

// Files whose every mention of a tracked action must match the required pin.
const SCANNED = [
  '.github/workflows/ci.yml',
  '.github/workflows/deploy-pages.yml',
  'README.md',
];

const errors = [];

function mentions(text, action) {
  // Escape the slash for the regex; capture the @vN major.
  const re = new RegExp(`${action.replace('/', '\\/')}@v(\\d+)`, 'g');
  return [...text.matchAll(re)].map((m) => Number(m[1]));
}

// 1. No tracked action may appear at a wrong version in any scanned file.
for (const file of SCANNED) {
  const text = read(file);
  for (const [action, want] of Object.entries(REQUIRED)) {
    for (const got of mentions(text, action)) {
      if (got !== want) {
        errors.push(`${file}: ${action}@v${got} should be @v${want}`);
      }
    }
  }
}

// 2. Each workflow must actually pin the actions it depends on.
for (const [file, required] of Object.entries(WORKFLOW_REQUIRES)) {
  const text = read(file);
  for (const action of required) {
    const found = mentions(text, action);
    if (found.length === 0) {
      errors.push(`${file}: missing required pin ${action}@v${REQUIRED[action]}`);
    }
  }
}

// 3. README must document every required pin at least once, so the docs can
//    never silently omit one of the five.
const readme = read('README.md');
for (const [action, want] of Object.entries(REQUIRED)) {
  if (!mentions(readme, action).includes(want)) {
    errors.push(`README.md: missing documented pin ${action}@v${want}`);
  }
}

if (errors.length > 0) {
  console.error('Action pin check failed:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const summary = Object.entries(REQUIRED)
  .map(([a, v]) => `${a}@v${v}`)
  .join(', ');
console.log(`Action pin check OK: ${summary}.`);
