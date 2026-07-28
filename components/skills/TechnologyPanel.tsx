'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CATEGORY_META } from './SkillData';
import { SkillCard } from './SkillCard';
import { staggerContainer } from '@/lib/animations';
import type { SkillGroup } from '@/types';

interface TechnologyPanelProps {
  group: SkillGroup;
}

/**
 * Right-hand display panel — swaps its whole contents with a blur/fade/rise
 * transition (`AnimatePresence mode="wait"`, keyed by category) whenever the
 * active category changes, then reveals its own grid of `SkillCard`s with a
 * staggered scale/fade.
 */
export function TechnologyPanel({ group }: TechnologyPanelProps) {
  const meta = CATEGORY_META.find((category) => category.value === group.category);
  const Icon = meta?.icon;

  return (
    <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${group.category}`} className="min-w-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={group.category}
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 flex items-start gap-3">
            {Icon && (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
            )}
            <div>
              <h3 className="font-heading text-lg font-semibold text-text">{group.label}</h3>
              {meta?.description && (
                <p className="mt-0.5 text-sm text-muted">{meta.description}</p>
              )}
            </div>
          </div>

          <motion.ul
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {group.skills.map((skill) => (
              <li key={skill.name}>
                <SkillCard skill={skill} />
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
