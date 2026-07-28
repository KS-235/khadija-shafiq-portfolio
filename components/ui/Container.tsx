import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';
import type { ContainerSize } from '@/types/components';

type ContainerElement = 'div' | 'main' | 'section' | 'article' | 'aside' | 'header' | 'footer';

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /** Max-width preset */
  size?: ContainerSize;
  /** HTML element to render */
  as?: ContainerElement;
}

const sizeClasses: Record<ContainerSize, string> = {
  xs: 'max-w-xl',    // 576px  — narrow prose
  sm: 'max-w-2xl',   // 672px  — blog-width
  md: 'max-w-4xl',   // 896px  — content
  lg: 'max-w-5xl',   // 1024px — comfortable wide
  xl: 'max-w-7xl',   // 1280px — full page
  full: 'max-w-full',
};

/**
 * Horizontal page container with responsive padding.
 * Use `as` to pick a semantic element, `size` to cap the width.
 *
 * @example
 * <Container size="xl">
 *   <p>Page-wide content</p>
 * </Container>
 */
export function Container({
  children,
  className,
  size = 'xl',
  as: As = 'div',
  ...props
}: ContainerProps) {
  return (
    <As
      className={cn(
        'mx-auto w-full',
        'px-4 sm:px-6 lg:px-8 xl:px-12',
        sizeClasses[size],
        className
      )}
      {...(props as HTMLAttributes<HTMLElement>)}
    >
      {children}
    </As>
  );
}
