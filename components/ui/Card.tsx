import { forwardRef, type HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// ─── Card root ────────────────────────────────────────────────────────────────

const cardVariants = cva(
  // Base
  ['relative rounded-card transition-all duration-300'],
  {
    variants: {
      variant: {
        /** Dark surface + subtle border */
        default:  'bg-card border border-border shadow-card',

        /** Frosted glass (works great over mesh gradients) */
        glass:    'glass shadow-card',

        /** Transparent with border only */
        bordered: 'bg-transparent border border-border',

        /** Default + diagonal top-left shine */
        gradient: 'bg-card border border-border shadow-card card-shine',

        /** Slightly lighter surface for depth */
        elevated: 'bg-secondary border border-border shadow-luxury',
      },

      padding: {
        none: '',
        sm:   'p-4',
        md:   'p-6',
        lg:   'p-8',
        xl:   'p-10',
      },

      hoverable: {
        true:  [
          'cursor-pointer',
          'hover:-translate-y-1 hover:border-primary/25',
          'hover:shadow-card-hover',
        ],
        false: '',
      },
    },
    defaultVariants: {
      variant:  'default',
      padding:  'md',
      hoverable: false,
    },
  }
);

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

/**
 * Versatile card container.
 *
 * @example
 * <Card variant="glass" hoverable>
 *   <CardHeader>
 *     <CardTitle>Project Name</CardTitle>
 *     <CardDescription>Short summary.</CardDescription>
 *   </CardHeader>
 *   <CardContent>…</CardContent>
 * </Card>
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, hoverable, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, padding, hoverable }), className)}
      {...props}
    >
      {children}
    </div>
  )
);
Card.displayName = 'Card';

// ─── Sub-components ──────────────────────────────────────────────────────────

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1.5', className)} {...props} />;
}
CardHeader.displayName = 'CardHeader';

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        'font-heading text-xl font-semibold tracking-tight text-text leading-snug',
        className
      )}
      {...props}
    />
  );
}
CardTitle.displayName = 'CardTitle';

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn('text-sm text-muted leading-relaxed', className)}
      {...props}
    />
  );
}
CardDescription.displayName = 'CardDescription';

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mt-4', className)} {...props} />;
}
CardContent.displayName = 'CardContent';

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex items-center justify-between mt-4 pt-4 border-t border-border',
        className
      )}
      {...props}
    />
  );
}
CardFooter.displayName = 'CardFooter';
