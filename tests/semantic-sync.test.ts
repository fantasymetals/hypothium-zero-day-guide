import { describe, it, expect } from 'vitest';
import { STEPS } from '../src/data/steps';
import { PLAN_PASS_GATES, PLAN_PASS_REQUIREMENTS } from '../src/data/plan-pass';
import { collectCopy } from '../src/lib/copy';

// These guard the four semantic corrections synced from the canonical plan and
// operator guide. Each test fails if its requirement is removed or softened.

describe('semantic sync: monitor command', () => {
  const commands = STEPS.flatMap((s) => s.commands).map((c) => c.command);

  it('uses the live singular `log` subcommand for monitoring', () => {
    expect(commands.some((c) => /kanban .*\blog --json\b/.test(c))).toBe(true);
  });

  it('never uses the invalid plural log command in commands or site copy', () => {
    // Built from parts so the forbidden literal never appears in source.
    const forbidden = 'log' + 's --json';
    for (const c of commands) expect(c.includes(forbidden)).toBe(false);
    expect(collectCopy().includes(forbidden)).toBe(false);
  });
});

describe('semantic sync: mid-run preflight stop', () => {
  const stops = STEPS.flatMap((s) => s.stopIf).join('\n');

  it('stops if the commit, version, docs contract, or config schema changes mid-run', () => {
    expect(stops).toMatch(/commit, version, docs contract, or config schema changes during the run/i);
  });

  it('routes that stop back to preflight before another dispatch', () => {
    expect(stops).toMatch(/rerun preflight|return to step 2/i);
    expect(stops).toMatch(/before another dispatch|before dispatch/i);
  });
});

describe('semantic sync: five named plan-PASS gates', () => {
  it('names all five category gates explicitly and in order', () => {
    expect(PLAN_PASS_GATES.map((g) => g.code)).toEqual([
      'CAT-CAIRN',
      'CAT-HUMAN',
      'CAT-AGENT',
      'CAT-TECH',
      'CAT-SEC',
    ]);
  });

  it('gives every named gate a non-empty description', () => {
    for (const g of PLAN_PASS_GATES) {
      expect(g.name.length, g.code).toBeGreaterThan(0);
      expect(g.proves.length, g.code).toBeGreaterThan(0);
    }
  });

  it('surfaces every gate code in rendered site copy', () => {
    const copy = collectCopy();
    for (const code of ['CAT-CAIRN', 'CAT-HUMAN', 'CAT-AGENT', 'CAT-TECH', 'CAT-SEC']) {
      expect(copy, code).toContain(code);
    }
  });
});

describe('semantic sync: restored force preserved', () => {
  const force = PLAN_PASS_REQUIREMENTS.join('\n').toLowerCase();

  it('keeps every restored-force element in the plan-PASS content', () => {
    for (const needle of [
      'plurality',
      'hard-isolated card graph',
      'consequential pricing',
      'approved exact bytes',
      'buyer verification',
      'publication readback',
      'completion-validator `pass`',
    ]) {
      expect(force, needle).toContain(needle);
    }
  });

  it('requires at least two candidates through all five gates before launch', () => {
    expect(force).toMatch(/at least two candidates/);
  });
});
