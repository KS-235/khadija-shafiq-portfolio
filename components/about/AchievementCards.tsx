'use client';

import { motion } from 'framer-motion';
import type { ComponentType } from 'react';
import { Award, BrainCircuit, Microscope, Rocket, Trophy } from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui';
import { cn } from '@/lib/utils';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';
import type { Achievement } from '@/types';

const ACHIEVEMENT_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  trophy: Trophy,
  award: Award,
  brain: BrainCircuit,
  research: Microscope,
  growth: Rocket,
};

interface AchievementCardsProps {
  items: Achievement[];
}

/**
 * Grid of glass achievement cards. Reuses the shared `Card` primitive
 * (`variant="glass"`, `hoverable`) so the lift + glow-border hover
 * interaction stays consistent with every other card in the app. If the
 * list has an odd count, the trailing card spans both columns instead of
 * leaving an awkward gap.
 */
export function AchievementCards({ items }: AchievementCardsProps) {
  const isOdd = items.length % 2 !== 0;

  return (
    <div className="w-full">
      <h3 className="mb-6 text-center font-heading text-xs font-semibold uppercase tracking-widest text-muted lg:text-left">
        Achievements &amp; Recognition
      </h3>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {items.map((item, i) => {
          const Icon = ACHIEVEMENT_ICONS[item.icon] ?? Trophy;
          const isLast = i === items.length - 1;

          return (
            <motion.li
              key={item.id}
              variants={staggerItem}
              className={cn(isOdd && isLast && 'sm:col-span-2')}
            >
              <Card variant="glass" hoverable padding="lg" className="card-shine h-full text-left">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <CardTitle className="mt-4 text-base">{item.title}</CardTitle>
                <CardDescription className="mt-1.5">{item.description}</CardDescription>
              </Card>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
