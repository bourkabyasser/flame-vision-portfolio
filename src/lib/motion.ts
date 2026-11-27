import type { Transition, Variants } from 'framer-motion';

/**
 * Apple-inspired motion design tokens.
 * - Curves prioritize swift departure and long, natural deceleration.
 * - Springs are calibrated for crisp micro-interactions vs. fluid surfaces.
 */
export const EASE = {
  /** Quintic-like Apple deceleration curve for entrances & reveals */
  apple: [0.22, 1, 0.36, 1] as const,
  /** Standard UI state transition curve */
  smooth: [0.25, 0.1, 0.25, 1] as const,
  /** Clean swift exit curve */
  exit: [0.4, 0, 1, 1] as const,
};

export const DURATION = {
  micro: 0.18,
  fast: 0.28,
  base: 0.45,
  slow: 0.65,
} as const;

export const SPRING = {
  /** Tactile buttons, icon pills, switches — immediate, minimal overshoot */
  snappy: { type: 'spring', stiffness: 460, damping: 32, mass: 0.8 } satisfies Transition,
  /** Shared layout indicators & navigation pills */
  pill: { type: 'spring', stiffness: 400, damping: 34, mass: 0.9 } satisfies Transition,
  /** Cards, modals, drawers — smooth weight with controlled settling */
  surface: { type: 'spring', stiffness: 320, damping: 30, mass: 0.95 } satisfies Transition,
  /** Large ambient elements & solar orbs — organic float */
  gentle: { type: 'spring', stiffness: 160, damping: 24, mass: 1.1 } satisfies Transition,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;

/** Shared tactile press props for interactive buttons and pills */
export const TACTILE_TAP = {
  whileTap: { scale: 0.965 },
  transition: SPRING.snappy,
};

export const sectionHeaderReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE.apple },
  },
};

export const staggerGrid: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const gridItemReveal: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DURATION.base, ease: EASE.apple },
  },
};
