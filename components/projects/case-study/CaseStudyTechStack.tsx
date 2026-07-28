'use client';

import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';
import { getTechIcon } from '../constants';

interface CaseStudyTechStackProps {
  tags: string[];
}

/**
 * Larger, "beautiful animated technology cards" version of the tag chips
 * used on the project cards — one per technology, icon on top, name below,
 * with a lift + glow on hover. Reuses `getTechIcon`'s best-effort lookup
 * so any tag renders sensibly without a matching entry.
 */
export function CaseStudyTechStack({ tags }: CaseStudyTechStackProps) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      aria-label="Technology stack"
    >
      {tags.map((tag) => {
        const Icon = getTechIcon(tag);
        return (
          <motion.li key={tag} variants={staggerItem}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="glass card-shine flex flex-col items-center gap-3 rounded-card px-4 py-6 text-center transition-[border-color,box-shadow] duration-300 hover:border-primary/30 hover:shadow-glow-xs"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-text">{tag}</span>
            </motion.div>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
