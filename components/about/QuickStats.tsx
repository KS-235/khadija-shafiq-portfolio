'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { StatCard } from '@/components/ui';
import { staggerContainer } from '@/lib/animations';
import { cn } from '@/lib/utils';
import type { Stat } from '@/types';

interface QuickStatsProps {
  items: Stat[];
  /** Overrides the default `grid-cols-2 sm:grid-cols-4` for a different item count */
  className?: string;
}

/**
 * Animated counter grid. A single `useInView` on the container drives
 * `start` for every card at once — the counters run once when the block
 * first enters the viewport and never replay (`once: true`). Reused as-is
 * by the Engineering section's stats row (6 items) via `className`.
 */
export function QuickStats({ items, className }: QuickStatsProps) {
  const containerRef = useRef<HTMLUListElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.4 });

  return (
    <motion.ul
      ref={containerRef}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={cn('grid grid-cols-2 gap-4 sm:grid-cols-4', className)}
      aria-label="Quick stats"
    >
      {items.map((stat) => (
        <StatCard key={stat.label} stat={stat} start={inView} />
      ))}
    </motion.ul>
  );
}
