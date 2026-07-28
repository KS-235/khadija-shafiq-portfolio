'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from '@/lib/utils';

// ─── Variants ─────────────────────────────────────────────────────────────────

const iconButtonVariants = cva(
  [
    'inline-flex items-center justify-center rounded-full',
    'transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:pointer-events-none disabled:opacity-40',
    'select-none shrink-0',
    'active:scale-95',
  ],
  {
    variants: {
      variant: {
        default: [
          'bg-white/5 text-muted border border-border',
          'hover:bg-white/10 hover:text-text hover:border-white/15',
        ],
        ghost: [
          'bg-transparent text-muted',
          'hover:bg-white/5 hover:text-text',
        ],
        outline: [
          'bg-transparent text-text border border-border',
          'hover:bg-white/5 hover:border-white/15',
        ],
        primary: [
          'bg-primary/10 text-primary border border-primary/20',
          'hover:bg-primary/20 hover:border-primary/30',
        ],
        accent: [
          'bg-accent/10 text-accent border border-accent/20',
          'hover:bg-accent/20 hover:border-accent/30',
        ],
      },
      size: {
        'icon-sm': 'h-8  w-8  [&_svg]:h-4 [&_svg]:w-4',
        icon:      'h-10 w-10 [&_svg]:h-4 [&_svg]:w-4',
        'icon-lg': 'h-12 w-12 [&_svg]:h-5 [&_svg]:w-5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size:    'icon',
    },
  }
);

interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {
  /** Icon element to render inside */
  icon: ReactNode;
  /** When provided, wraps the button in a Radix tooltip */
  tooltip?: string;
  /** Tooltip side */
  tooltipSide?: 'top' | 'bottom' | 'left' | 'right';
}

/**
 * Circular icon-only button. Provide `tooltip` for accessibility.
 *
 * @example
 * <IconButton icon={<Github size={18} />} tooltip="GitHub" />
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, size, icon, tooltip, tooltipSide = 'bottom', ...props }, ref) => {
    const button = (
      <button
        ref={ref}
        className={cn(iconButtonVariants({ variant, size }), className)}
        aria-label={tooltip ?? props['aria-label']}
        {...props}
      >
        {icon}
      </button>
    );

    if (!tooltip) return button;

    return (
      <TooltipPrimitive.Provider delayDuration={300}>
        <TooltipPrimitive.Root>
          <TooltipPrimitive.Trigger asChild>{button}</TooltipPrimitive.Trigger>
          <TooltipPrimitive.Portal>
            <TooltipPrimitive.Content
              side={tooltipSide}
              sideOffset={8}
              className={cn(
                'z-[1600] rounded-lg px-3 py-1.5',
                'bg-secondary border border-border',
                'text-xs font-medium text-text',
                'shadow-card',
                'animate-fade-in',
                'select-none'
              )}
            >
              {tooltip}
              <TooltipPrimitive.Arrow className="fill-secondary" />
            </TooltipPrimitive.Content>
          </TooltipPrimitive.Portal>
        </TooltipPrimitive.Root>
      </TooltipPrimitive.Provider>
    );
  }
);
IconButton.displayName = 'IconButton';
