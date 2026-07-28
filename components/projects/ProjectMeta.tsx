import { Briefcase, CalendarDays, Clock3 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';

interface ProjectMetaProps {
  project: Project;
  className?: string;
}

/**
 * Small elegant meta row — Year / Duration / Role — used under the title
 * on both the featured card and the standard grid cards.
 */
export function ProjectMeta({ project, className }: ProjectMetaProps) {
  const items = [
    { icon: CalendarDays, value: String(project.year) },
    project.duration ? { icon: Clock3, value: project.duration } : null,
    project.role ? { icon: Briefcase, value: project.role } : null,
  ].filter((item): item is { icon: typeof CalendarDays; value: string } => item !== null);

  return (
    <ul className={cn('flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted', className)}>
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-1.5">
          <item.icon className="h-3.5 w-3.5 text-muted/70" aria-hidden="true" />
          {item.value}
        </li>
      ))}
    </ul>
  );
}
