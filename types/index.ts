// ═══════════════════════════════════════════════════════════════
//  DOMAIN TYPES
//  These represent the shape of portfolio data, not UI components.
// ═══════════════════════════════════════════════════════════════

// ─── Navigation ──────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  description?: string;
}

// ─── Social ───────────────────────────────────────────────────────────────────

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  label: string;
}

// ─── Project ──────────────────────────────────────────────────────────────────

export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

/** Filter categories shown in the Projects section */
export type ProjectCategory = 'ai' | 'web' | 'fullstack' | 'research' | 'desktop';

export type ProjectComplexity = 'low' | 'medium' | 'high';

/** One layer of a project's architecture (Frontend, Backend, Database, AI, Deployment…). */
export interface ProjectArchitectureLayer {
  label: string;
  detail: string;
  /** Key into CASE_STUDY_ARCHITECTURE_ICONS */
  icon?: string;
}

/** An obstacle encountered during the build, and how it was resolved. */
export interface ProjectChallenge {
  title: string;
  description: string;
  solution: string;
}

/** A single outcome metric shown as a stat card in the case study's Results section. */
export interface ProjectResult {
  label: string;
  value: string;
  description?: string;
  /** Key into CASE_STUDY_RESULT_ICONS */
  icon?: string;
}

/** A gallery tile. `image` is optional — omit it to render a themed icon placeholder. */
export interface ProjectGalleryItem {
  label: string;
  image?: string;
  /** Key into CASE_STUDY_GALLERY_ICONS, used when `image` is absent */
  icon?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: ProjectCategory;
  tags: string[];
  image?: string;
  images?: string[];
  github?: string;
  live?: string;
  /** Internal case-study route — omit until detail pages ship; CTAs render as "coming soon" without it */
  caseStudy?: string;
  featured?: boolean;
  status: ProjectStatus;
  year: number;
  /** e.g. "4 months" */
  duration?: string;
  /** e.g. "Solo Developer", "Frontend Engineer" */
  role?: string;
  complexity?: ProjectComplexity;
  /** Only relevant for AI-category projects */
  aiModels?: string[];
  highlights?: string[];

  // ─── Case study (rendered at /projects/[slug]) ─────────────────────────────
  problemStatement?: string;
  solution?: string;
  architecture?: ProjectArchitectureLayer[];
  keyFeatures?: string[];
  challenges?: ProjectChallenge[];
  results?: ProjectResult[];
  lessonsLearned?: string[];
  futureImprovements?: string[];
  gallery?: ProjectGalleryItem[];
}

// ─── Skill ────────────────────────────────────────────────────────────────────

export type SkillCategory =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'ai'
  | 'databases'
  | 'cloud'
  | 'devops'
  | 'tools';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface Skill {
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  /** One-line summary of how this technology is actually used */
  description: string;
  yearsOfExperience: number;
  /** Approximate number of shipped projects using this technology */
  projectCount?: number;
  /** Key into TECH_ICON / TECH_ACCENT (components/skills/SkillData.ts) */
  icon: string;
  /** Shown larger with a spotlight effect in the Featured Technologies row */
  featured?: boolean;
}

export interface SkillGroup {
  category: SkillCategory;
  label: string;
  skills: Skill[];
}

// ─── Experience ───────────────────────────────────────────────────────────────

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  locationType?: 'remote' | 'hybrid' | 'on-site';
  startDate: string; // ISO date string "YYYY-MM"
  endDate?: string;  // Omit for current role
  current?: boolean;
  description: string;
  responsibilities: string[];
  achievements?: string[];
  tags: string[];
  logo?: string;
}

// ─── Education ────────────────────────────────────────────────────────────────

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  institutionUrl?: string;
  location: string;
  startYear: number;
  endYear?: number;
  current?: boolean;
  grade?: string;
  description?: string;
  achievements?: string[];
  logo?: string;
}

// ─── Certificate ─────────────────────────────────────────────────────────────

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issuerUrl?: string;
  date: string; // ISO date "YYYY-MM"
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
  logo?: string;
  category?: string;
  skills?: string[];
}

// ─── Personal / About ────────────────────────────────────────────────────────

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  /** Rotating role titles shown in the hero's typing animation */
  roles: string[];
  /** Recruiter-facing intro paragraph shown under the hero heading */
  summary: string;
  location: string;
  email: string;
  bio: string[];
  avatar?: string;
  availableForWork?: boolean;
  resumeUrl?: string;
  phone?: string;
  /** e.g. "GMT+5 (PKT)" */
  timezone?: string;
  /** e.g. "Usually within 24 hours" */
  responseTime?: string;
  /** Label shown on the Contact section's animated availability badge — only rendered when `availableForWork` is true */
  availabilityStatus?: string;
}

// ─── Statistics ───────────────────────────────────────────────────────────────

export interface Stat {
  label: string;
  value: string | number;
  suffix?: string;
  description?: string;
}

// ─── Timeline (About section journey) ────────────────────────────────────────

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  /** Optional period label, e.g. "2022 — 2024" */
  period?: string;
}

// ─── Achievement (About section highlight cards) ─────────────────────────────

export interface Achievement {
  id: string;
  title: string;
  description: string;
  /** Key into the icon map used by AchievementCards */
  icon: string;
}

// ─── Pinned repository (Engineering / Open Source section) ──────────────────
// Field names deliberately mirror the GitHub REST API repo shape (`name`,
// `description`, `language`, `stargazers_count` → `stars`, `updated_at` →
// `updatedAt`, `html_url` → `url`) so a future GitHub API integration can
// populate this type directly — see `getPinnedRepos()` in `@/data`.

export interface PinnedRepo {
  id: string;
  name: string;
  description: string;
  /** Lowercase key into TECH_ICON/TECH_ACCENT (components/skills/SkillData.ts) */
  language: string;
  stars: number;
  updatedAt: string; // ISO date string "YYYY-MM-DD"
  url: string;
  topics?: string[];
}

// ─── Contact form ─────────────────────────────────────────────────────────────
// Deliberately plain data — see `submitContactForm` (lib/contact.ts) for the
// pluggable submission layer that consumes this shape.

export interface ContactFormData {
  fullName: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export type ContactFormStatus = 'idle' | 'submitting' | 'success' | 'error';

// ─── Testimonial ─────────────────────────────────────────────────────────────

export interface Testimonial {
  id: string;
  content: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  rating?: number;
}

// ─── Service (for freelance portfolios) ──────────────────────────────────────

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  price?: string;
}

// ─── Utility types ────────────────────────────────────────────────────────────

/** Make all properties of T optional recursively */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/** Extract values of an object as a union type */
export type ValueOf<T> = T[keyof T];

/** Make specific keys of T required */
export type RequiredKeys<T, K extends keyof T> = T & Required<Pick<T, K>>;
