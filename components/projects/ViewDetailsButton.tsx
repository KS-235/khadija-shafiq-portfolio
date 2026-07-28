'use client';

import { Eye } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib/utils';

interface ViewDetailsButtonProps {
  /** Case-study URL — omit to render a disabled "coming soon" state */
  href?: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * CTA used for "View Details" / "View Case Study" across the featured card,
 * grid cards, and hover overlay. Individual project detail pages don't
 * exist yet, so this renders disabled (with a "Soon" hint) until a project
 * sets `caseStudy` — at that point it becomes a real link automatically,
 * with no call-site changes needed once that phase ships.
 */
export function ViewDetailsButton({
  href,
  label = 'View Details',
  size = 'sm',
  className,
}: ViewDetailsButtonProps) {
  if (!href) {
    return (
      <Button
        type="button"
        variant="ghost"
        size={size}
        disabled
        leftIcon={<Eye className="h-4 w-4" aria-hidden="true" />}
        title="Case study coming soon"
        className={cn('gap-1.5', className)}
      >
        {label}
        <span className="text-2xs font-normal text-muted">Soon</span>
      </Button>
    );
  }

  return (
    <Button asChild variant="outline" size={size} className={className}>
      <a href={href}>
        <Eye className="h-4 w-4" aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}
