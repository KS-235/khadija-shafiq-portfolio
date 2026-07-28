import type { ComponentType } from 'react';
import {
  Accessibility,
  Blocks,
  Boxes,
  Cloud,
  Component,
  GitBranch,
  MessageSquareText,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Workflow,
  Zap,
} from 'lucide-react';

type IconComponent = ComponentType<{ className?: string }>;

// ─── Repo language display labels ──────────────────────────────────────────
// `PinnedRepo.language` stores the same lowercase key used by
// TECH_ICON/TECH_ACCENT (components/skills/SkillData.ts) — this just maps
// that key to the human-readable label shown on the language dot.

export const LANGUAGE_LABELS: Record<string, string> = {
  python: 'Python',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  cpp: 'C++',
};

export function getLanguageLabel(key: string): string {
  return LANGUAGE_LABELS[key] ?? key;
}

// ─── Engineering principle icons ───────────────────────────────────────────

export const PRINCIPLE_ICONS: Record<string, IconComponent> = {
  'clean-architecture': Blocks,
  performance: Zap,
  accessibility: Accessibility,
  'reusable-components': Component,
  'scalable-systems': Network,
  testing: TestTube2,
  security: ShieldCheck,
};

export const DEFAULT_PRINCIPLE_ICON: IconComponent = Boxes;

export function getPrincipleIcon(key: string): IconComponent {
  return PRINCIPLE_ICONS[key] ?? DEFAULT_PRINCIPLE_ICON;
}

// ─── Currently-learning icons ───────────────────────────────────────────────

export const LEARNING_ICONS: Record<string, IconComponent> = {
  'ai-agents': Workflow,
  llms: MessageSquareText,
  rag: Search,
  cloud: Cloud,
  devops: GitBranch,
  'advanced-nextjs': Sparkles,
};

export const DEFAULT_LEARNING_ICON: IconComponent = Sparkles;

export function getLearningIcon(key: string): IconComponent {
  return LEARNING_ICONS[key] ?? DEFAULT_LEARNING_ICON;
}
