'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  // ── Base ────────────────────────────────────────────────────────────────
  [
    'inline-flex items-center justify-center gap-2',
    'rounded-button font-medium',
    'transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:pointer-events-none disabled:opacity-40',
    'relative overflow-hidden select-none',
    'whitespace-nowrap',
  ],
  {
    variants: {
      variant: {
        // ── Primary — indigo filled ──────────────────────────────────────
        primary: [
          'bg-primary text-white',
          'hover:bg-primary/90 hover:shadow-glow-sm',
          'active:scale-[0.98]',
        ],
        // ── Secondary — surface tinted ───────────────────────────────────
        secondary: [
          'bg-secondary text-text border border-border',
          'hover:bg-white/8 hover:border-white/15',
          'active:scale-[0.98]',
        ],
        // ── Ghost — no background ────────────────────────────────────────
        ghost: [
          'text-muted hover:text-text',
          'hover:bg-white/5',
          'active:scale-[0.98]',
        ],
        // ── Outline — transparent with border ────────────────────────────
        outline: [
          'bg-transparent text-text border border-border',
          'hover:bg-white/5 hover:border-white/15',
          'active:scale-[0.98]',
        ],
        // ── Accent — cyan/teal ───────────────────────────────────────────
        accent: [
          'bg-accent text-black font-semibold',
          'hover:bg-accent/90 hover:shadow-glow-accent',
          'active:scale-[0.98]',
        ],
        // ── Highlight — purple ───────────────────────────────────────────
        highlight: [
          'bg-highlight text-white',
          'hover:bg-highlight/90 hover:shadow-glow-highlight',
          'active:scale-[0.98]',
        ],
        // ── Destructive ──────────────────────────────────────────────────
        destructive: [
          'bg-red-500/10 text-red-400 border border-red-500/20',
          'hover:bg-red-500/20 hover:border-red-500/30',
          'active:scale-[0.98]',
        ],
        // ── Link — no chrome ─────────────────────────────────────────────
        link: [
          'bg-transparent text-primary underline-offset-4 p-0 h-auto',
          'hover:underline',
        ],
      },

      size: {
        sm:       'h-9  px-4   text-xs',
        md:       'h-11 px-6   text-sm',
        lg:       'h-13 px-8   text-base',
        xl:       'h-14 px-10  text-base font-semibold',
        icon:     'h-10 w-10   p-0 text-sm',
        'icon-sm':'h-8  w-8    p-0 text-xs',
        'icon-lg':'h-12 w-12   p-0 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Merge the button props onto a custom child component */
  asChild?: boolean;
  /** Show a spinner and disable the button */
  loading?: boolean;
  /** Icon placed before the label */
  leftIcon?: ReactNode;
  /** Icon placed after the label */
  rightIcon?: ReactNode;
}

/**
 * Versatile button with variant, size, loading, and icon support.
 * Supports `asChild` to merge onto `<Link>`, `<a>`, etc.
 *
 * @example
 * <Button variant="primary" leftIcon={<Send size={16} />}>
 *   Send Message
 * </Button>
 *
 * <Button asChild variant="outline">
 *   <Link href="/resume.pdf">Download CV</Link>
 * </Button>
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button';

    // Slot requires exactly one React element child — icon/spinner wrappers
    // would add extra siblings, so `asChild` renders its child untouched
    // and expects any icon to be placed inside that child manually.
    if (asChild) {
      return (
        <Comp
          ref={ref}
          className={cn(buttonVariants({ variant, size }), className)}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled ?? loading}
        {...props}
      >
        {/* Left icon / spinner */}
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden />
        ) : leftIcon ? (
          <span className="shrink-0">{leftIcon}</span>
        ) : null}

        {/* Label */}
        {children}

        {/* Right icon */}
        {!loading && rightIcon ? (
          <span className="shrink-0">{rightIcon}</span>
        ) : null}
      </Comp>
    );
  }
);

Button.displayName = 'Button';

// Re-export variants for external composition
export { buttonVariants };
