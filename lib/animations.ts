import type { Variants, Transition } from 'framer-motion';
import { EASING, DURATION } from './constants';

// ─── Shared transitions ──────────────────────────────────────────────────────

export const smoothTransition: Transition = {
  duration: DURATION.smooth,
  ease: EASING.smooth,
};

export const springTransition: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
};

export const snappyTransition: Transition = {
  duration: DURATION.base,
  ease: EASING.snappy,
};

// ─── Fade variants ───────────────────────────────────────────────────────────

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.smooth, ease: EASING.easeOut },
  },
  exit: {
    opacity: 0,
    transition: { duration: DURATION.base, ease: EASING.easeIn },
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.smooth, ease: EASING.smooth },
  },
  exit: {
    opacity: 0,
    y: 16,
    transition: { duration: DURATION.base, ease: EASING.easeIn },
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.smooth, ease: EASING.smooth },
  },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.smooth, ease: EASING.smooth },
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.smooth, ease: EASING.smooth },
  },
};

// ─── Scale variants ──────────────────────────────────────────────────────────

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.smooth, ease: EASING.spring },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    transition: { duration: DURATION.base, ease: EASING.easeIn },
  },
};

export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.smooth, ease: EASING.spring },
  },
};

// ─── Stagger containers ──────────────────────────────────────────────────────

/**
 * Parent container that staggers its children on mount.
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

/**
 * Child item for use inside a staggerContainer.
 */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.smooth, ease: EASING.smooth },
  },
};

export const staggerItemFade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.smooth, ease: EASING.easeOut },
  },
};

// ─── Slide variants ──────────────────────────────────────────────────────────

export const slideUp: Variants = {
  hidden: { y: '100%', opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: DURATION.smooth, ease: EASING.spring },
  },
  exit: {
    y: '100%',
    opacity: 0,
    transition: { duration: DURATION.base, ease: EASING.easeIn },
  },
};

// ─── Blur variants ───────────────────────────────────────────────────────────

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: DURATION.slow, ease: EASING.easeOut },
  },
};

// ─── Draw / SVG ──────────────────────────────────────────────────────────────

export const drawLine: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 1.5, ease: 'easeInOut' }, opacity: { duration: 0.2 } },
  },
};

// ─── Utility: build a viewport config ────────────────────────────────────────

/**
 * Standard viewport settings for scroll-triggered animations.
 */
export const viewportConfig = {
  once: true,
  amount: 0.2,
} as const;

export const viewportEager = {
  once: true,
  amount: 0.05,
} as const;
