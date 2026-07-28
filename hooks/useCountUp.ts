'use client';

import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './useMediaQuery';

interface UseCountUpOptions {
  /** Final value the counter animates to */
  end: number;
  /** Animation duration in seconds */
  duration?: number;
  /** Set true to trigger the count — pair with viewport detection so it fires once */
  start?: boolean;
}

/**
 * Animates a number from 0 to `end` over `duration` seconds using an
 * ease-out curve. Runs exactly once per mount the first time `start`
 * becomes true — flip `start` back to `false` and it will not replay.
 *
 * Jumps straight to `end` under `prefers-reduced-motion`.
 *
 * @example
 * const ref = useRef<HTMLDivElement>(null);
 * const inView = useInView(ref, { once: true });
 * const count = useCountUp({ end: 42, start: inView });
 */
export function useCountUp({ end, duration = 1.6, start = false }: UseCountUpOptions): number {
  const [value, setValue] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!start || hasAnimated.current) return;
    hasAnimated.current = true;

    if (prefersReducedMotion) {
      setValue(end);
      return;
    }

    let frame: number;
    const startTime = performance.now();

    function tick(now: number): void {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setValue(Math.round(eased * end));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, end, duration, prefersReducedMotion]);

  return value;
}
