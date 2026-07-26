import type { Step } from './types';
import { STEPS_1 } from './steps-1';
import { STEPS_2 } from './steps-2';
import { BOARD } from './steps-common';

/**
 * The ten-step run path, preserved from the operator guide. Split across
 * steps-1 and steps-2 to keep each source file within the 200-line limit;
 * this barrel is the single import site for pages and tests.
 *
 * Each step answers: where am I, what do I do, what should happen, when do I
 * stop, and where do I go when I stop.
 */
export const STEPS: readonly Step[] = [...STEPS_1, ...STEPS_2];

export { BOARD };
