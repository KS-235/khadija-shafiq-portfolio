'use client';

import { motion } from 'framer-motion';
import { Lightbulb, Rocket } from 'lucide-react';
import { Card } from '@/components/ui';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';

interface CaseStudyLessonsProps {
  lessonsLearned: string[];
  futureImprovements: string[];
}

/**
 * Two-column close: what I'd tell myself in hindsight (Lessons Learned)
 * next to what's still on the roadmap (Future Improvements) — the two
 * lists that show reflective, forward-looking engineering judgement rather
 * than just "it shipped."
 */
export function CaseStudyLessons({ lessonsLearned, futureImprovements }: CaseStudyLessonsProps) {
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
          <div className="flex items-center gap-2.5">
            <Lightbulb className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <h3 className="font-heading text-base font-semibold text-text">Lessons Learned</h3>
          </div>
          <ul className="mt-4 flex flex-col gap-3">
            {lessonsLearned.map((lesson) => (
              <li key={lesson} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
                {lesson}
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>

      <motion.div variants={staggerItem}>
        <Card variant="glass" padding="lg" className="card-shine h-full">
          <div className="flex items-center gap-2.5">
            <Rocket className="h-4 w-4 text-accent" aria-hidden="true" />
            <h3 className="font-heading text-base font-semibold text-text">Future Improvements</h3>
          </div>
          <ul className="mt-4 flex flex-col gap-3">
            {futureImprovements.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>
    </motion.div>
  );
}
