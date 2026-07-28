'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';

interface CaseStudyFeaturesProps {
  features: string[];
}

/**
 * Animated checklist for Key Features — each row's check mark and label
 * fade/slide in with a stagger as the section scrolls into view.
 */
export function CaseStudyFeatures({ features }: CaseStudyFeaturesProps) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
    >
      {features.map((feature) => (
        <motion.li
          key={feature}
          variants={staggerItem}
          className="glass flex items-start gap-3 rounded-xl px-4 py-3.5"
        >
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
          <span className="text-sm leading-relaxed text-text/90">{feature}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}
