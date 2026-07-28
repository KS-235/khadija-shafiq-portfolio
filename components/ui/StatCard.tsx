'use client';

import { motion } from 'framer-motion';
import { Card } from './Card';
import { useCountUp } from '@/hooks';
import { staggerItem } from '@/lib/animations';
import type { Stat } from '@/types';

export interface StatCardProps {
  stat: Stat;
  /** Flip to `true` once, when the stat enters the viewport, to trigger the count-up */
  start: boolean;
}

/**
 * Single animated statistic tile — a glass card with a count-up number and
 * label. Shared by every section that shows a stat row (About's
 * `QuickStats`, the Certifications section's stats grid, ...) so the
 * counter behaviour and card treatment never drift between sections.
 *
 * @example
 * <ul>
 *   {stats.map((stat) => <StatCard key={stat.label} stat={stat} start={inView} />)}
 * </ul>
 */
export function StatCard({ stat, start }: StatCardProps) {
  const numericValue =
    typeof stat.value === 'number' ? stat.value : parseInt(String(stat.value), 10) || 0;
  const count = useCountUp({ end: numericValue, start });

  return (
    <motion.li variants={staggerItem}>
      <Card
        variant="glass"
        hoverable
        padding="md"
        className="flex h-full flex-col items-center justify-center gap-1.5 text-center"
      >
        <p className="font-heading text-3xl font-bold text-text sm:text-4xl" aria-hidden="true">
          {count}
          {stat.suffix}
        </p>
        <p className="text-2xs font-medium uppercase tracking-wide text-muted sm:text-xs">
          {stat.label}
        </p>
        <span className="sr-only">{`${stat.label}: ${stat.value}${stat.suffix ?? ''}`}</span>
      </Card>
    </motion.li>
  );
}
