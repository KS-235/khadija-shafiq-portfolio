'use client';

import { useEffect, useState } from 'react';

/**
 * Reactively tracks a CSS media query.
 * Returns `false` on the server (SSR-safe).
 *
 * @example
 * const isDesktop = useMediaQuery('(min-width: 1024px)');
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    // Set initial value immediately on mount
    setMatches(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent): void => {
      setMatches(event.matches);
    };

    mediaQuery.addEventListener('change', handler);

    return () => {
      mediaQuery.removeEventListener('change', handler);
    };
  }, [query]);

  return matches;
}

// ─── Breakpoint presets (match tailwind.config.ts) ───────────────────────────

/** < 480px */
export const useIsXs = (): boolean => useMediaQuery('(max-width: 479px)');

/** ≥ 480px */
export const useIsMobile = (): boolean => useMediaQuery('(max-width: 767px)');

/** 768px – 1023px */
export const useIsTablet = (): boolean =>
  useMediaQuery('(min-width: 768px) and (max-width: 1023px)');

/** ≥ 1024px */
export const useIsDesktop = (): boolean => useMediaQuery('(min-width: 1024px)');

/** ≥ 1280px */
export const useIsLargeDesktop = (): boolean => useMediaQuery('(min-width: 1280px)');

/** ≥ 1920px */
export const useIsUltraWide = (): boolean => useMediaQuery('(min-width: 1920px)');

/** User prefers reduced motion */
export const usePrefersReducedMotion = (): boolean =>
  useMediaQuery('(prefers-reduced-motion: reduce)');

/** User is on a touch device */
export const useIsTouch = (): boolean => useMediaQuery('(hover: none) and (pointer: coarse)');
