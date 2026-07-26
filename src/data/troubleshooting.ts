import type { MatrixRow } from './types';

/**
 * The if/then stop-condition matrix from the troubleshooting guide.
 * Ordered so the most common failure appears first and the catch-all last.
 */
export const TROUBLESHOOTING: readonly MatrixRow[] = [
  {
    condition: 'An update is available',
    action:
      'Stop. Use a separately approved Hermes maintenance task, then recheck and reapprove changed bytes.',
  },
  {
    condition: 'The gateway service is stale',
    action:
      'Stop. Refresh it only in the approved maintenance task, then require a healthy readback.',
  },
  {
    condition: 'The plan digest fails',
    action: 'Stop. Do not run changed bytes without a new exact-plan approval.',
  },
  {
    condition: 'Company facts are unknown',
    action: 'Block every affected sale, filing, tax claim, and regulated offer.',
  },
  {
    condition: 'A required tool or canary fails',
    action: 'Block the affected branch; use one approved fallback, not a duplicate stack.',
  },
  {
    condition: 'A secret appears in output',
    action:
      'Stop, contain it, rotate if exposed, redact stored evidence, and rerun the security checks.',
  },
  {
    condition: 'A goal card needs capability or transient blocking',
    action:
      'Complete it honestly or route a one-shot repair card; goal cards may block only on dependency or needs_input.',
  },
  {
    condition: 'Payment or publication readback differs',
    action:
      'Stop the branch, preserve receipts, roll back when approved, and do not claim launch or revenue.',
  },
  {
    condition: 'The same block repeats',
    action: 'Fix the cause before unblocking; do not create an unblock loop.',
  },
  {
    condition: 'No row matches',
    action:
      'Keep the affected card blocked with evidence and ask Kiren for the smallest decision that changes the next action.',
  },
];

/** The rule that governs what happens after any repair. */
export const RECOVERY_RULE =
  'After the repair, rerun the failed check and every dependent check. Do not reuse an approval if bytes, prices, targets, accounts, policies, credentials, or the plan digest changed.';

/** Monitoring surfaces available while recovering a branch. */
export const MONITORING: readonly string[] = [
  'Board-scoped `list`, `show`, `stats`, `diagnostics`, `runs`, `log`, `tail`, and `watch`.',
  'Dry-run dispatch before any recovery dispatch.',
  'Resume from `kanban_show`, handoffs, attachments, events, and external readback, never chat recollection.',
  'Retry one idempotent transient action once, and only after an authoritative readback.',
];
