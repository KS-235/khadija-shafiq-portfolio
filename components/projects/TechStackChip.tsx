'use client';

import { motion } from 'framer-motion';
import { getTechIcon } from './constants';
import { cn } from '@/lib/utils';

interface TechStackChipProps {
  label: string;
  className?: string;
}

/**
 * Premium tech-stack pill: icon + label, with a lift/glow/shadow on hover
 * (replaces the plain `Badge` chips previously used for `tags`). Purely
 * decorative — icon lookup is best-effort via `getTechIcon`.
 */
export function TechStackChip({ label, className }: TechStackChipProps) {
  const Icon = getTechIcon(label);

  return (
    <motion.span
      whileHover={{ y: -2, scale: 1.05 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group/chip inline-flex items-center gap-1.5 rounded-tag border border-border bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-muted',
        'transition-colors duration-200 hover:border-primary/30 hover:bg-primary/10 hover:text-text hover:shadow-glow-xs',
        className
      )}
    >
      <Icon
        className="h-3.5 w-3.5 text-primary/70 transition-colors duration-200 group-hover/chip:text-primary"
        aria-hidden="true"
      />
      {label}
    </motion.span>
  );
}
