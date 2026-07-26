/**
 * Shared content types for the zero-day operator guide.
 *
 * Every field here exists because the operator guide, the troubleshooting
 * guide or PLAN-727 requires it to survive into the site. Nothing is
 * decorative: the tests in `tests/content.test.ts` assert each one.
 */

export interface Command {
  /** The literal command an operator runs. Copied verbatim. */
  readonly command: string;
  /** Optional one-line reason the command exists. */
  readonly note?: string;
}

export interface RecoveryRoute {
  readonly label: string;
  /** Site-internal path, resolved through `src/lib/url.ts`. */
  readonly href: string;
}

export interface Step {
  readonly id: number;
  readonly slug: string;
  readonly title: string;
  /** Where the operator must already be before starting. */
  readonly startState: string;
  /** The single next action, in the imperative. */
  readonly action: string;
  readonly commands: readonly Command[];
  /** Ordered sub-actions, used where the guide numbers work inside a step. */
  readonly substeps?: readonly string[];
  readonly expect: readonly string[];
  readonly stopIf: readonly string[];
  readonly recovery: RecoveryRoute;
  /** True when the frozen 2026-07-26 readback already blocks this step. */
  readonly blocked: boolean;
}

export interface Prerequisite {
  readonly id: number;
  readonly text: string;
}

export interface ScheduleRow {
  readonly time: string;
  readonly operation: string;
  readonly exit: string;
}

export interface MatrixRow {
  readonly condition: string;
  readonly action: string;
}

export interface BlockKind {
  readonly kind: string;
  readonly meaning: string;
  /** Goal cards may only block on `dependency` and `needs_input`. */
  readonly goalCardAllowed: boolean;
}

export interface StateMeaning {
  readonly state: string;
  readonly meaning: string;
}

export interface DoneDefinition {
  readonly id: 'plan' | 'demand' | 'revenue';
  readonly label: string;
  readonly detail: string;
}

export interface WalkthroughSpec {
  readonly verdict: string;
  readonly scope: string;
  readonly target: string;
  readonly setup: readonly string[];
  readonly questions: readonly string[];
  readonly passes: readonly string[];
  readonly limit: string;
}
