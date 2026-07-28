import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';
import type { HeadingLevel, HeadingSize, FontWeight, TrackingPreset } from '@/types/components';

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Which HTML heading tag to render */
  as?: HeadingLevel;
  /** Visual size — independent of semantic level */
  size?: HeadingSize;
  /** Font weight */
  weight?: FontWeight;
  /** Letter spacing */
  tracking?: TrackingPreset;
  /** Render with the body font instead of heading font */
  body?: boolean;
}

const sizeClasses: Record<HeadingSize, string> = {
  xs:   'text-lg  md:text-xl',
  sm:   'text-xl  md:text-2xl',
  md:   'text-2xl md:text-3xl',
  lg:   'text-3xl md:text-4xl',
  xl:   'text-4xl md:text-5xl',
  '2xl':'text-5xl md:text-6xl',
  '3xl':'text-6xl md:text-7xl',
  '4xl':'text-7xl md:text-8xl',
};

const weightClasses: Record<FontWeight, string> = {
  normal:    'font-normal',
  medium:    'font-medium',
  semibold:  'font-semibold',
  bold:      'font-bold',
  extrabold: 'font-extrabold',
};

const trackingClasses: Record<TrackingPreset, string> = {
  tightest: 'tracking-tightest',
  tight:    'tracking-tight',
  normal:   'tracking-normal',
  wide:     'tracking-wide',
};

/**
 * Polymorphic heading with independent visual size.
 * Defaults to Space Grotesk (heading font).
 *
 * @example
 * // h2 visually styled as h1
 * <Heading as="h2" size="3xl" weight="bold">
 *   Section Title
 * </Heading>
 */
export function Heading({
  children,
  className,
  as: As = 'h2',
  size = 'lg',
  weight = 'bold',
  tracking = 'tight',
  body = false,
  ...props
}: HeadingProps) {
  return (
    <As
      className={cn(
        body ? 'font-body' : 'font-heading',
        sizeClasses[size],
        weightClasses[weight],
        trackingClasses[tracking],
        'text-text leading-tight',
        className
      )}
      {...props}
    >
      {children}
    </As>
  );
}
