'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { Container, Section, Button, GradientText } from '@/components/ui';
import { useLenis } from '@/components/layout';
import { personalInfo } from '@/data';
import { staggerContainer, staggerItem, blurIn, viewportConfig } from '@/lib/animations';
import { SECTION_IDS } from '@/lib/constants';
import { ContactBackground } from './ContactBackground';

/**
 * Full-width closing CTA — the page's final conversion moment before the
 * Contact section itself. A large heading + recruiter-focused copy inside
 * a bordered glass panel (`border-gradient` + `noise` + `shadow-glow-lg`,
 * the same tokens used everywhere else, just assembled at a larger scale),
 * with primary/secondary CTAs mirroring Hero's exact button pattern.
 */
export function ClosingCTA() {
  const lenis = useLenis();

  function scrollToContact(): void {
    const target = document.getElementById(SECTION_IDS.contact);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { duration: 1.4 });
    else target.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <Section
      spacing="lg"
      aria-labelledby="closing-cta-heading"
      className="relative overflow-hidden"
    >
      <ContactBackground />

      <Container size="lg" className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="border-gradient noise relative overflow-hidden rounded-card border border-white/10 bg-white/[0.03] px-6 py-16 text-center shadow-glow-lg backdrop-blur-2xl sm:px-12 sm:py-20"
        >
          <motion.h2
            id="closing-cta-heading"
            variants={blurIn}
            className="mx-auto max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.1] tracking-tight text-text sm:text-5xl lg:text-6xl"
          >
            Interested in AI, Software Engineering, or Automation?{' '}
            <GradientText variant="aurora">Let&apos;s Connect.</GradientText>
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-muted sm:text-lg"
          >
            I&apos;m always glad to hear from teams and recruiters exploring AI systems,
            full-stack products, or automation work — whether that&apos;s a role, a project, or
            just a good conversation about what you&apos;re building.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Button
              size="lg"
              variant="primary"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              onClick={scrollToContact}
            >
              Contact Me
            </Button>

            {personalInfo.resumeUrl && (
              <Button asChild size="lg" variant="outline">
                <a href={personalInfo.resumeUrl} download>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </Button>
            )}
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}
