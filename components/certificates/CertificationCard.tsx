'use client';

import { useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Building2, CalendarDays } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import { TechStackChip } from '@/components/projects/TechStackChip';
import { CardSpotlight } from '@/components/projects/CardSpotlight';
import { CredentialBadge } from './CredentialBadge';
import { getCertificateVisual } from './constants';
import { formatDate, cn } from '@/lib/utils';
import { EASING, DURATION } from '@/lib/constants';
import type { Certificate } from '@/types';

// Same fade-up + scale-in reveal used by ProjectCard, layered on top of the
// parent grid's staggerContainer timing.
const cardReveal: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DURATION.slow, ease: EASING.smooth },
  },
};

interface CertificationCardProps {
  certificate: Certificate;
}

/**
 * A single certificate: glass surface with an animated gradient border
 * (`.border-gradient`, the same utility used sitewide rather than a new
 * hand-rolled one), a per-certificate icon cover + ambient glow (mirroring
 * `ProjectCard`'s `getProjectVisual` treatment via `getCertificateVisual`),
 * issuer/date meta, a verified-credential badge, tech tags, and a "View
 * Credential" CTA that mirrors `ViewDetailsButton`'s disabled/"Soon" state
 * until a real `credentialUrl` exists.
 */
export function CertificationCard({ certificate }: CertificationCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const visual = getCertificateVisual(certificate);
  const Icon = visual.icon;

  return (
    <motion.li variants={cardReveal} className="group relative list-none">
      {/* Ambient per-certificate glow — sits outside the card's own clipped bounds */}
      <div
        className={cn(
          'glow-orb pointer-events-none absolute -inset-6 -z-10 opacity-0 blur-3xl',
          'transition-opacity duration-500 group-hover:opacity-100',
          visual.glow
        )}
        aria-hidden="true"
      />

      <Card
        ref={cardRef}
        variant="glass"
        hoverable
        padding="lg"
        className="border-gradient relative flex h-full flex-col gap-4 overflow-hidden"
      >
        <CardSpotlight targetRef={cardRef} />

        <div className="flex items-start justify-between gap-3">
          <div
            className={cn(
              'flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-text',
              visual.gradient
            )}
          >
            <Icon className="h-7 w-7" aria-hidden="true" />
          </div>
          {certificate.credentialId && <CredentialBadge credentialId={certificate.credentialId} />}
        </div>

        <div className="flex-1">
          <h3 className="font-heading text-lg font-semibold tracking-tight text-text sm:text-xl">
            {certificate.title}
          </h3>

          <ul className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
            <li className="flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-muted/70" aria-hidden="true" />
              {certificate.issuer}
            </li>
            <li className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-muted/70" aria-hidden="true" />
              {formatDate(`${certificate.date}-01`, { year: 'numeric', month: 'short' })}
            </li>
          </ul>

          {certificate.skills && certificate.skills.length > 0 && (
            <ul
              className="mt-4 flex flex-wrap gap-2"
              aria-label={`Skills covered by ${certificate.title}`}
            >
              {certificate.skills.map((skill) => (
                <li key={skill}>
                  <TechStackChip label={skill} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-auto pt-1">
          {certificate.credentialUrl ? (
            <Button asChild size="sm" variant="outline">
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`View credential for ${certificate.title}`}
              >
                View Credential
              </a>
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled
              title="Credential link coming soon"
              className="gap-1.5"
            >
              View Credential
              <span className="text-2xs font-normal text-muted">Soon</span>
            </Button>
          )}
        </div>
      </Card>
    </motion.li>
  );
}
