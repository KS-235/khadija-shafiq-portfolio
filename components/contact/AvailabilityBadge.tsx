'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui';

interface AvailabilityBadgeProps {
  /** Data-driven label — e.g. "Available for Opportunities", "Open to Freelance" */
  label: string;
  className?: string;
}

/**
 * The Contact section's animated availability indicator — built on the
 * shared `Badge` (`variant="success"`) rather than a new badge component,
 * with a small expanding-ring "live" pulse layered behind the dot in place
 * of `Badge`'s static one.
 */
export function AvailabilityBadge({ label, className }: AvailabilityBadgeProps) {
  return (
    <Badge variant="success" size="md" className={className}>
      <span className="relative flex h-1.5 w-1.5">
        <motion.span
          aria-hidden="true"
          className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
          animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
        />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
      </span>
      {label}
    </Badge>
  );
}
