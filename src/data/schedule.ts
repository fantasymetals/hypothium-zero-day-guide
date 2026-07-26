import type { ScheduleRow } from './types';

/**
 * The zero-day schedule from PLAN-727. One founder day, T+0:00 to T+9:00.
 * Stop rules outrank the clock: a window that has not met its exit
 * condition does not advance just because its time elapsed.
 */
export const SCHEDULE: readonly ScheduleRow[] = [
  {
    time: 'T+0:00 to 0:30',
    operation:
      'Approve digest; repair gateway service; apply and verify Kanban settings; create board; run fixtures; attach plan and tool contract to ZD-00; dry-run one dispatch, then execute one disposable canary.',
    exit: 'No live work until diagnostics are healthy, the canary terminates correctly, only hypothium is assigned, and rollback is proved.',
  },
  {
    time: 'T+0:30 to 1:15',
    operation:
      'Create ZD-10, ZD-11, ZD-12; watch events with the board-scoped watch command filtered to the hypothium assignee.',
    exit: 'Complete idea map, ledger schema, tool readiness, and exact candidate count.',
  },
  {
    time: 'T+1:15 to 3:15',
    operation:
      'Create five receipt cards per candidate, then admission cards and the plurality fan-in. Global and Hypothium caps are four, so the dispatcher runs four independent cards at once.',
    exit: 'At least two complete receipt sets admitted; shared blockers absent.',
  },
  {
    time: 'T+3:15 to 5:15',
    operation:
      'Create offers, runtime, payment, and surface cards. Keep writes in sandbox or read-only mode.',
    exit: 'Every candidate has fulfillment, verification, refund, attribution, and an eligible-surface matrix.',
  },
  {
    time: 'T+5:15 to 6:00',
    operation: 'Generate final bytes and block approval cards for Kiren.',
    exit: 'Immutable candidate, price, audience, destination, bytes, tool, authority, expiry, and rollback digest approved.',
  },
  {
    time: 'T+6:00 to 7:15',
    operation:
      'Unblock approved cards; publish one card per candidate and surface; read back before any retry.',
    exit: 'Every attempted write has a URL or ID, exact-byte readback, a unique source key, and a cleanup path.',
  },
  {
    time: 'T+7:15 to 8:15',
    operation:
      'Run separate human and independent-agent opportunities without seeded success instructions.',
    exit: 'Candidate-specific denominators and full outcome traces, including non-selection and failures.',
  },
  {
    time: 'T+8:15 to 9:00',
    operation:
      'Reconcile money through verification, clean up, archive completed leaf cards only after evidence capture, run final integration and independent review.',
    exit: 'Validator PASS or an honest BLOCKED; no partial result reported as whole-plan completion.',
  },
];
