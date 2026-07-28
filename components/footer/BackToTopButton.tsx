'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { IconButton } from '@/components/ui';
import { useLenis } from '@/components/layout';
import { useScrollProgress } from '@/hooks';
import { Z_INDEX } from '@/lib/constants';

const SHOW_AFTER_PX = 480;

/**
 * Floating "back to top" button — fixed position, appears once the page is
 * scrolled past `SHOW_AFTER_PX`. Reuses the site's existing scroll
 * primitives throughout: `useScrollProgress`'s page-level `scrollY` motion
 * value drives visibility, and the scroll-to-top action uses the exact same
 * `useLenis()` + `scrollTo`/`scrollIntoView` fallback pattern as the
 * Navbar and Hero's scroll indicator.
 */
export function BackToTopButton() {
  const { scrollY } = useScrollProgress();
  const lenis = useLenis();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > SHOW_AFTER_PX);
  });

  function scrollToTop(): void {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6"
          style={{ zIndex: Z_INDEX.sticky }}
        >
          <IconButton
            icon={<ArrowUp className="h-4 w-4" aria-hidden="true" />}
            tooltip="Back to top"
            tooltipSide="left"
            variant="default"
            size="icon-lg"
            className="glass shadow-card-hover"
            onClick={scrollToTop}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
