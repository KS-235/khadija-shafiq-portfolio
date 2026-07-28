'use client';

import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import { fadeIn } from '@/lib/animations';

/**
 * Shown when the active search/category combination matches nothing —
 * keeps the section from ending in a jarring blank gap.
 */
export function ProjectsEmptyState() {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="glass flex flex-col items-center gap-3 rounded-card px-6 py-16 text-center"
      role="status"
    >
      <SearchX className="h-8 w-8 text-muted" aria-hidden="true" />
      <p className="font-heading text-lg font-semibold text-text">No projects found</p>
      <p className="max-w-sm text-sm text-muted">
        Try a different search term or category — or clear the filters to see everything.
      </p>
    </motion.div>
  );
}
