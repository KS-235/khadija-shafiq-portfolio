import { cn } from '@/lib/utils';

const sizeClasses = {
  sm: { ring: 'h-8 w-8', text: 'text-xs' },
  md: { ring: 'h-10 w-10', text: 'text-sm' },
  lg: { ring: 'h-14 w-14', text: 'text-lg' },
} as const;

export interface LogoProps {
  /** Ring diameter — `sm` for tight nav bars, `lg` for footer/hero placement */
  size?: keyof typeof sizeClasses;
  className?: string;
}

/**
 * "KS" monogram — circular gradient ring around a disc, built from existing
 * tokens (`bg-background`, `.text-gradient-full`, the brand gradient) so it
 * re-themes for free alongside everything else. Purely decorative: pair it
 * with the visible name text, not on its own.
 *
 * The inner disc deliberately uses the opaque `bg-background` rather than
 * `.glass` — at this size, `.glass`'s dark-mode tint is only ~3% opaque, so
 * the gradient ring behind it would bleed through and wash out the gradient
 * "KS" text sitting on top of it (same hues, ~zero contrast).
 *
 * @example
 * <Logo size="sm" />
 */
export function Logo({ size = 'md', className }: LogoProps) {
  const { ring, text } = sizeClasses[size];

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full',
        'bg-full-gradient p-[1.5px] shadow-glow-xs',
        ring,
        className
      )}
    >
      <span className="flex h-full w-full items-center justify-center rounded-full bg-background">
        <span className={cn('font-heading font-bold leading-none text-gradient-full', text)}>
          KS
        </span>
      </span>
    </span>
  );
}
