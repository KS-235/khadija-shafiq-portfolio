'use client';

import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';
import { getArchitectureIcon } from './icons';
import type { ProjectArchitectureLayer } from '@/types';

interface CaseStudyArchitectureProps {
  layers: ProjectArchitectureLayer[];
}

/**
 * Simple, elegant cards for each architecture layer (Frontend, Backend,
 * Database, AI, Deployment) — icon, layer name, one-line detail. Only the
 * layers present in the project's data render, so a project with no AI
 * component (e.g. the airline system) never shows an empty "AI" card.
 */
export function CaseStudyArchitecture({ layers }: CaseStudyArchitectureProps) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="System architecture"
    >
      {layers.map((layer) => {
        const Icon = getArchitectureIcon(layer.icon);
        return (
          <motion.li
            key={layer.label}
            variants={staggerItem}
            className="glass card-shine rounded-card p-6 transition-colors duration-300 hover:border-accent/30"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-heading text-base font-semibold text-text">{layer.label}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{layer.detail}</p>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
