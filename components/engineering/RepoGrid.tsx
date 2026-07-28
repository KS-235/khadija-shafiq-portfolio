'use client';

import { motion } from 'framer-motion';
import { staggerContainer, viewportConfig } from '@/lib/animations';
import { RepoCard } from './RepoCard';
import type { PinnedRepo } from '@/types';

interface RepoGridProps {
  repos: PinnedRepo[];
}

/**
 * Pinned-repository grid — same responsive columns and stagger-reveal
 * convention as `CertificationsGrid`/`ProjectGrid`.
 */
export function RepoGrid({ repos }: RepoGridProps) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {repos.map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
    </motion.ul>
  );
}
