import type { Prerequisite } from './types';

/**
 * "Before you begin" from the operator guide. All six are required;
 * this is a gate, not a checklist of suggestions.
 */
export const PREREQUISITES: readonly Prerequisite[] = [
  {
    id: 1,
    text: 'The working directory `/Users/kirensrinivasan/hermes-profiles/hypothium`.',
  },
  {
    id: 2,
    text: "Kiren's approval of the exact plan digest in the `.sha256` sidecar.",
  },
  {
    id: 3,
    text: 'A separate approval for each public, payment, vendor, Git, deployment, DNS, account, credential, refund, and irreversible action.',
  },
  {
    id: 4,
    text: "The company's state, entity type, tax election, nexus, locality, and regulated status before any affected sale or conclusion.",
  },
  {
    id: 5,
    text: 'A place for redacted command receipts and final evidence.',
  },
  {
    id: 6,
    text: 'No secret in a card, comment, attachment, command log, or report.',
  },
];
