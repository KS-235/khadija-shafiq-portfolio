'use client';

import { motion } from 'framer-motion';
import { Lightbulb, Target } from 'lucide-react';
import { Card } from '@/components/ui';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';

interface CaseStudyOverviewProps {
  problemStatement: string;
  solution: string;
}

/**
 * Problem Statement + Solution, side by side on desktop and stacked on
 * mobile — the two glass cards recruiters read first to understand what
 * the project was actually for.
 */
export function CaseStudyOverview({ problemStatement, solution }: CaseStudyOverviewProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="grid grid-cols-1 gap-6 lg:grid-cols-2"
    >
      <motion.div variants={staggerItem}>
        <Card variant="glass" padding="lg" className="card-shine h-full">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
            <Target className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-heading text-lg font-semibold text-text">The Problem</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{problemStatement}</p>
        </Card>
      </motion.div>

      <motion.div variants={staggerItem}>
        <Card variant="glass" padding="lg" className="card-shine h-full">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Lightbulb className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-heading text-lg font-semibold text-text">The Solution</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{solution}</p>
        </Card>
      </motion.div>
    </motion.div>
  );
}
