'use client';

import { motion } from 'framer-motion';
import { CATEGORY_FILTERS } from './constants';
import { cn } from '@/lib/utils';
import type { ProjectCategory } from '@/types';

interface ProjectFiltersProps {
  active: ProjectCategory | 'all';
  onChange: (value: ProjectCategory | 'all') => void;
}

/**
 * Animated category filter pills. The active pill's background is a
 * single `motion.span` with a shared `layoutId` — Framer Motion morphs it
 * between buttons instead of cross-fading two separate elements, which
 * is what makes the switch read as one smooth "slide" rather than a flash.
 *
 * A plain button group (not a `role="tablist"`) since this toggles a
 * filter, not a set of panels — `aria-pressed` communicates the active
 * state accessibly with zero custom keyboard handling needed.
 */
export function ProjectFilters({ active, onChange }: ProjectFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {CATEGORY_FILTERS.map((filter) => {
        const isActive = filter.value === active;
        return (
          <button
            key={filter.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(filter.value)}
            className={cn(
              'relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              isActive ? 'text-white' : 'text-muted hover:text-text'
            )}
          >
            {isActive && (
              <motion.span
                layoutId="active-project-filter"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                className="absolute inset-0 rounded-full bg-primary shadow-glow-sm"
              />
            )}
            <filter.icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
            <span className="relative z-10">{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}
