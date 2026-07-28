import { Layers } from 'lucide-react';
import { ViewDetailsButton } from './ViewDetailsButton';
import type { Project } from '@/types';

interface ProjectPreviewOverlayProps {
  project: Project;
}

/**
 * Hover-reveal overlay for the project image: a quick description,
 * technology count, and a "View Details" CTA. Shown via the parent
 * card's `group-hover`/`group-focus-within` (plain CSS transition, same
 * convention as the rest of the design system's hover states) rather than
 * Framer Motion — there's no enter/exit choreography here, just an
 * opacity fade.
 */
export function ProjectPreviewOverlay({ project }: ProjectPreviewOverlayProps) {
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-background/95 via-background/50 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
      <p className="mb-2 line-clamp-2 text-sm text-text/90">{project.description}</p>
      <div className="mb-3 flex items-center gap-1.5 text-xs font-medium text-accent">
        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
        {project.tags.length} Technologies
      </div>
      <div className="pointer-events-auto w-fit">
        <ViewDetailsButton href={project.caseStudy} size="sm" />
      </div>
    </div>
  );
}
