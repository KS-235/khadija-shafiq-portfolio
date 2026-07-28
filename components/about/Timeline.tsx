'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import type { TimelineItem } from '@/types';

interface TimelineProps {
  items: TimelineItem[];
}

/**
 * Vertical journey timeline. A gradient line grows down the left edge as
 * the block scrolls through the viewport (tracked via `useScroll` against
 * `trackRef`), while each entry fades and slides in independently the
 * first time it comes into view — two complementary "animate while
 * scrolling" effects instead of one big reveal.
 */
export function Timeline({ items }: TimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.85', 'end 0.4'],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 22,
    restDelta: 0.001,
  });

  return (
    <div className="w-full">
      <h3 className="mb-6 text-center font-heading text-xs font-semibold uppercase tracking-widest text-muted lg:text-left">
        My Journey
      </h3>

      <div ref={trackRef} className="relative pl-8 sm:pl-10">
        {/* Static track */}
        <div
          className="absolute bottom-1 left-[9px] top-1 w-px bg-white/10 sm:left-[11px]"
          aria-hidden="true"
        />
        {/* Scroll-driven progress line */}
        <motion.div
          className="absolute bottom-1 left-[9px] top-1 w-px origin-top bg-gradient-to-b from-primary via-accent to-highlight sm:left-[11px]"
          style={{ scaleY: lineProgress }}
          aria-hidden="true"
        />

        <ol className="relative flex flex-col gap-10">
          {items.map((item, i) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-left"
            >
              <span className="absolute -left-8 top-1 flex h-5 w-5 items-center justify-center rounded-full border border-primary/40 bg-background shadow-glow-sm sm:-left-10">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              </span>
              <h4 className="font-heading text-base font-semibold text-text sm:text-lg">
                {item.title}
              </h4>
              {item.description && (
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
