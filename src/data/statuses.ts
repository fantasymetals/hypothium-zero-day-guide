import type { BlockKind, StateMeaning } from './types';

/**
 * Block kinds. One-shot cards may use all four. Goal cards may only use
 * `dependency` and `needs_input`; every other outcome goes to completion
 * judging instead of becoming a block.
 */
export const BLOCK_KINDS: readonly BlockKind[] = [
  {
    kind: 'dependency',
    meaning: 'The card waits on another card. No human action is needed yet.',
    goalCardAllowed: true,
  },
  {
    kind: 'needs_input',
    meaning: 'A human decision is required. The card stays blocked until Kiren answers.',
    goalCardAllowed: true,
  },
  {
    kind: 'capability',
    meaning:
      'The worker cannot do the work with its allowed tools. One-shot cards only; a goal card must complete honestly or route a one-shot repair card.',
    goalCardAllowed: false,
  },
  {
    kind: 'transient',
    meaning:
      'A retryable failure. Retry one idempotent action once, after an authoritative readback. One-shot cards only.',
    goalCardAllowed: false,
  },
];

/** Terminal and in-flight card states, and what each one does and does not prove. */
export const CARD_STATES: readonly StateMeaning[] = [
  {
    state: 'running',
    meaning:
      'The worker holds the card and heartbeats. Exiting `running` without completing or blocking is a protocol failure.',
  },
  {
    state: 'blocked',
    meaning:
      'The card stopped with a declared kind and evidence. It never silently retries.',
  },
  {
    state: 'done',
    meaning:
      "The card's bounded work ended. It does not mean the business verdict passed. Only final integration may report whole-plan status.",
  },
];

/** Candidate admission outcomes from the ZD-30 gate cards. */
export const ADMISSION_STATES: readonly StateMeaning[] = [
  {
    state: 'admitted',
    meaning:
      'All five category gates passed on separate evidence. Evidence is never reused across candidates.',
  },
  {
    state: 'not_admitted',
    meaning:
      'A gate failed. Record the outcome and still complete the gate card so unrelated candidates and final reconciliation do not deadlock.',
  },
];

/** The gates that fail closed regardless of the clock. */
export const FAIL_CLOSED: readonly string[] = [
  'Zero incremental channel spend is the default.',
  'No GUI or browser-driven step is part of this run. A surface without an approved direct API, CLI, or protocol call is BLOCKED for zero-day use.',
  'No Git, GitHub, deployment, DNS, credential, payment, publication, or hosted-data mutation without its own exact approval.',
  'Secrets never enter card bodies, comments, metadata, attachments, logs, or reports.',
  'Shared legal, payment, security, privacy, or infrastructure failures block every affected branch.',
  'Changed bytes, prices, targets, policies, credentials, or plan digest invalidate prior approval.',
];
