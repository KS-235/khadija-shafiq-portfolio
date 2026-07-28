'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Container, Section, Badge, GradientText } from '@/components/ui';
import { skillGroups, featuredSkills } from '@/data';
import { staggerContainer, staggerItem, blurIn, viewportConfig } from '@/lib/animations';
import { SECTION_IDS } from '@/lib/constants';
import { SkillsBackground } from './SkillsBackground';
import { SkillCategoryTabs } from './SkillCategoryTabs';
import { TechnologyPanel } from './TechnologyPanel';
import { FeaturedSkillCard } from './FeaturedSkillCard';
import type { SkillCategory } from '@/types';

/**
 * "Skills & Technology" — communicates technical depth through an
 * interactive category browser rather than a static list. Structure:
 * badge → heading → description (≤700px), a spotlighted row of featured
 * technologies, then a two-column layout pairing animated category tabs
 * with a technology display panel that swaps content via shared layout +
 * `AnimatePresence` transitions.
 */
export function SkillsSection() {
  const [active, setActive] = useState<SkillCategory>(skillGroups[0]?.category ?? 'languages');

  const counts = useMemo(
    () =>
      Object.fromEntries(
        skillGroups.map((group) => [group.category, group.skills.length])
      ) as Partial<Record<SkillCategory, number>>,
    []
  );

  const activeGroup = skillGroups.find((group) => group.category === active) ?? skillGroups[0];

  return (
    <Section
      id={SECTION_IDS.skills}
      spacing="xl"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden"
    >
      <SkillsBackground />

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
              Technical Expertise
            </Badge>
          </motion.div>

          <motion.h2
            id="skills-heading"
            variants={blurIn}
            className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-text text-balance sm:text-5xl"
          >
            Skills &amp; <GradientText variant="aurora">Technology</GradientText>
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="text-balance text-base leading-relaxed text-muted sm:text-lg"
          >
            This stack represents the technologies I use to build AI systems, scalable software,
            automation platforms, APIs, cloud-native applications, and modern web experiences.
          </motion.p>
        </motion.div>

        {/* ── Featured technologies ── */}
        {featuredSkills.length > 0 && (
          <motion.ul
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
            aria-label="Featured technologies"
          >
            {featuredSkills.map((skill) => (
              <motion.li key={skill.name} variants={staggerItem}>
                <FeaturedSkillCard skill={skill} />
              </motion.li>
            ))}
          </motion.ul>
        )}

        {/* ── Category tabs + technology panel ── */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr] lg:gap-12">
          <motion.div
            variants={staggerItem}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <SkillCategoryTabs active={active} onSelect={setActive} counts={counts} />
          </motion.div>

          {activeGroup && <TechnologyPanel group={activeGroup} />}
        </div>
      </Container>
    </Section>
  );
}
