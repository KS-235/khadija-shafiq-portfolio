import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';
import type { SectionSpacing } from '@/types/components';

type SectionElement = 'section' | 'div' | 'article' | 'main';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** Vertical padding preset */
  spacing?: SectionSpacing;
  /** HTML element to render */
  as?: SectionElement;
}

const spacingClasses: Record<SectionSpacing, string> = {
  xs: 'py-8  md:py-12',
  sm: 'py-12 md:py-16',
  md: 'py-16 md:py-24',
  lg: 'py-24 md:py-32',
  xl: 'py-32 md:py-40 lg:py-48',
};

/**
 * Full-width section with consistent vertical rhythm.
 * Attach an `id` for anchor navigation.
 *
 * @example
 * <Section id="about" spacing="lg">
 *   <Container>…</Container>
 * </Section>
 */
export function Section({
  children,
  className,
  spacing = 'lg',
  as: As = 'section',
  ...props
}: SectionProps) {
  return (
    <As
      className={cn('relative w-full', spacingClasses[spacing], className)}
      {...(props as HTMLAttributes<HTMLElement>)}
    >
      {children}
    </As>
  );
}
