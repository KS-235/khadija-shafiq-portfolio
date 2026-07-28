import Link from 'next/link';
import { ArrowLeft, ArrowRight, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui';
import type { Project } from '@/types';

interface CaseStudyNavProps {
  previous: Project;
  next: Project;
}

/**
 * Closing nav for a case-study page — Previous / Next project (wrapping
 * around the full project list) flanking a "Back to Portfolio" button.
 * Both side links are only ever missing if there's a single project in the
 * data, which the page guards against before rendering this.
 */
export function CaseStudyNav({ previous, next }: CaseStudyNavProps) {
  return (
    <nav aria-label="Case study navigation" className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
      <Link
        href={previous.caseStudy ?? '/#projects'}
        className="group glass card-shine flex items-center gap-3 rounded-card px-5 py-4 transition-colors duration-300 hover:border-primary/30 sm:order-1"
      >
        <ArrowLeft className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-2xs font-medium uppercase tracking-wide text-muted">Previous Project</p>
          <p className="truncate text-sm font-semibold text-text">{previous.title}</p>
        </div>
      </Link>

      <div className="flex items-center justify-center sm:order-2">
        <Button asChild variant="secondary" size="md">
          <Link href="/#projects">
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            Back to Portfolio
          </Link>
        </Button>
      </div>

      <Link
        href={next.caseStudy ?? '/#projects'}
        className="group glass card-shine flex items-center justify-end gap-3 rounded-card px-5 py-4 text-right transition-colors duration-300 hover:border-primary/30 sm:order-3"
      >
        <div className="min-w-0">
          <p className="text-2xs font-medium uppercase tracking-wide text-muted">Next Project</p>
          <p className="truncate text-sm font-semibold text-text">{next.title}</p>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
    </nav>
  );
}
