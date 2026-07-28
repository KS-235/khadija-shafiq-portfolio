'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';
import { getResultIcon } from './icons';
import type { ProjectResult } from '@/types';

interface CaseStudyResultsProps {
  results: ProjectResult[];
}

/**
 * Elegant outcome stat cards — icon, headline value, label, and an optional
 * one-line description. Values are pre-formatted strings (e.g. "92%",
 * "<1.2s", "-70%") rather than count-up numbers, since case-study metrics
 * span percentages, ratios, and units that don't reduce to a single count.
 */
export function CaseStudyResults({ results }: CaseStudyResultsProps) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      aria-label="Project results"
    >
      {results.map((result) => {
        const Icon = getResultIcon(result.icon);
        return (
          <motion.li key={result.label} variants={staggerItem}>
            <Card
              variant="glass"
              hoverable
              padding="lg"
              className="card-shine flex h-full flex-col items-center gap-2 text-center"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-highlight/10 text-highlight">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="font-heading text-3xl font-bold text-text sm:text-4xl">{result.value}</p>
              <p className="text-xs font-medium uppercase tracking-wide text-muted">{result.label}</p>
              {result.description && (
                <p className="mt-1 text-sm leading-relaxed text-muted">{result.description}</p>
              )}
            </Card>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
