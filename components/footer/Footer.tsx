'use client';

import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { Container, Badge, Button, Logo } from '@/components/ui';
import { useLenis } from '@/components/layout';
import { getSocialIcon } from '@/components/contact/constants';
import { AvailabilityBadge } from '@/components/contact/AvailabilityBadge';
import { navItems } from '@/config/site';
import { personalInfo, socialLinks, expertiseAreas } from '@/data';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';
import { SECTION_IDS } from '@/lib/constants';
import { BackToTopButton } from './BackToTopButton';

const BUILT_WITH = ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'];

/**
 * Site footer — a four-column layout (brand, quick links, expertise,
 * connect/resume) plus a bottom credit bar, replacing the old footer that
 * just re-rendered the navbar's link list. Quick Links still points at the
 * same in-page sections as the Navbar (reusing `navItems`/`handleNavClick`
 * is a feature, not the "repeats the navbar" problem — the new columns
 * around it are what make this a distinct, meaningful footer), so the
 * scroll mechanism is identical to the Navbar/BackToTopButton pattern.
 * Rendered as a page-level landmark alongside `<main>`, not inside it.
 */
export function Footer() {
  const lenis = useLenis();
  const year = new Date().getFullYear();

  function handleNavClick(e: MouseEvent<HTMLAnchorElement>, href: string): void {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { duration: 1.4 });
    else target.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <footer className="relative border-t border-border bg-background">
      <Container size="xl" className="py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-8"
        >
          {/* ── Brand ── */}
          <motion.div
            variants={staggerItem}
            className="flex flex-col items-center gap-4 text-center sm:col-span-2 sm:items-start sm:text-left lg:col-span-1"
          >
            <a
              href={`#${SECTION_IDS.hero}`}
              onClick={(e) => handleNavClick(e, `#${SECTION_IDS.hero}`)}
              className="flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight text-text transition-opacity hover:opacity-80"
            >
              <Logo size="md" />
              Khadija Shafiq
            </a>
            <p className="text-sm font-medium text-primary">{personalInfo.title}</p>
            <p className="max-w-xs text-sm leading-relaxed text-muted">{personalInfo.tagline}</p>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = getSocialIcon(social.icon);
                const isExternal = social.url.startsWith('http');
                return (
                  <Button key={social.platform} asChild size="icon" variant="outline">
                    <a
                      href={social.url}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer noopener' : undefined}
                      aria-label={social.label}
                      title={social.label}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                );
              })}
            </div>
          </motion.div>

          {/* ── Quick Links ── */}
          <motion.div variants={staggerItem} className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-left">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">Quick Links</h3>
            <nav aria-label="Footer quick links">
              <ul className="flex flex-col items-center gap-3 sm:items-start">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="text-sm font-medium text-muted transition-colors hover:text-text"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* ── Expertise ── */}
          <motion.div variants={staggerItem} className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-left">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">Expertise</h3>
            <ul className="flex flex-col items-center gap-3 sm:items-start">
              {expertiseAreas.map((area) => (
                <li key={area} className="text-sm font-medium text-muted">
                  {area}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Connect / Resume ── */}
          <motion.div variants={staggerItem} className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-left">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">Let&apos;s Connect</h3>

            {personalInfo.availableForWork && personalInfo.availabilityStatus && (
              <AvailabilityBadge label={personalInfo.availabilityStatus} />
            )}

            <p className="max-w-[220px] text-sm leading-relaxed text-muted">
              Let&apos;s build something great together.
            </p>

            {personalInfo.resumeUrl && (
              <Button asChild size="sm" variant="secondary">
                <a href={personalInfo.resumeUrl} download>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </Button>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerItem}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="hr-gradient mt-12" aria-hidden="true"
        />

        <motion.div
          variants={staggerItem}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-8 flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left"
        >
          <p className="text-xs text-muted">
            &copy; {year} {personalInfo.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <p className="text-xs text-muted">
              Built with{' '}
              {BUILT_WITH.map((tech, i) => (
                <span key={tech}>
                  {tech}
                  {i < BUILT_WITH.length - 1 && <span className="mx-1">&middot;</span>}
                </span>
              ))}
            </p>
            <Badge variant="outline" size="sm">
              v1.0
            </Badge>
          </div>
        </motion.div>
      </Container>

      <BackToTopButton />
    </footer>
  );
}
