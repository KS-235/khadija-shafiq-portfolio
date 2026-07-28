'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Badge } from '@/components/ui';
import { blurIn, fadeUp, staggerContainer, staggerItem } from '@/lib/animations';
import { getCategoryLabel, getProjectVisual, STATUS_BADGE_VARIANT, STATUS_LABELS } from '../constants';
import { ProjectMeta } from '../ProjectMeta';
import type { Project } from '@/types';

interface CaseStudyHeroProps {
  project: Project;
}

/**
 * The case-study page's opening beat: a large cover (real screenshot once
 * `project.image` is set, otherwise the same hand-picked icon/gradient
 * placeholder used on the project cards, so the two views feel like one
 * family) with the title, category/status badges, and meta row revealed on
 * top via a staggered fade/blur-in — the "premium entrance" for the page.
 */
export function CaseStudyHero({ project }: CaseStudyHeroProps) {
  const visual = getProjectVisual(project);
  const Icon = visual.icon;

  return (
    <div className="relative h-[56vh] min-h-[420px] w-full overflow-hidden sm:h-[64vh]">
      {project.image ? (
        <Image
          src={project.image}
          alt={`Cover image for the ${project.title} project`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      ) : (
        <div
          className={`absolute inset-0 flex items-center justify-center bg-secondary bg-gradient-to-br ${visual.gradient}`}
          role="img"
          aria-label={`${project.title} — cover placeholder`}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
            }}
            aria-hidden="true"
          />
          <Icon className="h-28 w-28 text-white/20" strokeWidth={0.75} aria-hidden="true" />
        </div>
      )}

      <div
        className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/10"
        aria-hidden="true"
      />
      <div className="noise absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8 xl:px-12">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-4"
          >
            <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-2">
              <Badge variant="default" size="sm" className="border-white/10 bg-black/40 backdrop-blur-md">
                {getCategoryLabel(project)}
              </Badge>
              <Badge variant={STATUS_BADGE_VARIANT[project.status]} dot size="sm" className="backdrop-blur-md">
                {STATUS_LABELS[project.status]}
              </Badge>
            </motion.div>

            <motion.h1
              variants={blurIn}
              className="max-w-3xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-text text-balance sm:text-5xl lg:text-6xl"
            >
              {project.title}
            </motion.h1>

            <motion.p variants={fadeUp} className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {project.description}
            </motion.p>

            <motion.div variants={staggerItem}>
              <ProjectMeta project={project} className="text-sm" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
