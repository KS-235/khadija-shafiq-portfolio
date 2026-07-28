// ─── Breakpoints (match Tailwind config) ────────────────────────────────────
export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
  ultra: 1920,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

// ─── Framer Motion easing curves ────────────────────────────────────────────
export const EASING = {
  easeOut: [0, 0, 0.2, 1],
  easeIn: [0.4, 0, 1, 1],
  easeInOut: [0.4, 0, 0.2, 1],
  spring: [0.34, 1.56, 0.64, 1],
  smooth: [0.22, 1, 0.36, 1],
  gentle: [0.25, 0.46, 0.45, 0.94],
  snappy: [0.19, 1, 0.22, 1],
} as const;

// ─── Animation durations (seconds) ──────────────────────────────────────────
export const DURATION = {
  instant: 0,
  fast: 0.15,
  base: 0.25,
  smooth: 0.5,
  slow: 0.8,
  verySlow: 1.2,
  lenis: 1.2,
} as const;

// ─── Stagger delays ──────────────────────────────────────────────────────────
export const STAGGER = {
  xs: 0.05,
  sm: 0.08,
  md: 0.1,
  lg: 0.15,
  xl: 0.2,
} as const;

// ─── Section anchor IDs ──────────────────────────────────────────────────────
export const SECTION_IDS = {
  hero: 'hero',
  about: 'about',
  skills: 'skills',
  projects: 'projects',
  engineering: 'engineering',
  experience: 'experience',
  education: 'education',
  certificates: 'certificates',
  contact: 'contact',
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

// ─── Z-index scale ───────────────────────────────────────────────────────────
export const Z_INDEX = {
  hide: -1,
  base: 0,
  raised: 1,
  dropdown: 1000,
  sticky: 1100,
  overlay: 1200,
  modal: 1300,
  popover: 1400,
  toast: 1500,
  tooltip: 1600,
} as const;

// ─── Lenis smooth scroll config ──────────────────────────────────────────────
export const LENIS_CONFIG = {
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 1.0,
  touchMultiplier: 1.8,
  infinite: false,
} as const;

// ─── Gradient presets (CSS strings) ─────────────────────────────────────────
export const GRADIENTS = {
  primary: 'linear-gradient(135deg, #4F46E5 0%, #06B6D4 100%)',
  accent: 'linear-gradient(135deg, #06B6D4 0%, #A855F7 100%)',
  full: 'linear-gradient(135deg, #4F46E5 0%, #06B6D4 50%, #A855F7 100%)',
  mesh: [
    'radial-gradient(ellipse 80% 50% at 20% -20%, rgba(79,70,229,0.15) 0%, transparent 50%)',
    'radial-gradient(ellipse 60% 40% at 80% 110%, rgba(6,182,212,0.10) 0%, transparent 50%)',
    'radial-gradient(ellipse 40% 30% at 60% 50%, rgba(168,85,247,0.07) 0%, transparent 40%)',
  ].join(', '),
} as const;

// ─── Skill categories ─────────────────────────────────────────────────────
// Canonical `SkillCategory` type lives in `@/types` — this is just the
// display order the Skills section renders categories in.
export const SKILL_CATEGORIES = [
  'languages',
  'frontend',
  'backend',
  'ai',
  'databases',
  'cloud',
  'devops',
  'tools',
] as const;

// ─── Project statuses ────────────────────────────────────────────────────────
export const PROJECT_STATUSES = ['completed', 'in-progress', 'planned'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];
