'use client';

import type { KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks';
import { cn } from '@/lib/utils';
import { getGalleryIcon } from './icons';
import type { ProjectGalleryItem } from '@/types';

interface CaseStudyLightboxProps {
  items: ProjectGalleryItem[];
  /** Index into `items` currently shown, or `null` when the lightbox is closed */
  index: number | null;
  projectTitle: string;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Full-screen gallery preview: a Radix `Dialog` (native focus trap + Escape
 * to close + `aria-modal`) whose overlay and content are `forceMount`-ed so
 * Framer Motion's `AnimatePresence` can drive a fade/scale/blur exit instead
 * of Radix's instant unmount. Left/right arrow keys move between images;
 * `prefers-reduced-motion` drops the scale/blur down to a plain cross-fade.
 */
export function CaseStudyLightbox({ items, index, projectTitle, onClose, onNavigate }: CaseStudyLightboxProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const open = index !== null;
  const currentIndex = index ?? 0;
  const current = open ? items[currentIndex] : undefined;

  function goToPrev(): void {
    onNavigate((currentIndex - 1 + items.length) % items.length);
  }

  function goToNext(): void {
    onNavigate((currentIndex + 1) % items.length);
  }

  function handleKeyDown(e: KeyboardEvent): void {
    if (!open) return;
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'ArrowLeft') goToPrev();
  }

  const contentTransition = prefersReducedMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, scale: 0.94, filter: 'blur(8px)' },
        animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
        exit: { opacity: 0, scale: 0.96, filter: 'blur(6px)' },
      };

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <AnimatePresence>
        {open && current && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-modal bg-background/80 backdrop-blur-md"
              />
            </Dialog.Overlay>

            <Dialog.Content
              asChild
              forceMount
              onKeyDown={handleKeyDown}
              aria-label={`${projectTitle} gallery preview`}
            >
              <motion.div
                {...contentTransition}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-modal flex flex-col items-center justify-center p-4 sm:p-8"
              >
                <Dialog.Title className="sr-only">
                  {projectTitle} — {current.label}
                </Dialog.Title>

                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close preview"
                    className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/40 text-text backdrop-blur-md transition-colors hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </Dialog.Close>

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={goToPrev}
                      className="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/40 text-text backdrop-blur-md transition-colors hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:left-6"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={goToNext}
                      className="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/40 text-text backdrop-blur-md transition-colors hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:right-6"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}

                <div
                  className={cn(
                    'relative aspect-[16/10] w-full max-w-4xl overflow-hidden rounded-card border border-white/10',
                    'bg-secondary shadow-luxury'
                  )}
                >
                  {current.image ? (
                    <Image
                      src={current.image}
                      alt={current.label}
                      fill
                      sizes="(min-width: 1024px) 900px, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <GalleryPlaceholder label={current.label} icon={current.icon} />
                  )}
                </div>

                <div className="mt-5 flex flex-col items-center gap-1">
                  <p className="text-sm font-medium text-text">{current.label}</p>
                  {items.length > 1 && (
                    <p className="text-xs text-muted">
                      {currentIndex + 1} / {items.length}
                    </p>
                  )}
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

function GalleryPlaceholder({ label, icon }: { label: string; icon?: string }) {
  const Icon = getGalleryIcon(icon);
  return (
    <div
      className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/30 via-accent/15 to-transparent"
      role="img"
      aria-label={`${label} — preview placeholder`}
    >
      <Icon className="h-16 w-16 text-white/30" strokeWidth={1} aria-hidden="true" />
    </div>
  );
}
