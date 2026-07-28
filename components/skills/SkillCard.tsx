'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Card, CardTitle } from '@/components/ui';
import { CardSpotlight } from '@/components/projects/CardSpotlight';
import { SkillLevelIndicator, SkillMetaBadge } from './SkillBadge';
import { getTechIcon, getTechAccent } from './SkillData';
import { staggerItem } from '@/lib/animations';
import type { Skill } from '@/types';

interface SkillCardProps {
  skill: Skill;
  /**
   * Footer content: `'level'` (default) shows the expertise-tier meter +
   * years, used by the Skills section. `'projects'` shows a project-count
   * badge instead — used by the Engineering dashboard's Technology
   * Distribution grid, which frames the same skill data by usage rather
   * than proficiency.
   */
  variant?: 'level' | 'projects';
}

/**
 * Premium glass tile for a single technology. Hover state is driven by
 * Framer Motion variant propagation — the outer element declares
 * `whileHover="hover"` and the icon / border-glow children merely declare
 * matching `variants`, so every micro-interaction (lift, icon nudge, glow,
 * animated border) stays in sync without separate event wiring.
 */
export function SkillCard({ skill, variant = 'level' }: SkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = getTechIcon(skill.icon);
  const accent = getTechAccent(skill.icon);

  return (
    <motion.div
      variants={staggerItem}
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="h-full"
    >
      <motion.div
        variants={{ rest: { y: 0 }, hover: { y: -6 } }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="h-full"
      >
        <Card
          ref={cardRef}
          variant="glass"
          padding="lg"
          className="group relative h-full overflow-hidden"
        >
          <CardSpotlight targetRef={cardRef} />

          {/* Animated border glow — tinted per technology */}
          <motion.div
            aria-hidden="true"
            variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute inset-0 rounded-card"
            style={{ boxShadow: `0 0 0 1px ${accent}40, 0 0 32px ${accent}26` }}
          />

          <div className="relative flex h-full flex-col gap-4">
            <motion.div
              variants={{ rest: { scale: 1, rotate: 0 }, hover: { scale: 1.08, rotate: -4 } }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-white/[0.04]"
            >
              <Icon className="h-6 w-6" style={{ color: accent }} aria-hidden="true" />
            </motion.div>

            <div className="flex-1 space-y-1.5">
              <CardTitle className="text-base">{skill.name}</CardTitle>
              <p className="line-clamp-2 text-sm leading-relaxed text-muted">
                {skill.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              {variant === 'projects' ? (
                <SkillMetaBadge>{skill.projectCount ?? 0} projects</SkillMetaBadge>
              ) : (
                <>
                  <SkillLevelIndicator level={skill.level} />
                  <SkillMetaBadge>{skill.yearsOfExperience}+ yrs</SkillMetaBadge>
                </>
              )}
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
