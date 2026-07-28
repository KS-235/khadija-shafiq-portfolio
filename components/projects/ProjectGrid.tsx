'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { staggerContainer, viewportConfig } from '@/lib/animations';
import { FeaturedProjectCard } from './FeaturedProjectCard';
import { ProjectCard } from './ProjectCard';
import { ProjectsEmptyState } from './ProjectsEmptyState';
import type { Project } from '@/types';

interface ProjectGridProps {
  /** The flagship project, shown large above the grid — omitted while a filter/search is active */
  featured?: Project;
  /** Every other project (or every match, when `featured` is omitted) */
  projects: Project[];
}

/**
 * Responsive project grid: single column on mobile, two columns from
 * tablet through ultra-wide. The featured card and the grid are each
 * wrapped in their own `AnimatePresence` so that switching category/search
 * only animates the cards that actually enter or leave the result set —
 * everything else just reflows via `layout`, it doesn't replay its
 * entrance animation.
 */
export function ProjectGrid({ featured, projects }: ProjectGridProps) {
  const isEmpty = !featured && projects.length === 0;

  return (
    <div className="flex flex-col gap-10 lg:gap-12">
      <AnimatePresence mode="popLayout">
        {featured && <FeaturedProjectCard key={featured.id} project={featured} />}
      </AnimatePresence>

      {isEmpty ? (
        <ProjectsEmptyState />
      ) : (
        <motion.ul
          layout
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-10 xl:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
