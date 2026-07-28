import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

/**
 * Minimal sticky header for case-study pages — deliberately not the full
 * marketing `Navbar` (its `#hero` / `#contact` anchor links only resolve on
 * the homepage). Just an immediate way back to the portfolio and the brand
 * mark, glassy and unobtrusive over the hero below it.
 */
export function CaseStudyTopBar() {
  return (
    <header className="glass-md sticky top-0 z-sticky">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8 xl:px-12">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-text"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden="true" />
          Back to Portfolio
        </Link>

        <Link
          href="/"
          className="font-heading text-lg font-semibold tracking-tight text-text transition-opacity hover:opacity-80"
        >
          Khadija<span className="text-primary">.</span>
        </Link>
      </div>
    </header>
  );
}
