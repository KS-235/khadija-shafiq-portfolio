import type { ComponentType } from 'react';
import {
  Award,
  BadgeCheck,
  Cloud,
  Code2,
  Crown,
  GraduationCap,
  Medal,
  Microscope,
  MonitorSmartphone,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import type { Certificate } from '@/types';

type IconComponent = ComponentType<{ className?: string }>;

// ─── Per-certificate cover art ─────────────────────────────────────────────
// Same technique as `PROJECT_VISUALS` in components/projects/constants.ts —
// until real issuer logos exist (`certificate.logo`), each certificate gets
// a hand-picked icon + gradient + ambient glow instead of a generic
// placeholder. Unlisted ids (future certificates) fall back to DEFAULT_VISUAL.

export interface CertificateVisual {
  icon: IconComponent;
  /** Tailwind gradient stops for the placeholder cover */
  gradient: string;
  /** Ambient glow colour behind the card, shown on hover */
  glow: string;
}

export const CERTIFICATE_VISUALS: Record<string, CertificateVisual> = {
  'deep-learning-specialization': {
    icon: Sparkles,
    gradient: 'from-highlight/50 via-primary/20 to-transparent',
    glow: 'bg-highlight/30',
  },
  'machine-learning-stanford': {
    icon: Sparkles,
    gradient: 'from-primary/50 via-accent/20 to-transparent',
    glow: 'bg-primary/30',
  },
  'aws-cloud-practitioner': {
    icon: Cloud,
    gradient: 'from-accent/50 via-primary/20 to-transparent',
    glow: 'bg-accent/30',
  },
  'meta-frontend-developer': {
    icon: MonitorSmartphone,
    gradient: 'from-accent/50 via-highlight/20 to-transparent',
    glow: 'bg-accent/30',
  },
  'python-for-everybody': {
    icon: Code2,
    gradient: 'from-primary/50 via-highlight/20 to-transparent',
    glow: 'bg-primary/30',
  },
  'google-project-management': {
    icon: BadgeCheck,
    gradient: 'from-highlight/50 via-accent/20 to-transparent',
    glow: 'bg-highlight/30',
  },
};

export const DEFAULT_CERTIFICATE_VISUAL: CertificateVisual = {
  icon: Award,
  gradient: 'from-primary/40 via-accent/20 to-transparent',
  glow: 'bg-primary/25',
};

export function getCertificateVisual(certificate: Certificate): CertificateVisual {
  return CERTIFICATE_VISUALS[certificate.id] ?? DEFAULT_CERTIFICATE_VISUAL;
}

// ─── Milestone / achievement icons ─────────────────────────────────────────
// Keyed by `Achievement.icon` for the `milestones` data set — independent of
// the About section's own `ACHIEVEMENT_ICONS` map (different context, same
// `Achievement` type), so neither section's icon choices constrain the other.

export const MILESTONE_ICONS: Record<string, IconComponent> = {
  medal: Medal,
  'deans-list': Star,
  scholarship: Award,
  research: Microscope,
  'academic-excellence': GraduationCap,
  leadership: Crown,
  competition: Trophy,
};

export const DEFAULT_MILESTONE_ICON: IconComponent = Trophy;

export function getMilestoneIcon(key: string): IconComponent {
  return MILESTONE_ICONS[key] ?? DEFAULT_MILESTONE_ICON;
}
