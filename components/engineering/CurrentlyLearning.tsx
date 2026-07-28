'use client';

import { motion } from 'framer-motion';
import { Card, CardTitle, CardDescription, Badge } from '@/components/ui';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';
import { getLearningIcon } from './constants';
import type { Achievement } from '@/types';

interface CurrentlyLearningProps {
  items: Achievement[];
}

/**
 * "Currently Learning" — the same glass-card grid as `EngineeringPrinciples`,
 * differentiated with a reused `Badge` ("Learning") in the corner rather
 * than a new card treatment.
 */
export function CurrentlyLearning({ items }: CurrentlyLearningProps) {
  return (
    <div className="w-full">
      <h3 className="mb-6 text-center font-heading text-xs font-semibold uppercase tracking-widest text-muted lg:text-left">
        Currently Learning
      </h3>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3"
      >
        {items.map((topic) => {
          const Icon = getLearningIcon(topic.icon);

          return (
            <motion.li key={topic.id} variants={staggerItem}>
              <Card variant="glass" hoverable padding="lg" className="card-shine h-full text-left">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge variant="accent" size="sm" dot>
                    Learning
                  </Badge>
                </div>
                <CardTitle className="mt-4 text-base">{topic.title}</CardTitle>
                <CardDescription className="mt-1.5">{topic.description}</CardDescription>
              </Card>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
