'use client';

import { useEffect, useRef, type CSSProperties, type RefObject } from 'react';
import { usePrefersReducedMotion } from '@/hooks';

interface MouseGlowProps {
  /** Element whose bounds the glow tracks the pointer within */
  targetRef: RefObject<HTMLElement | null>;
}

/**
 * Soft radial spotlight that follows the pointer inside `targetRef`.
 * Position is written straight to a CSS custom property via a ref
 * (throttled to one update per animation frame) so the glow tracks the
 * cursor without triggering React re-renders on every mouse move.
 *
 * Skipped entirely when the user prefers reduced motion.
 */
export function MouseGlow({ targetRef }: MouseGlowProps) {
  const glowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = targetRef.current;
    const glow = glowRef.current;
    if (prefersReducedMotion || !container || !glow) return;

    let frame = 0;

    function handlePointerMove(e: PointerEvent): void {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const rect = container!.getBoundingClientRect();
        glow!.style.setProperty('--x', `${e.clientX - rect.left}px`);
        glow!.style.setProperty('--y', `${e.clientY - rect.top}px`);
        frame = 0;
      });
    }

    container.addEventListener('pointermove', handlePointerMove);
    return () => {
      container.removeEventListener('pointermove', handlePointerMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetRef, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-raised"
      style={
        {
          '--x': '50%',
          '--y': '35%',
          background:
            'radial-gradient(520px circle at var(--x) var(--y), rgba(99,102,241,0.16), rgba(6,182,212,0.06) 45%, transparent 70%)',
        } as CSSProperties
      }
    />
  );
}
