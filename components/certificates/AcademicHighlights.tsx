'use client';

import { motion } from 'framer-motion';
import { Award, CalendarRange, GraduationCap, MapPin } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';
import type { Education } from '@/types';

interface AcademicHighlightsProps {
  items: Education[];
}

/**
 * Academic record as elegant glass cards (one per `Education` entry) rather
 * than a second timeline — `Timeline` (About section) is built around the
 * slimmer `TimelineItem` shape, while `Education` carries richer fields
 * (institution, grade, awards) that read better as a card. Reuses `Card` +
 * `Badge` exactly as everywhere else in the app.
 */
export function AcademicHighlights({ items }: AcademicHighlightsProps) {
  if (items.length === 0) return null;

  return (
    <div className="w-full">
      <h3 className="mb-6 text-center font-heading text-xs font-semibold uppercase tracking-widest text-muted lg:text-left">
        Academic Highlights
      </h3>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="flex flex-col gap-5"
      >
        {items.map((edu) => (
          <motion.li key={edu.id} variants={staggerItem}>
            <Card variant="glass" hoverable padding="lg" className="card-shine">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div>
                    <h4 className="font-heading text-lg font-semibold text-text sm:text-xl">
                      {edu.degree} in {edu.field}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-muted">{edu.institution}</p>

                    <ul className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
                      <li className="flex items-center gap-1.5">
                        <CalendarRange className="h-3.5 w-3.5 text-muted/70" aria-hidden="true" />
                        {edu.startYear} — {edu.current ? 'Present' : (edu.endYear ?? 'Present')}
                      </li>
                      <li className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-muted/70" aria-hidden="true" />
                        {edu.location}
                      </li>
                    </ul>
                  </div>
                </div>

                {edu.grade && (
                  <Badge variant="primary" size="md" className="self-start sm:self-auto">
                    {edu.grade}
                  </Badge>
                )}
              </div>

              {edu.description && (
                <p className="mt-4 text-sm leading-relaxed text-muted">{edu.description}</p>
              )}

              {edu.achievements && edu.achievements.length > 0 && (
                <ul className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                  {edu.achievements.map((achievement) => (
                    <li key={achievement} className="flex items-start gap-2 text-sm text-muted">
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-highlight" aria-hidden="true" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
