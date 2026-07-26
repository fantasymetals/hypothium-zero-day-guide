import { describe, it, expect } from 'vitest';
import { STEPS } from '../src/data/steps';
import { PREREQUISITES } from '../src/data/prerequisites';
import { SCHEDULE } from '../src/data/schedule';
import { TROUBLESHOOTING, RECOVERY_RULE } from '../src/data/troubleshooting';
import { BLOCK_KINDS, CARD_STATES, ADMISSION_STATES } from '../src/data/statuses';
import { DONE_DEFINITIONS, PROOF_SEPARATION } from '../src/data/proof';
import { ACCEPTANCE, WALKTHROUGH } from '../src/data/acceptance';
import { collectCopy } from '../src/lib/copy';

describe('operator run path', () => {
  it('preserves all ten steps in order', () => {
    expect(STEPS).toHaveLength(10);
    expect(STEPS.map((s) => s.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('gives every step a start state, next action, expected result and stop condition', () => {
    for (const step of STEPS) {
      expect(step.title.length, `step ${step.id} title`).toBeGreaterThan(0);
      expect(step.startState.length, `step ${step.id} startState`).toBeGreaterThan(0);
      expect(step.action.length, `step ${step.id} action`).toBeGreaterThan(0);
      expect(step.expect.length, `step ${step.id} expect`).toBeGreaterThan(0);
      expect(step.stopIf.length, `step ${step.id} stopIf`).toBeGreaterThan(0);
    }
  });

  it('routes every step to a named recovery owner', () => {
    for (const step of STEPS) {
      expect(step.recovery.href, `step ${step.id} recovery href`).toMatch(/^\//);
      expect(step.recovery.label.length, `step ${step.id} recovery label`).toBeGreaterThan(0);
    }
  });

  it('keeps the command-bearing steps executable', () => {
    // Steps 1, 2, 4, 5, 6 and 10 carry literal commands in the operator guide.
    for (const id of [1, 2, 4, 5, 6, 10]) {
      const step = STEPS.find((s) => s.id === id);
      expect(step?.commands.length, `step ${id} commands`).toBeGreaterThan(0);
    }
  });

  it('marks step 2 as currently blocked by preflight drift', () => {
    const step2 = STEPS.find((s) => s.id === 2);
    expect(step2?.blocked).toBe(true);
    expect(step2?.stopIf.join(' ')).toMatch(/176 commits ahead|stale gateway/i);
  });

  it('names the isolated board on every board-scoped command', () => {
    const boardCommands = STEPS.flatMap((s) => s.commands)
      .map((c) => c.command)
      .filter((c) => c.includes(' kanban '));
    expect(boardCommands.length).toBeGreaterThan(0);
    for (const command of boardCommands) {
      expect(command, command).toContain('--board hypothium-zero-day-2026-07-26');
    }
  });
});

describe('prerequisites', () => {
  it('keeps all six before-you-begin items', () => {
    expect(PREREQUISITES).toHaveLength(6);
    for (const item of PREREQUISITES) {
      expect(item.text.length).toBeGreaterThan(0);
    }
  });

  it('requires the workspace path and the plan digest approval', () => {
    const all = PREREQUISITES.map((p) => p.text).join(' ');
    expect(all).toContain('/Users/kirensrinivasan/hermes-profiles/hypothium');
    expect(all).toMatch(/\.sha256|digest/i);
  });
});

describe('zero-day schedule', () => {
  it('covers the full founder day as eight gated windows', () => {
    expect(SCHEDULE).toHaveLength(8);
    expect(SCHEDULE[0]?.time).toContain('T+0:00');
    expect(SCHEDULE.at(-1)?.time).toContain('9:00');
  });

  it('gives every window a board operation and an exit condition', () => {
    for (const row of SCHEDULE) {
      expect(row.operation.length, row.time).toBeGreaterThan(0);
      expect(row.exit.length, row.time).toBeGreaterThan(0);
    }
  });
});

describe('troubleshooting matrix', () => {
  it('preserves all ten if/then rows including the no-row-matches fallback', () => {
    expect(TROUBLESHOOTING).toHaveLength(10);
    for (const row of TROUBLESHOOTING) {
      expect(row.condition.length).toBeGreaterThan(0);
      expect(row.action.length).toBeGreaterThan(0);
    }
    expect(TROUBLESHOOTING.at(-1)?.condition).toMatch(/no row matches/i);
  });

  it('states the rerun-and-reapprove rule after a repair', () => {
    expect(RECOVERY_RULE).toMatch(/rerun/i);
    expect(RECOVERY_RULE).toMatch(/approval|reuse/i);
  });
});

describe('status meanings', () => {
  it('separates one-shot block kinds from goal-card block kinds', () => {
    expect(BLOCK_KINDS.map((b) => b.kind).sort()).toEqual([
      'capability',
      'dependency',
      'needs_input',
      'transient',
    ]);
    const goalAllowed = BLOCK_KINDS.filter((b) => b.goalCardAllowed).map((b) => b.kind).sort();
    expect(goalAllowed).toEqual(['dependency', 'needs_input']);
  });

  it('records that done is a task-local verdict, not a business verdict', () => {
    const done = CARD_STATES.find((s) => s.state === 'done');
    expect(done?.meaning).toMatch(/bounded work|not that its business verdict/i);
  });

  it('keeps not_admitted a completing state so branches do not deadlock', () => {
    const rejected = ADMISSION_STATES.find((s) => s.state === 'not_admitted');
    expect(rejected?.meaning).toMatch(/complete|deadlock/i);
  });
});

describe('proof separation', () => {
  it('keeps plan completion, demand and revenue as three distinct claims', () => {
    expect(DONE_DEFINITIONS).toHaveLength(3);
    expect(DONE_DEFINITIONS.map((d) => d.id).sort()).toEqual([
      'demand',
      'plan',
      'revenue',
    ]);
  });

  it('states that setup proof is not demand or revenue proof', () => {
    expect(PROOF_SEPARATION).toMatch(/don't report one as proof of another|proves neither/i);
  });

  it('defines net settled revenue after refunds and chargebacks', () => {
    const revenue = DONE_DEFINITIONS.find((d) => d.id === 'revenue');
    expect(revenue?.detail).toMatch(/refund/i);
    expect(revenue?.detail).toMatch(/chargeback/i);
  });
});

describe('acceptance and walkthrough', () => {
  it('lists the acceptance criteria for the plan package', () => {
    expect(ACCEPTANCE.length).toBeGreaterThanOrEqual(4);
  });

  it('holds the honest INSUFFICIENT EVIDENCE verdict for guide ease', () => {
    expect(WALKTHROUGH.verdict).toBe('INSUFFICIENT EVIDENCE');
    expect(WALKTHROUGH.scope).toMatch(/guide use, not demand/i);
  });

  it('requires four operator answers per step in the cold walkthrough', () => {
    expect(WALKTHROUGH.questions).toHaveLength(4);
  });
});

describe('execution profile purity', () => {
  it('names hypothium as the only execution profile in site copy', () => {
    const copy = collectCopy();
    const profiles = [...copy.matchAll(/(?:hermes\s+)?-p\s+([a-z0-9-]+)/gi)].map((m) => m[1]);
    expect(profiles.length).toBeGreaterThan(0);
    expect([...new Set(profiles)]).toEqual(['hypothium']);
  });

  it('assigns every card to hypothium', () => {
    const copy = collectCopy();
    const assignees = [...copy.matchAll(/--assignee\s+([a-z0-9-]+)/gi)].map((m) => m[1]);
    expect(assignees.length).toBeGreaterThan(0);
    expect([...new Set(assignees)]).toEqual(['hypothium']);
  });

  it('mentions no specialist profile alongside hypothium', () => {
    const copy = collectCopy().toLowerCase();
    for (const banned of ['specialist', 'sub-profile', 'subprofile']) {
      expect(copy, `banned token: ${banned}`).not.toContain(banned);
    }
  });

  it('never embeds a secret-shaped literal in site copy', () => {
    const copy = collectCopy();
    expect(copy).not.toMatch(/sk_live_|sk_test_|-----BEGIN [A-Z ]*PRIVATE KEY-----/);
  });
});
