'use client';

import { motion } from 'framer-motion';
import { Container, Section, Badge, GradientText } from '@/components/ui';
import { staggerContainer, staggerItem, blurIn, viewportConfig } from '@/lib/animations';
import { SECTION_IDS } from '@/lib/constants';
import { ContactBackground } from './ContactBackground';
import { ContactInfo } from './ContactInfo';
import { ContactForm } from './ContactForm';

/**
 * Contact — professional details and social links on the left, the glass
 * contact form on the right. Two columns on desktop, stacked on tablet and
 * mobile. Header stays deliberately light (small badge + heading, no long
 * paragraph) since `ClosingCTA` right above it already carries the page's
 * closing statement.
 */
export function ContactSection() {
  return (
    <Section
      id={SECTION_IDS.contact}
      spacing="xl"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden"
    >
      <ContactBackground />

      <Container size="xl" className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mx-auto flex max-w-[700px] flex-col items-center gap-5 text-center"
        >
          <motion.div variants={staggerItem}>
            <Badge variant="primary" dot size="md">
              Get In Touch
            </Badge>
          </motion.div>

          <motion.h2
            id="contact-heading"
            variants={blurIn}
            className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-text text-balance sm:text-5xl"
          >
            Let&apos;s <GradientText variant="aurora">Talk</GradientText>
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="text-balance text-base leading-relaxed text-muted sm:text-lg"
          >
            Reach out directly or send a message below — every note gets read and answered.
          </motion.p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <ContactInfo />
          <ContactForm />
        </div>
      </Container>
    </Section>
  );
}
