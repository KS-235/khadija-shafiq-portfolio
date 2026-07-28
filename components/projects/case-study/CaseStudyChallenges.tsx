'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, CircleCheck } from 'lucide-react';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';
import type { ProjectChallenge } from '@/types';

interface CaseStudyChallengesProps {
  challenges: ProjectChallenge[];
}

/**
 * Challenge → Solution pairs, one card per obstacle. Each card is split
 * into a problem half (amber) and a resolution half (emerald) so the
 * "here's what went wrong, here's how I fixed it" narrative reads at a
 * glance without needing to parse paragraphs.
 */
export function CaseStudyChallenges({ challenges }: CaseStudyChallengesProps) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="flex flex-col gap-5"
    >
      {challenges.map((challenge) => (
        <motion.li
          key={challenge.title}
          variants={staggerItem}
          className="glass card-shine overflow-hidden rounded-card"
        >
          <div className="border-b border-border p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <h3 className="font-heading text-base font-semibold text-text">{challenge.title}</h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">{challenge.description}</p>
          </div>
          <div className="bg-emerald-500/[0.04] p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <CircleCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <h4 className="text-sm font-semibold uppercase tracking-wide text-emerald-400">Solution</h4>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-text/90 sm:text-base">{challenge.solution}</p>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}
