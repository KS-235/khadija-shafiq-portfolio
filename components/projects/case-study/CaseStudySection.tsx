'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui';
import { blurIn, viewportConfig } from '@/lib/animations';
import { cn } from '@/lib/utils';

interface CaseStudySectionProps {
  /** Small eyebrow label, e.g. "The Challenge" */
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Shared heading treatment for every case-study section (Overview, Tech
 * Stack, Architecture, …) — an eyebrow badge, a heading that blurs/fades in
 * once scrolled into view, then the section's own content. Keeps the rhythm
 * of the page consistent without every section re-implementing the same
 * three lines of markup.
 */
export function CaseStudySection({ label, title, children, className }: CaseStudySectionProps) {
  return (
    <section className={cn('py-10 sm:py-14', className)}>
      <motion.div
        variants={blurIn}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="mb-8 flex flex-col gap-3 sm:mb-10"
      >
        <Badge variant="primary" dot size="sm" className="w-fit">
          {label}
        </Badge>
        <h2 className="font-heading text-2xl font-bold tracking-tight text-text sm:text-3xl">{title}</h2>
      </motion.div>

      {children}
    </section>
  );
}
