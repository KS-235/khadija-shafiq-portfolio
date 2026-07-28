'use client';

import Lenis from 'lenis';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { LENIS_CONFIG } from '@/lib/constants';

// ─── Context ─────────────────────────────────────────────────────────────────

/**
 * Exposes the Lenis instance so any descendant can call lenis.scrollTo() etc.
 * Starts as null until mounted (SSR-safe).
 */
const LenisContext = createContext<Lenis | null>(null);

/**
 * Consume the Lenis instance from any client component.
 *
 * @example
 * const lenis = useLenis();
 * lenis?.scrollTo('#contact', { duration: 1.5 });
 */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

// ─── Provider ─────────────────────────────────────────────────────────────────

interface SmoothScrollProps {
  children: ReactNode;
}

/**
 * Initialises Lenis smooth scroll on mount and exposes the instance
 * via context. Must be a Client Component — place it in Providers.
 *
 * The RAF loop is cleaned up on unmount to prevent memory leaks.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const instance = new Lenis(LENIS_CONFIG);

    setLenis(instance);

    let rafId: number;

    function raf(time: number): void {
      instance.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return (): void => {
      cancelAnimationFrame(rafId);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      {children}
    </LenisContext.Provider>
  );
}
