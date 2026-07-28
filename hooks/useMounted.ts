'use client';

import { useEffect, useState } from 'react';

/**
 * Returns `true` only after the component has mounted on the client.
 *
 * Use this to guard any code that reads browser APIs (window, document,
 * matchMedia, localStorage, etc.) to avoid SSR / hydration mismatches.
 *
 * @example
 * const mounted = useMounted();
 * if (!mounted) return null; // render nothing on server
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
