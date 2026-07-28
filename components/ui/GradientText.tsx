import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';
import type { GradientVariant } from '@/types/components';

interface GradientTextProps extends HTMLAttributes<HTMLSpanElement> {
  /** Which colour pair to use */
  variant?: GradientVariant;
  /** Continuously shift the gradient via CSS animation */
  animated?: boolean;
  /** Gradient direction — defaults to 135deg (bottom-right) */
  direction?: 'r' | 'br' | 'b' | 'tr';
}

const gradientClasses: Record<GradientVariant, string> = {
  primary:   'from-primary  to-accent',
  accent:    'from-accent   to-highlight',
  highlight: 'from-highlight to-primary',
  aurora:    'from-primary  via-accent to-highlight',
  ember:     'from-amber-400 via-orange-400 to-red-400',
  ocean:     'from-cyan-400  via-blue-400  to-indigo-500',
  warm:      'from-rose-400  via-pink-400  to-fuchsia-500',
};

const directionClasses: Record<NonNullable<GradientTextProps['direction']>, string> = {
  r:  'bg-gradient-to-r',
  br: 'bg-gradient-to-br',
  b:  'bg-gradient-to-b',
  tr: 'bg-gradient-to-tr',
};

/**
 * Inline text with a gradient fill.
 * Wraps children in a `<span>` — keep the parent's font/size.
 *
 * @example
 * <Heading as="h1" size="4xl">
 *   Building{' '}
 *   <GradientText variant="aurora">intelligent</GradientText>{' '}
 *   software.
 * </Heading>
 */
export function GradientText({
  children,
  className,
  variant = 'primary',
  animated = false,
  direction = 'r',
  ...props
}: GradientTextProps) {
  return (
    <span
      className={cn(
        // Gradient fill — bg → clip → transparent text
        directionClasses[direction],
        gradientClasses[variant],
        'bg-clip-text text-transparent',
        // Animated shift
        animated && 'bg-[length:200%_auto] animate-gradient-shift',
        'inline-block', // Required for bg-clip-text to render correctly
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
