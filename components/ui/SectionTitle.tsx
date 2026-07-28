import { cn } from '@/lib/utils';
import { GradientText } from './GradientText';
import { Badge } from './Badge';
import type { AlignmentType, SectionTitleSize, GradientVariant } from '@/types/components';

interface SectionTitleProps {
  /** Small eyebrow label rendered as a badge */
  label?: string;
  /** Main heading text */
  title: string;
  /**
   * A substring of `title` to render as gradient text.
   * Must be an exact match — the component splits on this word.
   * @example title="Building Intelligent Systems" titleGradient="Intelligent"
   */
  titleGradient?: string;
  /** Which gradient palette to use for the highlighted word */
  gradientVariant?: GradientVariant;
  /** Supporting body copy beneath the heading */
  description?: string;
  /** Text and flex alignment */
  align?: AlignmentType;
  /** Heading size scale */
  size?: SectionTitleSize;
  className?: string;
}

const alignClasses: Record<AlignmentType, string> = {
  left:   'items-start text-left',
  center: 'items-center text-center',
  right:  'items-end text-right',
};

const sizeClasses: Record<SectionTitleSize, { heading: string; description: string }> = {
  sm: { heading: 'text-2xl md:text-3xl', description: 'text-sm' },
  md: { heading: 'text-3xl md:text-4xl', description: 'text-base' },
  lg: { heading: 'text-4xl md:text-5xl', description: 'text-lg' },
};

/**
 * Standardised section title block — used at the top of every portfolio section.
 *
 * @example
 * <SectionTitle
 *   label="Work"
 *   title="Selected Projects"
 *   titleGradient="Projects"
 *   gradientVariant="accent"
 *   description="A curated selection of things I've shipped."
 *   align="center"
 * />
 */
export function SectionTitle({
  label,
  title,
  titleGradient,
  gradientVariant = 'primary',
  description,
  align = 'center',
  size = 'md',
  className,
}: SectionTitleProps) {
  // Split the title around the gradient word if provided
  const renderTitle = () => {
    if (!titleGradient) return title;

    const parts = title.split(titleGradient);
    if (parts.length < 2) return title; // Guard: word not found

    return (
      <>
        {parts[0]}
        <GradientText variant={gradientVariant}>{titleGradient}</GradientText>
        {parts[1]}
      </>
    );
  };

  return (
    <div className={cn('flex flex-col gap-4', alignClasses[align], className)}>
      {/* Eyebrow badge */}
      {label && (
        <div>
          <Badge variant="primary" dot>
            {label}
          </Badge>
        </div>
      )}

      {/* Heading */}
      <h2
        className={cn(
          'font-heading font-bold tracking-tight text-text text-balance',
          sizeClasses[size].heading
        )}
      >
        {renderTitle()}
      </h2>

      {/* Description */}
      {description && (
        <p
          className={cn(
            'text-muted leading-relaxed',
            sizeClasses[size].description,
            align === 'center' && 'max-w-2xl mx-auto',
            align === 'left'   && 'max-w-2xl',
            align === 'right'  && 'max-w-2xl ml-auto'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
