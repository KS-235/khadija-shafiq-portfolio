import type { ComponentType, CSSProperties } from 'react';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Palette,
  Server,
  Sparkles,
  Wrench,
  MonitorSmartphone,
} from 'lucide-react';
import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiDjango,
  SiFastapi,
  SiNodedotjs,
  SiLangchain,
  SiCrewai,
  SiTensorflow,
  SiPytorch,
  SiOpencv,
  SiNumpy,
  SiPandas,
  SiMysql,
  SiSqlite,
  SiGit,
  SiGithub,
  SiDocker,
  SiVercel,
  SiJupyter,
  SiPostman,
  SiKeras,
  SiScikitlearn,
  SiPhp,
  SiSupabase,
  SiAndroidstudio,
  SiOpenjdk,
  SiKotlin,
  SiXampp,
  SiRender,
  SiGooglecolab,
} from 'react-icons/si';
import type { SkillCategory, SkillLevel } from '@/types';

export type IconComponent = ComponentType<{ className?: string; style?: CSSProperties }>;

// ─── Technology icons ───────────────────────────────────────────────────────
// Keyed by `Skill.icon`. Real brand marks via react-icons/si wherever Simple
// Icons ships one; `openai` falls back to a lucide glyph since no OpenAI
// mark exists in the bundled icon set, and unknown keys fall back to a
// generic code icon so new skills never need a matching entry to render.

export const TECH_ICON: Record<string, IconComponent> = {
  python: SiPython,
  cpp: SiCplusplus,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  django: SiDjango,
  fastapi: SiFastapi,
  nodejs: SiNodedotjs,
  openai: Sparkles,
  langchain: SiLangchain,
  crewai: SiCrewai,
  tensorflow: SiTensorflow,
  pytorch: SiPytorch,
  opencv: SiOpencv,
  numpy: SiNumpy,
  pandas: SiPandas,
  mysql: SiMysql,
  sqlite: SiSqlite,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  vercel: SiVercel,
  jupyter: SiJupyter,
  postman: SiPostman,
  keras: SiKeras,
  sklearn: SiScikitlearn,
  php: SiPhp,
  sqlserver: Database,
  supabase: SiSupabase,
  androidstudio: SiAndroidstudio,
  java: SiOpenjdk,
  kotlin: SiKotlin,
  xampp: SiXampp,
  render: SiRender,
  colab: SiGooglecolab,
  canva: Palette,
};

export const DEFAULT_TECH_ICON: IconComponent = Code2;

export function getTechIcon(key: string): IconComponent {
  return TECH_ICON[key] ?? DEFAULT_TECH_ICON;
}

// ─── Technology accent colours ──────────────────────────────────────────────
// Ambient tint used for each card's hover glow/border — not a pixel-exact
// brand swatch, just a legible, on-brand-adjacent colour that reads clearly
// against the dark theme (a few marks, like Next.js/GitHub/Vercel, are
// monochrome, so those borrow the app's own palette instead).

export const TECH_ACCENT: Record<string, string> = {
  python: '#3776AB',
  cpp: '#00599C',
  javascript: '#F7DF1E',
  typescript: '#3178C6',
  react: '#61DAFB',
  nextjs: '#818CF8',
  tailwind: '#38BDF8',
  django: '#2DD4AF',
  fastapi: '#05A88B',
  nodejs: '#4CAF50',
  openai: '#A855F7',
  langchain: '#2DD4BF',
  crewai: '#FB923C',
  tensorflow: '#FF6F00',
  pytorch: '#EE4C2C',
  opencv: '#60A5FA',
  numpy: '#4D77CF',
  pandas: '#7C93F0',
  mysql: '#00758F',
  sqlite: '#0EA5E9',
  git: '#F05032',
  github: '#94A3B8',
  docker: '#2496ED',
  vercel: '#E4E4E7',
  jupyter: '#F37626',
  postman: '#FF6C37',
  keras: '#D00000',
  sklearn: '#F7931E',
  php: '#777BB4',
  sqlserver: '#CC2927',
  supabase: '#3ECF8E',
  androidstudio: '#3DDC84',
  java: '#007396',
  kotlin: '#7F52FF',
  xampp: '#FB7A24',
  render: '#46E3B7',
  colab: '#F9AB00',
  canva: '#00C4CC',
};

export const DEFAULT_TECH_ACCENT = '#4F46E5';

export function getTechAccent(key: string): string {
  return TECH_ACCENT[key] ?? DEFAULT_TECH_ACCENT;
}

// ─── Category metadata ──────────────────────────────────────────────────────
// Drives the category tabs and the technology panel header, in display order.

export interface CategoryMeta {
  value: SkillCategory;
  label: string;
  description: string;
  icon: IconComponent;
}

export const CATEGORY_META: CategoryMeta[] = [
  {
    value: 'languages',
    label: 'Programming Languages',
    description: 'Core languages I write, ship, and reason in daily.',
    icon: Code2,
  },
  {
    value: 'frontend',
    label: 'Frontend',
    description: 'Interfaces and experiences users actually touch.',
    icon: MonitorSmartphone,
  },
  {
    value: 'backend',
    label: 'Backend',
    description: 'APIs, services, and the logic running behind them.',
    icon: Server,
  },
  {
    value: 'ai',
    label: 'Artificial Intelligence',
    description: 'Models, autonomous agents, and machine learning pipelines.',
    icon: BrainCircuit,
  },
  {
    value: 'databases',
    label: 'Databases',
    description: 'Where state lives — structured, normalized, and query-ready.',
    icon: Database,
  },
  {
    value: 'cloud',
    label: 'Cloud',
    description: 'Deployment platforms that ship code to production.',
    icon: Cloud,
  },
  {
    value: 'devops',
    label: 'DevOps',
    description: 'Version control and the workflows that keep builds shippable.',
    icon: GitBranch,
  },
  {
    value: 'tools',
    label: 'Tools',
    description: 'The daily-driver tooling behind every build.',
    icon: Wrench,
  },
];

// ─── Skill level metadata ───────────────────────────────────────────────────
// Powers `SkillLevelIndicator` — a 4-tier dot meter used instead of a
// traditional progress bar.

export const LEVEL_META: Record<SkillLevel, { label: string; tier: 1 | 2 | 3 | 4 }> = {
  beginner: { label: 'Beginner', tier: 1 },
  intermediate: { label: 'Intermediate', tier: 2 },
  advanced: { label: 'Advanced', tier: 3 },
  expert: { label: 'Expert', tier: 4 },
};
