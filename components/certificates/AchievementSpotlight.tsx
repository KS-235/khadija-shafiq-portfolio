'use client';

import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';
import { AchievementCard } from './AchievementCard';
import type { Achievement } from '@/types';

interface AchievementSpotlightProps {
  items: Achievement[];
}

/**
 * Achievement showcase row — a separate, higher-emphasis area from the
 * certificate grid above it. Each `Achievement` renders as a spotlight
 * `AchievementCard`; the whole row reveals with the same stagger timing
 * used throughout the site.
 */
export function AchievementSpotlight({ items }: AchievementSpotlightProps) {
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
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        {items.map((achievement, index) => (
          <motion.li key={achievement.id} variants={staggerItem}>
            <AchievementCard achievement={achievement} index={index} />
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
