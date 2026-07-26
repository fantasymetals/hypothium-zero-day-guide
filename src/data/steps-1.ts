import type { Step } from './types';
import { BOARD, K, TROUBLE, STATUS } from './steps-common';

/** Run-path steps 1 to 5: enter, preflight, resolve drift, verify plan, create the board. */
export const STEPS_1: readonly Step[] = [
  {
    id: 1,
    slug: 'enter-the-workspace',
    title: 'Enter the workspace',
    startState: 'A terminal on the founder machine, no Hermes command run yet.',
    action: 'Change into the paired Hypothium workspace before anything else.',
    commands: [{ command: 'cd /Users/kirensrinivasan/hermes-profiles/hypothium' }],
    expect: ['`pwd` ends in `/hermes-profiles/hypothium`.'],
    stopIf: ['You are in another profile or workspace.'],
    recovery: TROUBLE,
    blocked: false,
  },
  {
    id: 2,
    slug: 'read-only-preflight',
    title: 'Run the read-only preflight',
    startState: 'You are in the workspace. Nothing has been mutated.',
    action: 'Run all five read-only checks and compare every line against the approved baseline.',
    commands: [
      { command: 'hermes --version' },
      { command: 'hermes update --check' },
      { command: 'hermes -p hypothium config check' },
      { command: 'hermes -p hypothium gateway status' },
      { command: 'hermes -p hypothium skills list --enabled-only' },
    ],
    expect: [
      'The approved Hermes commit and version.',
      'No available update unless a pinned-version decision covers it.',
      'Config schema 33 passing.',
      'A current, healthy gateway service.',
      'Every required skill enabled.',
    ],
    stopIf: [
      'Any output differs from the approved baseline. The 2026-07-26 readback reports an update target 176 commits ahead and a stale gateway service, so this step is blocked now.',
    ],
    recovery: TROUBLE,
    blocked: true,
  },
  {
    id: 3,
    slug: 'resolve-preflight-drift',
    title: 'Resolve preflight drift outside this run',
    startState: 'Preflight failed. No board exists and no card has been created.',
    action:
      'Start a separately approved Hermes maintenance task. Do not update Hermes or refresh the stale service from inside the revenue run.',
    commands: [],
    substeps: [
      'Open a separate, separately approved Hermes maintenance task.',
      'Let that task update Hermes and refresh the stale gateway service.',
      'Return here and rerun step 2 against one recorded state.',
      'Reapprove the plan if the commit, version, docs contract, config schema, or plan bytes changed.',
    ],
    expect: ['All five preflight checks pass against one recorded state.'],
    stopIf: ['The repair lacks approval, or the plan still names old behavior.'],
    recovery: TROUBLE,
    blocked: false,
  },
  {
    id: 4,
    slug: 'verify-the-exact-plan',
    title: 'Verify the exact plan',
    startState: 'Preflight passes against one recorded state.',
    action: 'Check the plan digest, then open the tool contract and fixtures and confirm the counts.',
    commands: [
      {
        command:
          'shasum -a 256 -c .hermes/plans/zero-day-hypothium-kanban-revenue-launch-2026-07-26.sha256',
      },
    ],
    substeps: [
      'Confirm the plan ID is `PLAN-727`.',
      'Confirm the tool contract lists 55 tools.',
      'Confirm the fixtures list 21 fixtures.',
      'Confirm `hypothium` is the only execution assignee.',
    ],
    expect: ['`OK` from the digest check.', '55 tool rows.', '21 fixture rows.'],
    stopIf: ['The digest, counts, parent links, or assignee differ.'],
    recovery: TROUBLE,
    blocked: false,
  },
  {
    id: 5,
    slug: 'record-rollback-and-create-the-board',
    title: 'Record rollback values, then create the board',
    startState: 'The plan digest matches and the counts are confirmed.',
    action:
      'Record the current values of the four Kanban keys named in the plan, run the approved mutation block, then verify it. Never use an implicit current board.',
    commands: [
      { command: `${K} diagnostics --json`, note: 'Dispatcher and board health.' },
      { command: `${K} assignees --json`, note: 'Proves profile isolation.' },
      { command: `${K} stats --json`, note: 'Baseline card counts.' },
    ],
    expect: ['One isolated board.', 'A healthy dispatcher.', 'No assignee other than `hypothium`.'],
    stopIf: [
      'Another profile appears, diagnostics fail, or the old config values were not recorded first.',
    ],
    recovery: STATUS,
    blocked: false,
  },
];

export { BOARD };
