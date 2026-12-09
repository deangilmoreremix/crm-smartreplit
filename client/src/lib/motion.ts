/**
 * SmartCRM motion tokens — the single source of truth for animation timing.
 * Mirrors the --motion-* CSS variables in index.css. Durations are in seconds
 * (framer-motion) and `ms` (GSAP/CSS helpers).
 *
 * Rules: animate transform + opacity only; keep app interactions <= 300ms;
 * long storytelling timings are reserved for public landing pages.
 */
import type { Transition, Variants } from 'framer-motion';

export const duration = {
  press: 0.12,
  hover: 0.18,
  dropdown: 0.18,
  modal: 0.22,
  drawer: 0.26,
  page: 0.2,
  card: 0.3,
  story: 0.7,
} as const;

/** cubic-bezier easings (framer-motion accepts 4-tuples). */
export const ease = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
  standard: [0.2, 0, 0, 1],
} as const;

export const transition = {
  page: { duration: duration.page, ease: ease.out } satisfies Transition,
  card: { duration: duration.card, ease: ease.out } satisfies Transition,
} as const;

/** Opacity-only route enter. No transform, so fixed/sticky descendants are unaffected. */
export const pageVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: transition.page },
};

/** Small stagger for dashboard-style card grids (not for table rows). */
export const staggerContainer: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.05 } },
};

export const cardEnter: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: transition.card },
};
