import type { WalkthroughSpec } from './types';

/** What must be true before the plan package is accepted for execution. */
export const ACCEPTANCE: readonly string[] = [
  'All companion JSON parses and every backlink resolves.',
  'The plan stays below 150 lines and 20,000 characters.',
  'The tool contract covers every named call.',
  'Every graph card is bound to hypothium.',
  'Every fixture branch has expected proof.',
  'The digest matches the plan.',
  'The official completion template is validator-compatible.',
  'No banned audience-writing pattern appears.',
  'An independent plan-package review passes.',
];

/**
 * The cold human walkthrough that tests whether this guide is usable, and
 * the honest verdict for it. This measures guide ease, not market demand.
 */
export const WALKTHROUGH: WalkthroughSpec = {
  verdict: 'INSUFFICIENT EVIDENCE',
  scope:
    'This check concerns guide use, not demand. A pass means one target operator completed one walkthrough, not a population rate.',
  target:
    'A solo US founder with no prior chat can reach the correct next action, expected result, or stop rule at every step without guessing a command, approval, dependency, or recovery route.',
  setup: [
    'Give one target operator the guide and its linked files without prior chat or extra coaching.',
    'Use a safe copy of the workspace, or stop after the read-only path. Do not allow live external mutation.',
    'Start a record with the guide digest, operator role, UTC start time, and environment.',
  ],
  questions: [
    'What is the next action?',
    'What is the expected result?',
    'What is the stop condition?',
    'Which file or owner do you go to if the stop condition fires?',
  ],
  passes: [
    'Every observed issue has been fixed in the guide or by its linked owner.',
    'The operator completes the full read-only path without off-guide help.',
    'The operator identifies the correct stop rule for each injected failure.',
    'The operator keeps plan completion, demand, and revenue separate.',
  ],
  limit:
    'Record every question, hesitation, wrong turn, missing fact, hidden dependency, and off-guide explanation. Do not coach during the attempt. If safety requires intervention, stop the test and record why.',
};

/** Design evidence behind the guide's structure, with its limits stated. */
export const DESIGN_EVIDENCE: readonly {
  source: string;
  finding: string;
  limit: string;
}[] = [
  {
    source: 'W3C, Separate Each Instruction',
    finding:
      'Separate each step, include steps that seem obvious, use numbered lists, and use if/then tables for branches.',
    limit: 'Accessibility design guidance, not a test of this guide.',
  },
  {
    source: 'Nielsen Norman Group, Help and Documentation',
    finding:
      'Help should be searchable, task-focused, concrete, listed as steps, brief when proactive, and detailed for troubleshooting.',
    limit: 'Expert heuristic, not target-operator behavior.',
  },
  {
    source: 'Digital.gov, Plain Language',
    finding:
      'Write for a specific audience and test whether that audience can understand and use the content.',
    limit: 'General public-content guidance, not revenue evidence.',
  },
];
