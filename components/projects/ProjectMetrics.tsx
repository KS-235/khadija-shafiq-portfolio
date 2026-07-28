import type { ComponentType } from 'react';
import { Bot, CheckCircle2, Clock, Gauge, Layers } from 'lucide-react';
import { STATUS_LABELS } from './constants';
import { capitalize, cn } from '@/lib/utils';
import type { Project } from '@/types';

interface MetricItem {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}

function buildMetrics(project: Project): MetricItem[] {
  const metrics: MetricItem[] = [];

  if (project.duration) {
    metrics.push({ icon: Clock, label: 'Development Time', value: project.duration });
  }
  if (project.complexity) {
    metrics.push({ icon: Gauge, label: 'Complexity', value: capitalize(project.complexity) });
  }
  metrics.push({ icon: Layers, label: 'Technologies', value: String(project.tags.length) });
  if (project.aiModels?.length) {
    metrics.push({ icon: Bot, label: 'AI Models', value: String(project.aiModels.length) });
  }
  metrics.push({ icon: CheckCircle2, label: 'Status', value: STATUS_LABELS[project.status] });

  return metrics;
}

interface ProjectMetricsProps {
  project: Project;
  className?: string;
}

/**
 * Elegant icon + label + value metric row — development time, complexity,
 * technology count, AI model count (when relevant), and status. Metrics
 * with no underlying data (e.g. no `duration`) are simply omitted rather
 * than shown empty.
 */
export function ProjectMetrics({ project, className }: ProjectMetricsProps) {
  const metrics = buildMetrics(project);

  return (
    <dl className={cn('grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3', className)}>
      {metrics.map((metric) => (
        <div key={metric.label} className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <metric.icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <dt className="text-2xs uppercase tracking-wide text-muted">{metric.label}</dt>
            <dd className="truncate text-sm font-semibold text-text">{metric.value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
