'use client';

import { useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import { CalendarDays, ExternalLink, Star } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import { TechStackChip } from '@/components/projects/TechStackChip';
import { CardSpotlight } from '@/components/projects/CardSpotlight';
import { getTechIcon, getTechAccent } from '@/components/skills/SkillData';
import { getLanguageLabel } from './constants';
import { formatDate } from '@/lib/utils';
import { EASING, DURATION } from '@/lib/constants';
import type { PinnedRepo } from '@/types';

const cardReveal: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DURATION.slow, ease: EASING.smooth },
  },
};

interface RepoCardProps {
  repo: PinnedRepo;
}

/**
 * Pinned-repository card. Reuses the Skills section's language icon/accent
 * registry (`getTechIcon`/`getTechAccent`) for the language dot and the
 * same hex-driven border-glow technique as `SkillCard`, since both are
 * fundamentally "identified by a technology colour" cards — while its
 * content layout (title, description, tags, meta row, CTA) mirrors
 * `CertificationCard`/`ProjectCard`.
 */
export function RepoCard({ repo }: RepoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const LanguageIcon = getTechIcon(repo.language);
  const accent = getTechAccent(repo.language);

  return (
    <motion.li variants={cardReveal} className="group relative list-none">
      <Card
        ref={cardRef}
        variant="glass"
        hoverable
        padding="lg"
        className="relative flex h-full flex-col gap-4 overflow-hidden"
      >
        <CardSpotlight targetRef={cardRef} />

        {/* Animated border glow — tinted per language, same mechanism as SkillCard */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-card opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ boxShadow: `0 0 0 1px ${accent}40, 0 0 32px ${accent}26` }}
        />

        <div className="relative flex items-start justify-between gap-3">
          <h3 className="break-all font-mono text-base font-semibold text-text sm:text-lg">
            {repo.name}
          </h3>
          <div className="flex shrink-0 items-center gap-1 text-xs text-muted">
            <Star className="h-3.5 w-3.5 text-muted/70" aria-hidden="true" />
            {repo.stars}
          </div>
        </div>

        <p className="relative flex-1 text-sm leading-relaxed text-muted">{repo.description}</p>

        {repo.topics && repo.topics.length > 0 && (
          <ul className="relative flex flex-wrap gap-2" aria-label={`Topics for ${repo.name}`}>
            {repo.topics.map((topic) => (
              <li key={topic}>
                <TechStackChip label={topic} />
              </li>
            ))}
          </ul>
        )}

        <div className="relative mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
            <li className="flex items-center gap-1.5">
              <LanguageIcon className="h-3.5 w-3.5" style={{ color: accent }} aria-hidden="true" />
              {getLanguageLabel(repo.language)}
            </li>
            <li className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-muted/70" aria-hidden="true" />
              Updated {formatDate(repo.updatedAt, { year: 'numeric', month: 'short' })}
            </li>
          </ul>

          <Button asChild size="sm" variant="outline">
            <a
              href={repo.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`View repository ${repo.name} on GitHub`}
              className="group/link"
            >
              <ExternalLink
                className="h-4 w-4 transition-transform duration-300 group-hover/link:rotate-6"
                aria-hidden="true"
              />
              View Repository
            </a>
          </Button>
        </div>
      </Card>
    </motion.li>
  );
}
