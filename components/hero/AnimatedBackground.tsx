'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useIsTouch } from '@/hooks';

interface Blob {
  className: string;
  duration: number;
  x: number[];
  y: number[];
}

const BLOBS: Blob[] = [
  {
    className: 'left-[-12%] top-[-15%] h-[420px] w-[420px] bg-primary/30',
    duration: 16,
    x: [0, 50, -20, 0],
    y: [0, -30, 25, 0],
  },
  {
    className: 'right-[-15%] top-[5%] h-[480px] w-[480px] bg-accent/20',
    duration: 20,
    x: [0, -40, 25, 0],
    y: [0, 40, -20, 0],
  },
  {
    className: 'bottom-[-20%] left-[15%] h-[440px] w-[440px] bg-highlight/20',
    duration: 22,
    x: [0, 35, -45, 0],
    y: [0, -25, 30, 0],
  },
];

/**
 * Layered hero backdrop: static mesh gradient, a slowly rotating conic
 * wash (the "animated mesh"), organically drifting blurred blobs, a
 * faint depth grid, and a noise texture on top. All transform-based
 * motion is auto-neutralised for `prefers-reduced-motion` via the
 * app-level `MotionConfig` in `app/providers.tsx`.
 */
export function AnimatedBackground() {
  // Touch devices skip the perpetual rotate/drift animations — the rotating
  // conic wash covers the whole hero and the blobs use `filter: blur()`,
  // both of which force a recomposite every frame and are the main source
  // of scroll jank on phones. Rendered static instead of unmounted, so the
  // ambient glow still shows.
  const isTouch = useIsTouch();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base mesh gradient (static) */}
      <div className="absolute inset-0 bg-mesh" />

      {/* Animated mesh — slow rotating conic wash */}
      <motion.div
        className="absolute inset-[-25%] opacity-40"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 50%, rgba(79,70,229,0.12), rgba(6,182,212,0.08), rgba(168,85,247,0.1), rgba(79,70,229,0.12))',
        }}
        animate={isTouch ? undefined : { rotate: 360 }}
        transition={isTouch ? undefined : { duration: 60, repeat: Infinity, ease: 'linear' }}
      />

      {/* Floating blurred blobs */}
      {BLOBS.map((blob, i) => (
        <motion.div
          key={i}
          className={cn('glow-orb', blob.className)}
          animate={isTouch ? undefined : { x: blob.x, y: blob.y }}
          transition={isTouch ? undefined : { duration: blob.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Depth grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 85%)',
        }}
      />

      {/* Grain texture */}
      <div className="noise absolute inset-0" />

      {/* Vignette — grounds the section into what follows */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}
