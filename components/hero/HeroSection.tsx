'use client';

import { useRef, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { Container, Badge, Button } from '@/components/ui';
import { useLenis } from '@/components/layout';
import { getSocialIcon } from '@/components/contact/constants';
import { personalInfo, socialLinks } from '@/data';
import { staggerContainer, staggerItem, blurIn } from '@/lib/animations';
import { AnimatedBackground } from './AnimatedBackground';
import { MouseGlow } from './MouseGlow';
import { TypingRoles } from './TypingRoles';
import { HeroVisual } from './HeroVisual';
import { ScrollIndicator } from './ScrollIndicator';

/**
 * Full-viewport hero: animated glass/mesh backdrop, mouse-follow glow,
 * a staggered text reveal with a rotating role typewriter, CTA buttons,
 * social links, a holographic AI-orb visual, and a scroll cue.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lenis = useLenis();

  function scrollToProjects(e: MouseEvent<HTMLButtonElement>): void {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { duration: 1.4 });
    else target.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-background"
    >
      <AnimatedBackground />
      <MouseGlow targetRef={sectionRef} />

      <Container size="xl" className="relative z-10 pt-32 pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          {/* ── Text column ── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="order-2 flex min-w-0 flex-col items-start text-left lg:order-1"
          >
            {personalInfo.availableForWork && (
              <motion.div variants={staggerItem}>
                <Badge variant="primary" dot size="md" className="mb-6">
                  Available for new opportunities
                </Badge>
              </motion.div>
            )}

            <motion.p variants={staggerItem} className="mb-3 font-mono text-sm tracking-wide text-accent">
              Hi, I&apos;m
            </motion.p>

            <motion.h1
              variants={blurIn}
              className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-text sm:text-6xl lg:text-7xl text-balance"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.div
              variants={staggerItem}
              className="mt-4 flex h-9 items-center font-heading text-xl font-semibold sm:h-10 sm:text-2xl"
            >
              <span className="text-gradient-full">
                <TypingRoles roles={personalInfo.roles} />
              </span>
            </motion.div>

            <motion.p
              variants={staggerItem}
              className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted sm:text-lg"
            >
              {personalInfo.summary}
            </motion.p>

            <motion.div variants={staggerItem} className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                variant="primary"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden />}
                onClick={scrollToProjects}
              >
                View Projects
              </Button>

              <Button asChild size="lg" variant="outline">
                <a href={personalInfo.resumeUrl} download>
                  <Download className="h-4 w-4" aria-hidden />
                  Download Resume
                </a>
              </Button>
            </motion.div>

            <motion.div variants={staggerItem} className="mt-10 flex items-center gap-3">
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
                      <Icon className="h-4 w-4" aria-hidden />
                    </a>
                  </Button>
                );
              })}
            </motion.div>
          </motion.div>

          {/* ── Visual column ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex min-w-0 items-center justify-center lg:order-2"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </Container>

      <ScrollIndicator />
    </section>
  );
}
