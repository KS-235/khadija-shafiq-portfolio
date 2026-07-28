'use client';

import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { Container, Section, Badge, Button, GradientText } from '@/components/ui';
import { personalInfo, timeline, achievements, stats } from '@/data';
import { staggerContainer, staggerItem, blurIn, scaleIn, viewportConfig } from '@/lib/animations';
import { SECTION_IDS } from '@/lib/constants';
import { AboutBackground } from './AboutBackground';
import { AboutVisual } from './AboutVisual';
import { Timeline } from './Timeline';
import { AchievementCards } from './AchievementCards';
import { QuickStats } from './QuickStats';

const HIGHLIGHTS = ['AI Engineering', 'Full-Stack Development', 'Problem Solving', 'Scalable Systems'];

/**
 * "About Me" — the section that answers who I am, what I do, and why I'm
 * worth hiring, in the same visual language as the hero: a subtle animated
 * backdrop, glass surfaces, gradient accents, and staggered scroll reveals
 * driven by Framer Motion.
 *
 * Layout: a glass-framed portrait sits left of a content column (badge →
 * heading → intro → timeline → achievements → stats → resume CTA) on
 * desktop; the visual moves above the content on tablet, and everything
 * centers on mobile.
 */
export function AboutSection() {
  return (
    <Section
      id={SECTION_IDS.about}
      spacing="xl"
      aria-labelledby="about-heading"
      className="relative overflow-hidden"
    >
      <AboutBackground />

      <Container size="xl" className="relative z-10">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 xl:gap-20">
          {/* ── Visual column ── */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="flex min-w-0 items-start justify-center pt-2"
          >
            <AboutVisual />
          </motion.div>

          {/* ── Content column ── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="flex w-full min-w-0 flex-col items-center gap-14 text-center lg:items-start lg:text-left"
          >
            {/* Badge + heading + intro */}
            <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
              <motion.div variants={staggerItem}>
                <Badge variant="primary" dot size="md">
                  Get To Know Me
                </Badge>
              </motion.div>

              <motion.h2
                id="about-heading"
                variants={blurIn}
                className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-text text-balance sm:text-5xl"
              >
                About <GradientText variant="aurora">Me</GradientText>
              </motion.h2>

              <motion.div variants={staggerItem} className="max-w-[700px] space-y-4">
                <p className="text-balance text-base leading-relaxed text-muted sm:text-lg">
                  I&apos;m an AI and software engineer who thrives at the intersection of
                  intelligent systems and modern web development — designing autonomous agents,
                  architecting scalable applications, and shipping full-stack products that hold
                  up in production, not just in demos.
                </p>
                <p className="text-balance text-base leading-relaxed text-muted sm:text-lg">
                  What sets me apart is curiosity paired with discipline: I treat every problem as
                  an engineering challenge worth solving properly, and I&apos;m constantly
                  learning — new models, new frameworks, new ways to make software smarter. If
                  you&apos;re looking for someone who turns ambitious ideas into reliable,
                  well-crafted systems, that&apos;s exactly where I thrive.
                </p>
              </motion.div>

              <motion.ul
                variants={staggerItem}
                className="flex flex-wrap items-center justify-center gap-2 lg:justify-start"
                aria-label="Core focus areas"
              >
                {HIGHLIGHTS.map((label) => (
                  <li key={label}>
                    <Badge variant="outline" size="sm">
                      {label}
                    </Badge>
                  </li>
                ))}
              </motion.ul>
            </div>

            {/* Timeline */}
            <motion.div variants={staggerItem} className="w-full">
              <Timeline items={timeline} />
            </motion.div>

            {/* Achievements */}
            <motion.div variants={staggerItem} className="w-full">
              <AchievementCards items={achievements} />
            </motion.div>

            {/* Quick stats */}
            <motion.div variants={staggerItem} className="w-full">
              <QuickStats items={stats} />
            </motion.div>

            {/* Resume CTA */}
            <motion.div variants={staggerItem}>
              <Button
                asChild
                size="lg"
                className="border-0 bg-full-gradient text-white hover:opacity-95 hover:shadow-glow-lg"
              >
                <a href={personalInfo.resumeUrl} download>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
