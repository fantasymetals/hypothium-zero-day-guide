import type { Step } from './types';
import { BOARD, K, TROUBLE, STATUS, PROOF } from './steps-common';

/** Run-path steps 6 to 10: canary, graph, admission, approvals, publish/reconcile. */
export const STEPS_2: readonly Step[] = [
  {
    id: 6,
    slug: 'prove-the-board-with-a-canary',
    title: 'Prove the board with one disposable canary',
    startState: 'The board exists, diagnostics are healthy, rollback values are recorded.',
    action:
      'Create one harmless card, dispatch it dry first, then for real, and require a declared artifact before completion.',
    commands: [
      {
        command: `${K} create "ZD-00-DISPOSABLE-CANARY" --body "Call kanban_show() first. Write canary.json with plan_id PLAN-727 and status pass. Complete with the absolute artifact path. Don't make external calls." --assignee hypothium --tenant ${BOARD} --workspace scratch --priority 1 --idempotency-key "PLAN-727:canary" --max-runtime 5m --max-retries 1 --skill execute --json`,
      },
      { command: `${K} dispatch --dry-run --max 1 --json`, note: 'Never skip the dry run.' },
      { command: `${K} dispatch --max 1 --json` },
      { command: `${K} list --json` },
      { command: `${K} watch`, note: 'Watch heartbeats while the card is active.' },
    ],
    expect: [
      'One run, not two.',
      'Heartbeats while the card is active.',
      'A durable completion summary.',
      'Copied artifact evidence.',
    ],
    stopIf: [
      'The card duplicates, loses its artifact, calls the CLI from inside the worker, or touches an external system.',
    ],
    recovery: STATUS,
    blocked: false,
  },
  {
    id: 7,
    slug: 'create-the-graph',
    title: 'Create the graph in dependency order',
    startState: 'The canary proved the board end to end.',
    action: 'Use the exact create shape and graph in the plan. Save every returned task ID.',
    commands: [],
    substeps: [
      'Create `ZD-00-PREFLIGHT` first.',
      'After it passes, create `ZD-10-IDEAS`, `ZD-11-LEDGER`, and `ZD-12-TOOLS`.',
      'For each candidate, create the five `ZD-20-{C}-CAIRN/HUMAN/AGENT/TECH/SEC` receipt cards.',
      'Create `ZD-30-{C}-ADMIT`, then the shared `ZD-40-PLURALITY` fan-in.',
      'For admitted candidates, create `ZD-50`, `ZD-51`, `ZD-60`, `ZD-70`, `ZD-80`, `ZD-90`, and `ZD-100` in the plan order.',
      'Keep `ZD-110-CLOSE` behind every candidate reconciliation and `ZD-11-LEDGER`.',
    ],
    expect: [
      'Parents stay ahead of children.',
      'All cards name `hypothium`.',
      'Unrelated candidate branches can run at the same time.',
    ],
    stopIf: [
      'A dependency is missing, a card uses another assignee, or a shared blocker was copied into only one branch.',
    ],
    recovery: STATUS,
    blocked: false,
  },
  {
    id: 8,
    slug: 'admit-candidates',
    title: 'Admit candidates without forcing a winner',
    startState: 'The receipt cards for each candidate have completed.',
    action:
      'Admit a candidate only when all five category gates pass on separate evidence. Complete the gate card even when the candidate fails.',
    commands: [],
    expect: ['At least two independently admitted candidates before public launch.'],
    stopIf: [
      'Evidence is reused across candidates, a failure is hidden, or fewer than two candidates pass.',
    ],
    recovery: PROOF,
    blocked: false,
  },
  {
    id: 9,
    slug: 'approval-at-each-gate',
    title: 'Ask for approval at each consequential gate',
    startState: 'A candidate is admitted and an external action is next.',
    action:
      'Before each external action, show Kiren the exact bytes, price, audience, destination, account, payment authority, refund path, rollback, and current readback.',
    commands: [],
    expect: ['One approval receipt tied to the exact action and the current bytes.'],
    stopIf: [
      'Approval is missing, stale, broad, or inferred from an earlier action. Approval expires when any input changes.',
    ],
    recovery: TROUBLE,
    blocked: false,
  },
  {
    id: 10,
    slug: 'publish-test-reconcile',
    title: 'Publish, test, and reconcile',
    startState: 'Approvals are in hand and bound to the current bytes.',
    action:
      'Use only approved direct surfaces. Run human and independent-agent trials separately, then reconcile everything.',
    commands: [
      { command: `${K} stats --json` },
      { command: `${K} runs --json` },
      { command: `${K} log --json`, note: 'The live subcommand is `log`, singular.' },
    ],
    expect: [
      'Every card ends in the right state.',
      'External readbacks match receipts.',
      'The completion validator prints `PASS`.',
      'The independent review accepts the exact final package.',
    ],
    stopIf: [
      'Any card is still open, any receipt is missing, the reports disagree, or demand and revenue are claimed without native-rail proof.',
      'The Hermes commit, version, docs contract, or config schema changes during the run. Return to step 2 and rerun preflight before another dispatch.',
    ],
    recovery: PROOF,
    blocked: false,
  },
];
