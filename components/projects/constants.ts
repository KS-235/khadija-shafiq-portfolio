import type { ComponentType } from 'react';
import {
  AppWindow,
  Atom,
  BarChart3,
  BrainCircuit,
  Bot,
  Brain,
  Cloud,
  Code2,
  Component,
  CreditCard,
  Database,
  FileCode,
  FlaskConical,
  Globe,
  Globe2,
  Layers,
  Palette,
  PlaneTakeoff,
  Radio,
  Server,
  ShoppingCart,
  Sparkles,
} from 'lucide-react';
import type { BadgeVariant } from '@/types/components';
import type { Project, ProjectCategory, ProjectStatus } from '@/types';

type IconComponent = ComponentType<{ className?: string; strokeWidth?: number }>;

// ─── Categories ───────────────────────────────────────────────────────────────
// Generic, per-enum labels — used by the filter pills and as the fallback
// category badge on any project that doesn't have a more specific label
// in `CATEGORY_LABEL_BY_ID` below.

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ai: 'Artificial Intelligence',
  web: 'Web Development',
  fullstack: 'Full Stack',
  research: 'Research',
  desktop: 'Desktop Applications',
};

/**
 * Card badges show a more specific, human-facing label per project where
 * one makes sense (e.g. "Business Website" reads better than the broad
 * "Web Development" bucket) — keyed by id first, falling back to
 * `CATEGORY_LABELS` so any future project still renders sensibly without
 * needing a card-level change.
 */
export const CATEGORY_LABEL_BY_ID: Record<string, string> = {
  'ai-agent-platform': 'Artificial Intelligence',
  'al-fateh-international-website': 'Business Website',
  'django-ecommerce-platform': 'Web Application',
  'airline-reservation-system': 'Desktop Application',
};

export const CATEGORY_ICONS: Record<ProjectCategory, IconComponent> = {
  ai: Bot,
  web: Globe,
  fullstack: Layers,
  research: FlaskConical,
  desktop: AppWindow,
};

export interface CategoryFilterOption {
  value: ProjectCategory | 'all';
  label: string;
  icon: IconComponent;
}

/** Drives the "All / Artificial Intelligence / Web Development / …" filter pills, in display order */
export const CATEGORY_FILTERS: CategoryFilterOption[] = [
  { value: 'all', label: 'All', icon: Sparkles },
  { value: 'ai', label: CATEGORY_LABELS.ai, icon: CATEGORY_ICONS.ai },
  { value: 'web', label: CATEGORY_LABELS.web, icon: CATEGORY_ICONS.web },
  { value: 'fullstack', label: CATEGORY_LABELS.fullstack, icon: CATEGORY_ICONS.fullstack },
  { value: 'research', label: CATEGORY_LABELS.research, icon: CATEGORY_ICONS.research },
  { value: 'desktop', label: CATEGORY_LABELS.desktop, icon: CATEGORY_ICONS.desktop },
];

// ─── Status ───────────────────────────────────────────────────────────────────

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: 'Completed',
  'in-progress': 'In Progress',
  planned: 'Planned',
};

/** Maps a project status to the existing `Badge` component's colour variants */
export const STATUS_BADGE_VARIANT: Record<ProjectStatus, BadgeVariant> = {
  completed: 'success',
  'in-progress': 'warning',
  planned: 'outline',
};

// ─── Per-project cover art ──────────────────────────────────────────────────
// Until real screenshots exist (`project.image`), each project gets a
// hand-picked icon + gradient + ambient glow instead of a generic
// placeholder, so the grid still feels intentional. Unlisted ids (future
// projects) fall back to DEFAULT_VISUAL.

export interface ProjectVisual {
  icon: IconComponent;
  /** Tailwind gradient stops for the placeholder cover */
  gradient: string;
  /** Ambient glow colour behind the card, shown on hover */
  glow: string;
}

export const PROJECT_VISUALS: Record<string, ProjectVisual> = {
  'ai-agent-platform': {
    icon: BrainCircuit,
    gradient: 'from-primary/50 via-accent/25 to-transparent',
    glow: 'bg-primary/30',
  },
  'al-fateh-international-website': {
    icon: Globe2,
    gradient: 'from-accent/50 via-highlight/20 to-transparent',
    glow: 'bg-accent/30',
  },
  'django-ecommerce-platform': {
    icon: ShoppingCart,
    gradient: 'from-highlight/50 via-primary/20 to-transparent',
    glow: 'bg-highlight/30',
  },
  'airline-reservation-system': {
    icon: PlaneTakeoff,
    gradient: 'from-cyan-400/40 via-emerald-400/15 to-transparent',
    glow: 'bg-cyan-400/25',
  },
};

export const DEFAULT_VISUAL: ProjectVisual = {
  icon: Code2,
  gradient: 'from-primary/40 via-accent/20 to-transparent',
  glow: 'bg-primary/25',
};

export function getProjectVisual(project: Project): ProjectVisual {
  return PROJECT_VISUALS[project.id] ?? DEFAULT_VISUAL;
}

export function getCategoryLabel(project: Project): string {
  return CATEGORY_LABEL_BY_ID[project.id] ?? CATEGORY_LABELS[project.category];
}

// ─── Tech stack chip icons ─────────────────────────────────────────────────────
// Best-effort lookup by exact tag name, falling back to a keyword heuristic
// and finally a generic code icon — new tags never need a matching entry.

const TECH_ICON_MAP: Record<string, IconComponent> = {
  python: Code2,
  typescript: FileCode,
  javascript: FileCode,
  'c++': FileCode,
  'next.js': Component,
  react: Atom,
  django: Server,
  'node.js': Server,
  fastapi: Server,
  bootstrap: Palette,
  tailwind: Palette,
  'tailwind css': Palette,
  openai: Brain,
  'openai api': Brain,
  langchain: Brain,
  'hugging face': Brain,
  pytorch: Brain,
  'vector db': Database,
  postgresql: Database,
  mysql: Database,
  sqlite: Database,
  prisma: Database,
  stripe: CreditCard,
  websockets: Radio,
  recharts: BarChart3,
  seo: BarChart3,
  electron: AppWindow,
  aws: Cloud,
  docker: Cloud,
};

export function getTechIcon(label: string): IconComponent {
  const key = label.toLowerCase();
  if (TECH_ICON_MAP[key]) return TECH_ICON_MAP[key];
  if (/gpt|llm|bert|nlp|\bai\b|\bml\b/.test(key)) return Brain;
  if (/db|database|sql/.test(key)) return Database;
  return Code2;
}
