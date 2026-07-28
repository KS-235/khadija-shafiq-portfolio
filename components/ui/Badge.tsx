import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';

const badgeVariants = cva(
  // Base styles
  [
    'inline-flex items-center gap-1.5',
    'rounded-full px-3 py-0.5',
    'text-xs font-medium',
    'transition-colors duration-200',
    'select-none whitespace-nowrap',
  ],
  {
    variants: {
      variant: {
        default:   'bg-white/5   text-muted      border border-border',
        primary:   'bg-primary/10 text-primary   border border-primary/20',
        accent:    'bg-accent/10  text-accent     border border-accent/20',
        highlight: 'bg-highlight/10 text-highlight border border-highlight/20',
        outline:   'bg-transparent text-muted     border border-border',
        success:   'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
        warning:   'bg-amber-500/10  text-amber-400   border border-amber-500/20',
        error:     'bg-red-500/10    text-red-400     border border-red-500/20',
      },
      size: {
        sm: 'px-2    py-0    text-2xs',
        md: 'px-3    py-0.5  text-xs',
        lg: 'px-4    py-1    text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /** Optional dot indicator before the label */
  dot?: boolean;
}

/**
 * Semantic badge / chip / tag component.
 * Use `dot` to add a coloured status indicator.
 *
 * @example
 * <Badge variant="primary" dot>Available for work</Badge>
 * <Badge variant="accent">TypeScript</Badge>
 */
export function Badge({ className, variant, size, dot, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot && (
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            variant === 'primary'   && 'bg-primary',
            variant === 'accent'    && 'bg-accent',
            variant === 'highlight' && 'bg-highlight',
            variant === 'success'   && 'bg-emerald-400',
            variant === 'warning'   && 'bg-amber-400',
            variant === 'error'     && 'bg-red-400',
            (!variant || variant === 'default' || variant === 'outline') && 'bg-muted'
          )}
        />
      )}
      {children}
    </span>
  );
}
