import { Loader2 } from 'lucide-react';

/**
 * Route-level loading fallback, shown by Next.js while a page segment
 * suspends. Reuses the same spinner treatment `Button`'s own `loading`
 * state uses (`Loader2` + `animate-spin`) rather than a new one.
 */
export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background" aria-busy="true">
      <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
      <span className="sr-only">Loading…</span>
    </main>
  );
}
