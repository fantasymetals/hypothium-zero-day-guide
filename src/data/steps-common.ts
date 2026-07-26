import type { RecoveryRoute } from './types';

/** The one isolated board this plan is allowed to touch. */
export const BOARD = 'hypothium-zero-day-2026-07-26';

/** Board-scoped Kanban command prefix; every board command names the board. */
export const K = `hermes -p hypothium kanban --board ${BOARD}`;

/** Recovery destinations shared across steps. */
export const TROUBLE: RecoveryRoute = { label: 'Troubleshooting matrix', href: '/troubleshooting/' };
export const STATUS: RecoveryRoute = { label: 'Status meanings', href: '/status/' };
export const PROOF: RecoveryRoute = { label: 'What done means', href: '/' };
