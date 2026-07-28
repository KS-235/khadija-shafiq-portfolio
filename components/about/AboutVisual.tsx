'use client';

import { useRef, type MouseEvent } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sparkles, UserRound } from 'lucide-react';
import { personalInfo } from '@/data';

interface FloatingBadge {
  label: string;
  position: string;
  floatDelay: number;
}

const FLOATING_BADGES: FloatingBadge[] = [
  { label: 'AI Engineer', position: '-left-4 top-10 sm:-left-6', floatDelay: 0 },
  { label: 'Open to Work', position: '-right-3 bottom-14 sm:-right-5', floatDelay: 0.6 },
];

/**
 * Left-column centerpiece for the About section: a glass-framed portrait
 * placeholder that mirrors the hero visual's materials (glass, noise,
 * border-gradient, ambient glow) so the two sections read as one system.
 *
 * Renders `personalInfo.avatar` via `next/image` (lazy-loaded) when set;
 * otherwise falls back to a soft gradient silhouette so the layout looks
 * intentional before a real photo is added. Tilts gently toward the
 * pointer for a lightweight 3D feel, matching `HeroVisual`.
 */
export function AboutVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 150,
    damping: 20,
  });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>): void {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave(): void {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px]"
      style={{ perspective: 1200 }}
    >
      {/* Ambient glow behind the frame */}
      <div
        className="glow-orb absolute inset-0 -z-10 bg-full-gradient opacity-25 animate-pulse-glow"
        aria-hidden="true"
      />

      <motion.div
        style={{ rotateX, rotateY }}
        className="relative [transform-style:preserve-3d]"
      >
        {/* Glass frame */}
        <div className="border-gradient noise relative aspect-[4/5] overflow-hidden rounded-card border border-white/10 bg-white/[0.03] shadow-luxury backdrop-blur-2xl">
          {personalInfo.avatar ? (
            <Image
              src={personalInfo.avatar}
              alt={`Portrait of ${personalInfo.name}`}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 420px, (min-width: 640px) 380px, 320px"
              className="object-cover"
            />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center bg-full-gradient/10">
              {/* Holographic grid, matching HeroVisual's core */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                  maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
                  WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
                }}
              />
              <UserRound
                className="h-24 w-24 text-white/20 sm:h-28 sm:w-28"
                strokeWidth={1}
                aria-hidden="true"
              />
            </div>
          )}

          {/* Grounding shade so floating chips stay legible over any photo */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
        </div>

        {/* Corner accent — pulsing AI spark */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="glass absolute -bottom-4 -right-4 flex h-14 w-14 items-center justify-center rounded-full shadow-glow"
        >
          <Sparkles className="h-5 w-5 text-white/90" aria-hidden="true" />
        </motion.div>

        {/* Floating glass chips */}
        {FLOATING_BADGES.map((badge) => (
          <motion.div
            key={badge.label}
            className={`glass absolute ${badge.position} animate-float rounded-full px-4 py-2 text-xs font-medium text-text/90 shadow-card`}
            style={{ animationDelay: `${badge.floatDelay}s` }}
          >
            {badge.label}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
