'use client';

import { motion } from 'framer-motion';
import { SkillCard } from '@/components/skills';
import { skills } from '@/data';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';

/**
 * The languages/frameworks called out for the dashboard's technology
 * distribution — a subset of the same `skills` data the Skills section
 * uses, so there's no second technology dataset to keep in sync.
 */
const DISTRIBUTION_NAMES = ['Python', 'TypeScript', 'C++', 'React', 'Next.js', 'FastAPI', 'Django'];

/**
 * "Technology Distribution" — elegant language cards instead of a chart.
 * Reuses `SkillCard` (`variant="projects"`) against the existing `skills`
 * data: the same icon, hover glow, and layout as the Skills section, just
 * framed by project count + primary use rather than proficiency tier.
 */
export function TechDistributionGrid() {
  const items = DISTRIBUTION_NAMES.map((name) => skills.find((skill) => skill.name === name)).filter(
    (skill): skill is NonNullable<typeof skill> => Boolean(skill)
  );

  if (items.length === 0) return null;

  return (
    <div className="w-full">
      <h3 className="mb-6 text-center font-heading text-xs font-semibold uppercase tracking-widest text-muted lg:text-left">
        Technology Distribution
      </h3>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {items.map((skill) => (
          <motion.li key={skill.name} variants={staggerItem}>
            <SkillCard skill={skill} variant="projects" />
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
