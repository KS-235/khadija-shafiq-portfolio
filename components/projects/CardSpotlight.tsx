'use client';

import { useEffect, useRef, type CSSProperties, type RefObject } from 'react';
import { usePrefersReducedMotion } from '@/hooks';

interface CardSpotlightProps {
  /** The card element the glow tracks the pointer within — must have `className="group"` */
  targetRef: RefObject<HTMLElement | null>;
}

/**
 * Soft pointer-tracking glow for project cards — the "cursor interaction"
 * micro-effect. Position is written straight to a CSS custom property via
 * a ref (throttled to one update per frame) so it never triggers a React
 * re-render, and visibility is toggled by the parent's `group-hover` in
 * pure CSS rather than state. Same technique as the hero's `MouseGlow`,
 * reimplemented here so this section stays self-contained.
 *
 * Renders nothing under `prefers-reduced-motion`.
 */
export function CardSpotlight({ targetRef }: CardSpotlightProps) {
  const glowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const target = targetRef.current;
    const glow = glowRef.current;
    if (prefersReducedMotion || !target || !glow) return;

    let frame = 0;

    function handlePointerMove(e: PointerEvent): void {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const rect = target!.getBoundingClientRect();
        glow!.style.setProperty('--x', `${e.clientX - rect.left}px`);
        glow!.style.setProperty('--y', `${e.clientY - rect.top}px`);
        frame = 0;
      });
    }

    target.addEventListener('pointermove', handlePointerMove);
    return () => {
      target.removeEventListener('pointermove', handlePointerMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetRef, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-raised rounded-card opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      style={
        {
          '--x': '50%',
          '--y': '50%',
          background:
            'radial-gradient(320px circle at var(--x) var(--y), rgba(99,102,241,0.14), rgba(6,182,212,0.05) 45%, transparent 70%)',
        } as CSSProperties
      }
    />
  );
}
