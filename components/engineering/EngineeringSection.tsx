'use client';

import { motion } from 'framer-motion';
import { Container, Section, Badge, GradientText } from '@/components/ui';
import { QuickStats } from '@/components/about';
import {
  pinnedRepos,
  engineeringStats,
  engineeringPrinciples,
  currentlyLearning,
} from '@/data';
import { staggerContainer, staggerItem, blurIn, viewportConfig } from '@/lib/animations';
import { SECTION_IDS } from '@/lib/constants';
import { EngineeringBackground } from './EngineeringBackground';
import { RepoGrid } from './RepoGrid';
import { TechDistributionGrid } from './TechDistributionGrid';
import { EngineeringPrinciples } from './EngineeringPrinciples';
import { CurrentlyLearning } from './CurrentlyLearning';

/**
 * "Open Source & Engineering" — a recruiter-facing engineering dashboard:
 * animated metrics, pinned repositories, a technology-distribution view,
 * engineering principles, and current learning — built entirely from
 * primitives already established elsewhere (`Card`, `Badge`, `Button`,
 * `CardSpotlight`, `TechStackChip`, `SkillCard`, `QuickStats`) so it reads
 * as part of the same system as Skills/Projects/Certifications rather than
 * a GitHub widget bolted on the side.
 */
export function EngineeringSection() {
  return (
    <Section
      id={SECTION_IDS.engineering}
      spacing="xl"
      aria-labelledby="engineering-heading"
      className="relative overflow-hidden"
    >
      <EngineeringBackground />

      <Container size="xl" className="relative z-10">
        {/* ── Header ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mx-auto flex max-w-[700px] flex-col items-center gap-5 text-center"
        >
          <motion.div variants={staggerItem}>
            <Badge variant="primary" dot size="md">
              Engineering Profile
            </Badge>
          </motion.div>

          <motion.h2
            id="engineering-heading"
            variants={blurIn}
            className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-text text-balance sm:text-5xl"
          >
            Open Source &amp; <GradientText variant="aurora">Engineering</GradientText>
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="text-balance text-base leading-relaxed text-muted sm:text-lg"
          >
            A closer look at how I build — repositories, technology choices, and the principles
            and open-source habits behind every project above.
          </motion.p>
        </motion.div>

        {/* ── Engineering metrics ── */}
        <motion.div
          variants={staggerItem}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-14"
        >
          <QuickStats
            items={engineeringStats}
            className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
          />
        </motion.div>

        {/* ── Pinned projects ── */}
        <div className="mt-16">
          <h3 className="mb-6 text-center font-heading text-xs font-semibold uppercase tracking-widest text-muted lg:text-left">
            Pinned Projects
          </h3>
          <RepoGrid repos={pinnedRepos} />
        </div>

        {/* ── Technology distribution ── */}
        <div className="mt-16">
          <TechDistributionGrid />
        </div>

        {/* ── Engineering principles ── */}
        <div className="mt-16">
          <EngineeringPrinciples items={engineeringPrinciples} />
        </div>

        {/* ── Currently learning ── */}
        <div className="mt-16">
          <CurrentlyLearning items={currentlyLearning} />
        </div>
      </Container>
    </Section>
  );
}
