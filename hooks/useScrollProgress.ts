'use client';

import { useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';

// ─── Page-level scroll progress ──────────────────────────────────────────────

interface UseScrollProgressReturn {
  /** Raw scroll progress 0→1 across the entire page */
  scrollYProgress: MotionValue<number>;
  /** Raw scroll Y in pixels */
  scrollY: MotionValue<number>;
  /** Spring-smoothed progress — use for scroll bars, indicators */
  smoothProgress: MotionValue<number>;
}

/**
 * Tracks scroll progress for the entire page.
 * Returns both raw and spring-smoothed values for flexibility.
 *
 * @example
 * const { scrollYProgress } = useScrollProgress();
 * // Use in a progress bar: <motion.div style={{ scaleX: scrollYProgress }} />
 */
export function useScrollProgress(): UseScrollProgressReturn {
  const { scrollYProgress, scrollY } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return { scrollYProgress, scrollY, smoothProgress };
}

// ─── Element-level scroll progress ───────────────────────────────────────────

interface UseElementScrollReturn {
  /** Ref to attach to the target element */
  ref: React.RefObject<HTMLElement | null>;
  /** Progress 0→1 as element enters/exits the viewport */
  scrollYProgress: MotionValue<number>;
  /** Spring-smoothed element progress */
  smoothProgress: MotionValue<number>;
}

/**
 * Tracks scroll progress relative to a specific element.
 * Progress goes 0→1 as the element scrolls through the viewport.
 *
 * @example
 * const { ref, scrollYProgress } = useElementScroll();
 * return <motion.div ref={ref} style={{ opacity: scrollYProgress }} />;
 */
export function useElementScroll(): UseElementScrollReturn {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  return { ref, scrollYProgress, smoothProgress };
}

// ─── Parallax helper ─────────────────────────────────────────────────────────

/**
 * Returns a MotionValue that translates between two Y values
 * as the page scrolls from 0% to 100%.
 *
 * @example
 * const y = useParallax(0, -80); // element moves up 80px as you scroll
 */
export function useParallax(fromY: number, toY: number): MotionValue<number> {
  const { scrollYProgress } = useScroll();
  return useTransform(scrollYProgress, [0, 1], [fromY, toY]);
}
