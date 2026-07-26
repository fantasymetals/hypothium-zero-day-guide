import * as steps from '../data/steps';
import * as prerequisites from '../data/prerequisites';
import * as schedule from '../data/schedule';
import * as troubleshooting from '../data/troubleshooting';
import * as statuses from '../data/statuses';
import * as proof from '../data/proof';
import * as acceptance from '../data/acceptance';
import * as planPass from '../data/plan-pass';
import * as site from '../data/site';

/**
 * Every user-visible string the site can render, flattened into one blob.
 *
 * The profile-purity and secret-shape tests run against this. Anything that
 * reaches a page must be reachable from here, otherwise those guards would
 * pass while the rendered site said something else.
 */
const MODULES: readonly Record<string, unknown>[] = [
  steps,
  prerequisites,
  schedule,
  troubleshooting,
  statuses,
  proof,
  acceptance,
  planPass,
  site,
];

function walk(value: unknown, out: string[]): void {
  if (typeof value === 'string') {
    out.push(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) walk(item, out);
    return;
  }
  if (value !== null && typeof value === 'object') {
    for (const item of Object.values(value)) walk(item, out);
  }
}

export function collectCopy(): string {
  const out: string[] = [];
  for (const mod of MODULES) walk(mod, out);
  return out.join('\n');
}
