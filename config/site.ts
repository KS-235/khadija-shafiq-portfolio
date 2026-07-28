import type { NavItem, SocialLink } from '@/types';

// ─── Site metadata ────────────────────────────────────────────────────────────

export const siteConfig = {
  /** Short name used in template title → "About | {name}" */
  name: 'Khadija Shafiq',

  /** Full page title for the home route */
  title: 'Khadija Shafiq — AI Engineer & Software Engineer',

  /** Meta description (160 chars max for SEO) */
  description:
    'Khadija Shafiq — AI Engineer and Software Engineer building intelligent AI agents, automation, and scalable full-stack systems with modern web development.',

  /** Canonical base URL — update before deploying */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yourportfolio.dev',

  /** OG image path (place 1200×630 PNG at public/og-image.png) */
  ogImage: '/og-image.png',

  /** Twitter @handle for twitter:creator tag */
  twitterHandle: '@yourhandle',

  /** Meta keywords */
  keywords: [
    'AI Engineer',
    'Software Engineer',
    'Machine Learning',
    'Full Stack Developer',
    'TypeScript',
    'Python',
    'Next.js',
    'React',
    'FastAPI',
    'LLM',
    'RAG',
    'NLP',
    'Deep Learning',
    'Portfolio',
  ],

  /** Author info */
  author: {
    name: 'Khadija Shafiq',
    email: 'khadijashafiq2325@gmail.com',
  },
} as const;

// ─── Navigation items ─────────────────────────────────────────────────────────

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certificates' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

// ─── Social links ─────────────────────────────────────────────────────────────

export const socialLinks: SocialLink[] = [
  {
    platform: 'GitHub',
    url: 'https://github.com/yourusername',
    icon: 'github',
    label: 'View my code on GitHub',
  },
  {
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/yourusername',
    icon: 'linkedin',
    label: 'Connect on LinkedIn',
  },
  {
    platform: 'Twitter',
    url: 'https://twitter.com/yourhandle',
    icon: 'twitter',
    label: 'Follow on Twitter / X',
  },
  {
    platform: 'Email',
    url: 'mailto:hello@yourportfolio.dev',
    icon: 'mail',
    label: 'Send me an email',
  },
];

export type SiteConfig = typeof siteConfig;
