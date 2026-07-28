'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Maximize2 } from 'lucide-react';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';
import { CaseStudyLightbox } from './CaseStudyLightbox';
import { getGalleryIcon } from './icons';
import type { ProjectGalleryItem } from '@/types';

interface CaseStudyGalleryProps {
  items: ProjectGalleryItem[];
  projectTitle: string;
}

/**
 * Grid of gallery tiles — real screenshots once `item.image` is set,
 * otherwise a themed icon placeholder so the section still feels
 * intentional before real assets exist. Each tile zooms slightly on hover
 * and opens `CaseStudyLightbox` at its own index on click.
 */
export function CaseStudyGallery({ items, projectTitle }: CaseStudyGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3"
        aria-label={`${projectTitle} gallery`}
      >
        {items.map((item, i) => {
          const Icon = getGalleryIcon(item.icon);
          return (
            <motion.li key={item.label} variants={staggerItem}>
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                aria-label={`Open ${item.label} preview`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-card border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.label}
                    fill
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-secondary bg-gradient-to-br from-primary/25 via-accent/10 to-transparent transition-transform duration-500 ease-out group-hover:scale-110">
                    <Icon className="h-9 w-9 text-white/25" strokeWidth={1} aria-hidden="true" />
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-background/90 via-background/10 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-text">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.label}
                  </span>
                </div>
              </button>
            </motion.li>
          );
        })}
      </motion.ul>

      <CaseStudyLightbox
        items={items}
        index={lightboxIndex}
        projectTitle={projectTitle}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
