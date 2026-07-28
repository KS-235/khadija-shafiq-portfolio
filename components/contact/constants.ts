import type { ComponentType } from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { SiMedium, SiBehance } from 'react-icons/si';

type IconComponent = ComponentType<{ className?: string }>;

/**
 * Platform → icon, keyed by `SocialLink.icon`. Shared by Hero, Contact, and
 * Footer — the only place this mapping is defined, so a new platform (or a
 * changed icon) never needs updating in three places. `data/index.ts`'s
 * `socialLinks` currently only populates github/linkedin/mail; twitter/
 * medium/behance are included so adding one later is a data-only change.
 */
export const SOCIAL_ICONS: Record<string, IconComponent> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  twitter: Twitter,
  medium: SiMedium,
  behance: SiBehance,
};

export function getSocialIcon(key: string): IconComponent {
  return SOCIAL_ICONS[key] ?? Mail;
}
