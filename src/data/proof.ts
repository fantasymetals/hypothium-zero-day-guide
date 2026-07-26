import type { DoneDefinition } from './types';

/**
 * The three separate results. PLAN-727 is explicit that finishing the plan
 * is setup proof only. It is not evidence that anyone wanted the thing or
 * that money survived refunds.
 */
export const DONE_DEFINITIONS: readonly DoneDefinition[] = [
  {
    id: 'plan',
    label: 'Plan complete',
    detail:
      'Every required card, fixture, gate, artifact, receipt, reconciliation, and review passes. This is setup proof: it shows the machinery ran correctly, nothing more.',
  },
  {
    id: 'demand',
    label: 'Demand validated',
    detail:
      'An independent buyer or buyer-controlled agent discovers, chooses, pays, receives, and verifies through native rails. A seeded, coached, or internally driven trial does not count.',
  },
  {
    id: 'revenue',
    label: 'Revenue validated',
    detail:
      'Net settled revenue is greater than zero after refunds and chargebacks. Net settled revenue = settled receipts − refunds − chargebacks.',
  },
];

/** The single sentence the operator must not blur. */
export const PROOF_SEPARATION =
  "These are separate results. Don't report one as proof of another. Plan completion alone proves neither demand nor revenue.";

/** Measurement rules that keep the denominators honest. */
export const MEASUREMENT: readonly string[] = [
  'net_settled_revenue = settled receipts − refunds − chargebacks.',
  'contribution_profit = net settled revenue − directly attributable model, hosting, payment, support, and channel costs.',
  'Human propensity and independent-agent propensity use separate eligible-opportunity denominators for the same candidate and pinned stratum.',
  'Never pool a failure, zero fulfillment, policy breach, missing denominator, or unapproved payment into an average.',
];
