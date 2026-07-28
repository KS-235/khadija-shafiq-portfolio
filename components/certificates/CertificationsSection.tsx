'use client';

import { motion } from 'framer-motion';
import { Container, Section, Badge, GradientText } from '@/components/ui';
import { QuickStats } from '@/components/about';
import { certificates, education, milestones, certificationStats } from '@/data';
import { staggerContainer, staggerItem, blurIn, viewportConfig } from '@/lib/animations';
import { SECTION_IDS } from '@/lib/constants';
import { CertificationsBackground } from './CertificationsBackground';
import { CertificationsGrid } from './CertificationsGrid';
import { AchievementSpotlight } from './AchievementSpotlight';
import { AcademicHighlights } from './AcademicHighlights';

/**
 * "Certifications & Achievements" — establishes credibility through a
 * certificate showcase, a separate achievement spotlight row, academic
 * highlights, and an animated stats strip, all built from primitives
 * already used elsewhere (`Card`, `Badge`, `Button`, `CardSpotlight`,
 * `TechStackChip`, `QuickStats`) so the section reads as part of the same
 * system as About/Projects/Skills rather than a one-off gallery.
 */
export function CertificationsSection() {
  return (
    <Section
      id={SECTION_IDS.certificates}
      spacing="xl"
      aria-labelledby="certifications-heading"
      className="relative overflow-hidden"
    >
      <CertificationsBackground />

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
              Professional Credentials
            </Badge>
          </motion.div>

          <motion.h2
            id="certifications-heading"
            variants={blurIn}
            className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-text text-balance sm:text-5xl"
          >
            Certifications &amp; <GradientText variant="aurora">Achievements</GradientText>
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="text-balance text-base leading-relaxed text-muted sm:text-lg"
          >
            A record of continuous learning — certifications, research, and academic work that
            back up the stack above with verified, real-world depth.
          </motion.p>
        </motion.div>

        {/* ── Certificate grid ── */}
        <div className="mt-14">
          <CertificationsGrid certificates={certificates} />
        </div>

        {/* ── Achievement spotlight ── */}
        <div className="mt-16">
          <AchievementSpotlight items={milestones} />
        </div>

        {/* ── Academic highlights ── */}
        <div className="mt-16">
          <AcademicHighlights items={education} />
        </div>

        {/* ── Statistics ── */}
        <motion.div
          variants={staggerItem}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-16"
        >
          <QuickStats items={certificationStats} />
        </motion.div>
      </Container>
    </Section>
  );
}
