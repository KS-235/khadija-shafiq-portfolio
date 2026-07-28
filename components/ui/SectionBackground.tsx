'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface BackgroundBlob {
  /** Position/size/colour utility classes, e.g. "left-[-10%] top-[10%] h-[360px] w-[360px] bg-accent/10" */
  className: string;
  duration: number;
  x: number[];
  y: number[];
}

interface SectionBackgroundProps {
  blobs: BackgroundBlob[];
  meshOpacity?: number;
  noiseOpacity?: number;
  className?: string;
}

/**
 * Shared "mesh + drifting glow-orb blobs + noise + vignette" backdrop used
 * by every section below the hero (About, Skills, Certifications,
 * Engineering, Contact, Projects). Each section previously reimplemented
 * this exact structure with only its blob colours/positions differing —
 * this is the single source of truth now; a section's own `XBackground.tsx`
 * is just this component called with its blob config, so every existing
 * import path (`./AboutBackground`, `./SkillsBackground`, …) still works
 * unchanged. The hero's `AnimatedBackground` stays separate — it has an
 * extra rotating conic layer and depth grid this simpler recipe doesn't.
 */
export function SectionBackground({
  blobs,
  meshOpacity = 50,
  noiseOpacity = 60,
  className,
}: SectionBackgroundProps) {
  return (
    <div
      className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-mesh" style={{ opacity: meshOpacity / 100 }} />

      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className={cn('glow-orb', blob.className)}
          animate={{ x: blob.x, y: blob.y }}
          transition={{ duration: blob.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div className="noise absolute inset-0" style={{ opacity: noiseOpacity / 100 }} />

      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
    </div>
  );
}
