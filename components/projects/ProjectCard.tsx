'use client';

import { useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import { EASING, DURATION } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { CardSpotlight } from './CardSpotlight';
import { ProjectImage } from './ProjectImage';
import { ProjectMeta } from './ProjectMeta';
import { TechStackChip } from './TechStackChip';
import { ViewDetailsButton } from './ViewDetailsButton';
import { getProjectVisual } from './constants';
import type { Project } from '@/types';

// Local to this card — fade up *and* scale in, on top of the shared
// staggerContainer timing provided by ProjectGrid's parent motion.ul.
// `exit` drives the removal animation when a card leaves the filtered set.
const cardReveal: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DURATION.slow, ease: EASING.smooth },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2, ease: EASING.easeIn },
  },
};

interface ProjectCardProps {
  project: Project;
}

/**
 * A single project card: rounded glass surface, a gradient/icon cover (or
 * a real screenshot once `project.image` is set), category + status
 * badges, animated tech-stack chips, a year/duration/role meta row, and
 * up to three CTAs (View Details is always shown; GitHub/Live Demo only
 * render when the corresponding URL exists on the data). Hover lifts the
 * card, brightens its border, reveals a per-project ambient glow and a
 * pointer-tracking spotlight, and zooms the cover image slightly.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const visual = getProjectVisual(project);

  return (
    <motion.li layout variants={cardReveal} exit="exit" className="group relative list-none">
      {/* Ambient per-project glow — sits outside the card's own clipped bounds */}
      <div
        className={cn(
          'glow-orb pointer-events-none absolute -inset-6 -z-10 opacity-0 blur-3xl',
          'transition-opacity duration-500 group-hover:opacity-100',
          visual.glow
        )}
        aria-hidden="true"
      />

      <Card
        ref={cardRef}
        variant="glass"
        hoverable
        padding="none"
        className="card-shine relative flex h-full flex-col overflow-hidden"
      >
        <CardSpotlight targetRef={cardRef} />

        <ProjectImage
          project={project}
          className="aspect-[16/10] w-full"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />

        {/* ── Content ── */}
        <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
          <div>
            <h3 className="font-heading text-xl font-semibold tracking-tight text-text sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              {project.description}
            </p>
          </div>

          <ProjectMeta project={project} />

          <ul className="flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
            {project.tags.map((tag) => (
              <li key={tag}>
                <TechStackChip label={tag} />
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
            <ViewDetailsButton href={project.caseStudy} size="sm" />

            {project.github && (
              <Button asChild size="sm" variant="outline">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`View source for ${project.title} on GitHub`}
                  className="group/link"
                >
                  <Github
                    className="h-4 w-4 transition-transform duration-300 group-hover/link:rotate-6"
                    aria-hidden="true"
                  />
                  GitHub
                </a>
              </Button>
            )}

            {project.live && (
              <Button asChild size="sm" variant="ghost">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open live demo of ${project.title}`}
                  className="group/link"
                >
                  <ExternalLink
                    className="h-4 w-4 transition-transform duration-300 group-hover/link:rotate-6"
                    aria-hidden="true"
                  />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </div>
      </Card>
    </motion.li>
  );
}
