import { cn } from '@/lib/utils';
import { LEVEL_META } from './SkillData';
import type { ReactNode } from 'react';
import type { SkillLevel } from '@/types';

const TIERS = [1, 2, 3, 4] as const;

interface SkillLevelIndicatorProps {
  level: SkillLevel;
  className?: string;
}

/**
 * Expertise meter, rendered as four segmented dots instead of a filled
 * progress bar — deliberately discrete rather than continuous, since
 * proficiency here is a tier ("Advanced"), not a measured percentage.
 */
export function SkillLevelIndicator({ level, className }: SkillLevelIndicatorProps) {
  const { label, tier } = LEVEL_META[level];

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex items-center gap-1" role="img" aria-label={`Skill level: ${label}`}>
        {TIERS.map((dot) => (
          <span
            key={dot}
            aria-hidden="true"
            className={cn(
              'h-1.5 w-1.5 rounded-full transition-colors duration-300',
              dot <= tier ? 'bg-primary shadow-glow-xs' : 'bg-white/10'
            )}
          />
        ))}
      </div>
      <span className="text-2xs font-medium uppercase tracking-wide text-muted">{label}</span>
    </div>
  );
}

interface SkillMetaBadgeProps {
  children: ReactNode;
  className?: string;
}

/** Small glass pill for supporting meta — years of experience, project count. */
export function SkillMetaBadge({ children, className }: SkillMetaBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-border bg-white/[0.03] px-2.5 py-1 text-2xs font-medium text-muted',
        className
      )}
    >
      {children}
    </span>
  );
}
