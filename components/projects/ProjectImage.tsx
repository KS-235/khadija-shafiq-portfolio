import Image from 'next/image';
import { Badge } from '@/components/ui';
import { cn } from '@/lib/utils';
import { STATUS_BADGE_VARIANT, STATUS_LABELS, getCategoryLabel, getProjectVisual } from './constants';
import { ProjectPreviewOverlay } from './ProjectPreviewOverlay';
import type { Project } from '@/types';

interface ProjectImageProps {
  project: Project;
  className?: string;
  sizes: string;
  priority?: boolean;
}

/**
 * Project cover: renders `project.image` via `next/image` (lazy by
 * default) when set, otherwise the project's hand-picked icon + gradient
 * placeholder (`getProjectVisual`) so the grid never looks generic before
 * real screenshots exist. Always carries the category + status badges and
 * the hover preview overlay. Shared by `ProjectCard` and
 * `FeaturedProjectCard` — must be rendered inside an ancestor with
 * `className="group"` for the zoom and overlay-reveal effects to activate.
 */
export function ProjectImage({ project, className, sizes, priority = false }: ProjectImageProps) {
  const visual = getProjectVisual(project);
  const Icon = visual.icon;

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {project.image ? (
        <Image
          src={project.image}
          alt={`Preview screenshot of the ${project.title} project`}
          fill
          loading={priority ? undefined : 'lazy'}
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          className={cn(
            'relative flex h-full w-full items-center justify-center bg-secondary',
            'bg-gradient-to-br transition-transform duration-700 ease-out group-hover:scale-105',
            visual.gradient
          )}
          role="img"
          aria-label={`${project.title} — preview placeholder`}
        >
          {/* Holographic grid, matching the Hero/About visual language */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
              maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            }}
            aria-hidden="true"
          />
          <Icon className="h-16 w-16 text-white/25" strokeWidth={1} aria-hidden="true" />
        </div>
      )}

      {/* Gradient overlay for legibility, deepens slightly on hover */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/5 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* Category + status, overlaid on the cover */}
      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
        <Badge variant="default" size="sm" className="border-white/10 bg-black/40 text-text/90 backdrop-blur-md">
          {getCategoryLabel(project)}
        </Badge>
        <Badge variant={STATUS_BADGE_VARIANT[project.status]} dot size="sm" className="backdrop-blur-md">
          {STATUS_LABELS[project.status]}
        </Badge>
      </div>

      <ProjectPreviewOverlay project={project} />
    </div>
  );
}
