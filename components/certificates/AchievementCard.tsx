'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { CardSpotlight } from '@/components/projects/CardSpotlight';
import { getMilestoneIcon } from './constants';
import { cn } from '@/lib/utils';
import type { Achievement } from '@/types';

/** Cycles through the app's existing three-colour theme — no new palette. */
const ACCENTS = [
  { glow: 'bg-primary', ring: 'border-primary/30', text: 'text-primary' },
  { glow: 'bg-accent', ring: 'border-accent/30', text: 'text-accent' },
  { glow: 'bg-highlight', ring: 'border-highlight/30', text: 'text-highlight' },
] as const;

interface AchievementCardProps {
  achievement: Achievement;
  /** Position within the row — picks which theme colour this card cycles to */
  index?: number;
  className?: string;
}

/**
 * Premium spotlight card for a single milestone — the same visual language
 * as `FeaturedSkillCard` (pulsing tinted glow behind the icon, pointer-glow
 * via `CardSpotlight`) applied to `Achievement` data, so credentials/awards
 * read as a showcase rather than a plain list.
 */
export function AchievementCard({ achievement, index = 0, className }: AchievementCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = getMilestoneIcon(achievement.icon);
  const accent = ACCENTS[index % ACCENTS.length];

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'glass group relative flex h-full flex-col items-center gap-3 overflow-hidden rounded-card px-6 py-8 text-center',
        className
      )}
    >
      <CardSpotlight targetRef={cardRef} />

      <div className="relative flex h-16 w-16 items-center justify-center">
        <div
          aria-hidden="true"
          className={cn(
            'animate-pulse-glow absolute inset-0 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-70',
            accent.glow
          )}
        />
        <div
          className={cn(
            'relative flex h-14 w-14 items-center justify-center rounded-2xl border bg-background/60 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3',
            accent.ring
          )}
        >
          <Icon className={cn('h-7 w-7', accent.text)} aria-hidden="true" />
        </div>
      </div>

      <h4 className="font-heading text-sm font-semibold text-text sm:text-base">
        {achievement.title}
      </h4>
      <p className="text-xs leading-relaxed text-muted sm:text-sm">{achievement.description}</p>
    </motion.div>
  );
}
