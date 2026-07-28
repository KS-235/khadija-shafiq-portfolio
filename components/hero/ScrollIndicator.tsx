'use client';

import { motion } from 'framer-motion';
import { useLenis } from '@/components/layout';
import { SECTION_IDS } from '@/lib/constants';

/**
 * Bouncing "scroll" cue anchored to the bottom of the hero. Smooth-scrolls
 * to the About section via Lenis when available; no-ops gracefully if that
 * section doesn't exist in the DOM yet.
 */
export function ScrollIndicator() {
  const lenis = useLenis();

  function handleClick(): void {
    const target = document.getElementById(SECTION_IDS.about);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { duration: 1.4 });
    else target.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.8 }}
      className="group absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full"
      aria-label="Scroll to About section"
    >
      <span className="text-2xs font-medium uppercase tracking-widest">Scroll</span>
      <span className="flex h-9 w-6 items-start justify-center rounded-full border border-border p-1.5 group-hover:border-white/20">
        <motion.span
          className="h-1.5 w-1.5 rounded-full bg-current"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
    </motion.button>
  );
}
