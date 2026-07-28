'use client';

import { motion } from 'framer-motion';
import { Card, CardTitle, CardDescription } from '@/components/ui';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';
import { getPrincipleIcon } from './constants';
import type { Achievement } from '@/types';

interface EngineeringPrinciplesProps {
  items: Achievement[];
}

/**
 * Engineering principles as plain glass cards — the same recipe as About's
 * `AchievementCards` (icon in a tinted circle, title, description, `Card
 * variant="glass" hoverable card-shine`), applied to a different icon set
 * so this section's philosophy reads with the site's established "glass
 * card grid" language rather than a new one.
 */
export function EngineeringPrinciples({ items }: EngineeringPrinciplesProps) {
  return (
    <div className="w-full">
      <h3 className="mb-6 text-center font-heading text-xs font-semibold uppercase tracking-widest text-muted lg:text-left">
        Engineering Principles
      </h3>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {items.map((principle) => {
          const Icon = getPrincipleIcon(principle.icon);

          return (
            <motion.li key={principle.id} variants={staggerItem}>
              <Card variant="glass" hoverable padding="lg" className="card-shine h-full text-left">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <CardTitle className="mt-4 text-base">{principle.title}</CardTitle>
                <CardDescription className="mt-1.5">{principle.description}</CardDescription>
              </Card>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
