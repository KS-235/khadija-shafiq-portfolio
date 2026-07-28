'use client';

import { ThemeProvider } from 'next-themes';
import { MotionConfig } from 'framer-motion';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import type { ReactNode } from 'react';

interface ProvidersProps {
  children: ReactNode;
}

/**
 * Global provider tree.
 *
 * Order matters:
 * 1. ThemeProvider — dark/light, defaults to the user's system preference,
 *    persisted to localStorage under `storageKey`. Toggled via `ThemeToggle`.
 * 2. MotionConfig  — auto-disables transform/scale/rotate animations for
 *    users with `prefers-reduced-motion`, app-wide, with no per-component checks
 * 3. SmoothScroll  — initialises Lenis; only runs on client
 *
 * Add more providers here as needed (e.g. analytics context, toast system).
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      storageKey="portfolio-theme"
    >
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </MotionConfig>
    </ThemeProvider>
  );
}
