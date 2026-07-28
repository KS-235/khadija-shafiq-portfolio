'use client';

import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { useMounted } from '@/hooks';
import { IconButton } from './IconButton';

/**
 * Light/dark toggle for the navbar. Built on the existing `next-themes`
 * provider (see `app/providers.tsx`) and the shared `IconButton` — no new
 * theme system, just a control for the one already wired app-wide.
 *
 * Renders a static, disabled placeholder until mounted so the icon never
 * flips between server and client render (`resolvedTheme` is only known
 * once `next-themes` reads localStorage / `prefers-color-scheme` on the client).
 */
export function ThemeToggle() {
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();

  if (!mounted) {
    return (
      <IconButton
        icon={<Moon className="h-4 w-4" aria-hidden="true" />}
        variant="ghost"
        aria-label="Toggle theme"
        disabled
      />
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <IconButton
      icon={isDark ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
      tooltip="Toggle theme"
      variant="ghost"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    />
  );
}
