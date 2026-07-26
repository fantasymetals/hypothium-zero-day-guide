/** Site-wide metadata and the navigation model. */

export const SITE = {
  title: 'Hypothium Zero-Day Operator Guide',
  shortTitle: 'Zero-Day Guide',
  description:
    'The run path for the Hypothium zero-day revenue launch (PLAN-727): ten steps, stop conditions, status meanings, the day schedule, and the recovery matrix for one solo operator.',
  planId: 'PLAN-727',
  planDate: '2026-07-26',
  board: 'hypothium-zero-day-2026-07-26',
  profile: 'hypothium',
  locale: 'en-US',
} as const;

export interface NavItem {
  readonly href: string;
  readonly label: string;
  /** Short label for the sticky mobile bar. */
  readonly short: string;
}

export interface NavSection {
  readonly heading: string;
  readonly items: readonly NavItem[];
}

export const NAV: readonly NavSection[] = [
  {
    heading: 'Before you start',
    items: [
      { href: '/', label: 'What done means', short: 'Start' },
      { href: '/prerequisites/', label: 'Before you begin', short: 'Prereqs' },
    ],
  },
  {
    heading: 'Run the plan',
    items: [
      { href: '/run/', label: 'The ten steps', short: 'Run' },
      { href: '/schedule/', label: 'Day schedule', short: 'Schedule' },
      { href: '/status/', label: 'Status meanings', short: 'Status' },
    ],
  },
  {
    heading: 'When it stops',
    items: [
      { href: '/troubleshooting/', label: 'Troubleshooting', short: 'Stops' },
      { href: '/acceptance/', label: 'Acceptance test', short: 'Accept' },
    ],
  },
];

/** Flattened nav, used by the mobile bar and by link checks. */
export const NAV_ITEMS: readonly NavItem[] = NAV.flatMap((section) => section.items);
