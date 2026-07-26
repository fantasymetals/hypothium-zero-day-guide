// Fail fast if the local Node.js is older than package.json "engines".
// Keeps `mise run ci` honest without needing mise to download a runtime.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const want = (pkg.engines?.node ?? '>=22.12.0').replace(/[^\d.]/g, '');
const [wMaj, wMin = 0, wPat = 0] = want.split('.').map(Number);
const [cMaj, cMin, cPat] = process.versions.node.split('.').map(Number);

const ok =
  cMaj > wMaj ||
  (cMaj === wMaj && cMin > wMin) ||
  (cMaj === wMaj && cMin === wMin && cPat >= wPat);

if (!ok) {
  console.error(`Node ${process.versions.node} is older than required ${want}.`);
  process.exit(1);
}
console.log(`Node ${process.versions.node} satisfies engines >=${want}.`);
