/**
 * Plan PASS content, synced from the canonical plan's "Outcome and proof".
 *
 * Plan PASS is not demand and not revenue. It names the five category gates
 * every admitted candidate must pass on separate evidence, and it preserves
 * the restored force: a plurality of offer candidates in hard-isolated card
 * graphs, consequential pricing, approved exact bytes, buyer verification,
 * publication readback, and the official completion-validator PASS.
 */

export interface Gate {
  /** The canonical gate code, e.g. CAT-CAIRN. */
  readonly code: string;
  readonly name: string;
  readonly proves: string;
}

/** The five named category gates. Order matches the canonical plan. */
export const PLAN_PASS_GATES: readonly Gate[] = [
  {
    code: 'CAT-CAIRN',
    name: 'Cairn corpus',
    proves: 'Read-only Cairn corpus evidence that the candidate exists and is fulfillable as described.',
  },
  {
    code: 'CAT-HUMAN',
    name: 'Human propensity',
    proves: 'A human verdict from the full would-humans-actually framework, with direct versus inferred claims separated.',
  },
  {
    code: 'CAT-AGENT',
    name: 'Agent propensity',
    proves: 'An independent-agent verdict from the would-agents-actually framework, run without seeded success instructions.',
  },
  {
    code: 'CAT-TECH',
    name: 'Technical contract',
    proves: 'Direct technical and API-contract checks on the real endpoints, fulfillment sample, and verification readback.',
  },
  {
    code: 'CAT-SEC',
    name: 'Security',
    proves: 'A security review of the candidate, with Semgrep or Snyk when the work is code-bearing.',
  },
];

/**
 * What Plan PASS requires. Every element here is a restored-force item; the
 * semantic-sync tests fail if any is removed or softened.
 */
export const PLAN_PASS_REQUIREMENTS: readonly string[] = [
  'Only `hypothium` assignees on every card.',
  'A plurality of offer candidates: at least two candidates independently passing all five named gates on separate, non-reused evidence.',
  'Hard-isolated card graphs, so one candidate branch can never leak evidence or blockers into another.',
  'Consequential pricing, tested payment, deterministic fulfillment, and refunds for each live candidate.',
  'Approved exact bytes for every public action, with approval that expires when any input changes.',
  'Buyer verification through native rails, plus unique attribution for each live candidate.',
  'Publication readback that matches the approved bytes for every attempted write.',
  'The official completion-validator `PASS`, plus independent review of the exact final package.',
];

/** One-line framing used above the gate list in the UI. */
export const PLAN_PASS_SUMMARY =
  'Plan PASS is setup proof against the five named gates. It is not demand and not revenue.';
