'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui';
import { fadeUp } from '@/lib/animations';
import { EASING } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { CardSpotlight } from './CardSpotlight';
import { ProjectImage } from './ProjectImage';
import { ProjectMeta } from './ProjectMeta';
import { ProjectMetrics } from './ProjectMetrics';
import { TechStackChip } from './TechStackChip';
import { ViewDetailsButton } from './ViewDetailsButton';
import { getProjectVisual } from './constants';
import type { Project } from '@/types';

interface FeaturedProjectCardProps {
  project: Project;
}

/**
 * The large showcase card for the section's flagship project — big cover,
 * category, title, summary, tech stack, highlights, metrics, and the full
 * GitHub / Live Demo / Case Study button row. Mirrors `ProjectCard`'s
 * glass-card + ambient-glow + spotlight recipe so the two read as one
 * family, just scaled up. Sits outside the grid's own `AnimatePresence`
 * (see `ProjectGrid`) in its own, so it needs an explicit enter/exit
 * transition rather than inheriting one via variant propagation.
 */
export function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const visual = getProjectVisual(project);

  return (
    <motion.div
      layout
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25, ease: EASING.easeIn } }}
      className="group relative"
    >
      {/* Ambient glow — larger than the grid cards', matching this card's scale */}
      <div
        className={cn(
          'glow-orb pointer-events-none absolute -inset-8 -z-10 opacity-0 blur-3xl',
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
        aria-label={`Featured project: ${project.title}`}
        className="card-shine relative grid overflow-hidden lg:grid-cols-[1.15fr_1fr]"
      >
        <CardSpotlight targetRef={cardRef} />

        <ProjectImage
          project={project}
          className="aspect-[16/10] lg:aspect-auto"
          sizes="(min-width: 1024px) 55vw, 100vw"
          priority
        />

        <div className="relative flex flex-col justify-center gap-5 p-6 sm:p-8 lg:p-10">
          <Badge variant="highlight" dot size="sm" className="w-fit">
            Featured Project
          </Badge>

          <h3 className="font-heading text-2xl font-bold tracking-tight text-text sm:text-3xl">
            {project.title}
          </h3>

          <p className="max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            {project.description}
          </p>

          <ProjectMeta project={project} />

          {project.highlights && project.highlights.length > 0 && (
            <ul className="flex flex-col gap-2">
              {project.highlights.slice(0, 3).map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          )}

          <ul className="flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
            {project.tags.map((tag) => (
              <li key={tag}>
                <TechStackChip label={tag} />
              </li>
            ))}
          </ul>

          <ProjectMetrics project={project} className="border-t border-border pt-5" />

          <div className="mt-1 flex flex-wrap items-center gap-3">
            <ViewDetailsButton href={project.caseStudy} label="View Case Study" size="md" />

            {project.github && (
              <Button asChild variant="outline" size="md">
                <a href={project.github} target="_blank" rel="noreferrer noopener" className="group/link">
                  <Github
                    className="h-4 w-4 transition-transform duration-300 group-hover/link:rotate-6"
                    aria-hidden="true"
                  />
                  GitHub
                </a>
              </Button>
            )}
            {project.live && (
              <Button asChild variant="primary" size="md">
                <a href={project.live} target="_blank" rel="noreferrer noopener" className="group/link">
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
    </motion.div>
  );
}
