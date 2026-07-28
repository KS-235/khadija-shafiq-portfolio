'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { usePrefersReducedMotion } from '@/hooks';

interface TypingRolesProps {
  roles: string[];
  className?: string;
}

const TYPING_SPEED_MS = 70;
const DELETING_SPEED_MS = 40;
const PAUSE_MS = 1600;

/**
 * Classic typewriter effect that loops through `roles`: types a role out,
 * pauses, deletes it, then moves to the next. A screen-reader-only node
 * exposes the full list statically so the rotating text isn't announced
 * character-by-character.
 *
 * Under `prefers-reduced-motion`, renders the first role as static text
 * instead of animating.
 */
export function TypingRoles({ roles, className }: TypingRolesProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const current = roles[index % roles.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), PAUSE_MS);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () =>
          setText((t) =>
            deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
          ),
        deleting ? DELETING_SPEED_MS : TYPING_SPEED_MS
      );
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, roles, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <span className={className}>
        {roles[0]}
        <span className="sr-only"> — {roles.join(', ')}</span>
      </span>
    );
  }

  return (
    <span className={cn('inline-flex items-center', className)}>
      <span aria-hidden="true">{text}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.9em] w-[2px] animate-pulse bg-current align-middle"
      />
      <span className="sr-only">{roles.join(', ')}</span>
    </span>
  );
}
