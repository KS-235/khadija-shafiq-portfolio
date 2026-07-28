'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { CardSpotlight } from '@/components/projects/CardSpotlight';
import { getTechIcon, getTechAccent, LEVEL_META } from './SkillData';
import { cn } from '@/lib/utils';
import type { Skill } from '@/types';

interface FeaturedSkillCardProps {
  skill: Skill;
  className?: string;
}

/**
 * Larger spotlight tile for the handful of technologies called out as
 * "featured" — a pulsing, tech-tinted glow behind the icon (reusing the
 * `pulse-glow` keyframe already defined for the rest of the site) stands in
 * for a badge or ribbon, keeping the emphasis purely visual.
 */
export function FeaturedSkillCard({ skill, className }: FeaturedSkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = getTechIcon(skill.icon);
  const accent = getTechAccent(skill.icon);
  const levelLabel = LEVEL_META[skill.level].label;

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'glass group relative flex flex-col items-center gap-3 overflow-hidden rounded-card px-6 py-8 text-center',
        className
      )}
    >
      <CardSpotlight targetRef={cardRef} />

      <div className="relative flex h-20 w-20 items-center justify-center">
        <div
          aria-hidden="true"
          className="animate-pulse-glow absolute inset-0 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
          style={{ backgroundColor: accent }}
        />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-background/60 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
          <Icon className="h-8 w-8" style={{ color: accent }} aria-hidden="true" />
        </div>
      </div>

      <p className="font-heading text-sm font-semibold text-text sm:text-base">{skill.name}</p>
      <span className="text-2xs font-medium uppercase tracking-wide text-muted">
        {levelLabel}
      </span>
    </motion.div>
  );
}
