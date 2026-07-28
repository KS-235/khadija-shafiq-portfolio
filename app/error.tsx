'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowLeft, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { GradientText } from '@/components/ui/GradientText';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Route-level error boundary — required to be a Client Component by
 * Next.js. Mirrors `not-found.tsx`'s exact layout/typography (large
 * decorative glyph, gradient-highlighted heading, one-line description,
 * button row) so an error state still reads as part of the same site
 * rather than a generic crash screen.
 */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Errors are only logged client-side here — swap for a real error
    // tracking integration (Sentry, etc.) when one exists.
    console.error(error);
  }, [error]);

  return (
    <main className="relative min-h-screen bg-background bg-mesh flex items-center justify-center px-4">
      <Container size="sm" className="flex flex-col items-center text-center gap-6">
        <AlertTriangle className="h-16 w-16 text-white/10" strokeWidth={1} aria-hidden="true" />

        <div className="flex flex-col gap-3">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-text tracking-tight">
            <GradientText variant="primary">Something went wrong</GradientText>
          </h1>
          <p className="text-muted text-base max-w-sm mx-auto leading-relaxed">
            An unexpected error occurred while rendering this page. You can try again, or head
            back to the homepage.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="primary" leftIcon={<RotateCw size={16} />} onClick={reset}>
            Try again
          </Button>
          <Button asChild variant="outline" leftIcon={<ArrowLeft size={16} />}>
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </Container>
    </main>
  );
}
