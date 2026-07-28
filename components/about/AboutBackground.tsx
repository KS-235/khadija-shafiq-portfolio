import { SectionBackground, type BackgroundBlob } from '@/components/ui';

const BLOBS: BackgroundBlob[] = [
  {
    className: 'left-[-12%] top-[8%] h-[360px] w-[360px] bg-accent/10',
    duration: 24,
    x: [0, 30, -20, 0],
    y: [0, -20, 15, 0],
  },
  {
    className: 'right-[-14%] bottom-[6%] h-[380px] w-[380px] bg-highlight/10',
    duration: 28,
    x: [0, -25, 20, 0],
    y: [0, 20, -15, 0],
  },
];

/**
 * About section backdrop — a quieter sibling of the hero's AnimatedBackground.
 * Same visual language (mesh gradient, glow-orb blobs, noise) but fewer
 * blobs, slower drift, and lower opacity so it recedes behind the content
 * instead of competing with it. Top/bottom vignettes blend into the
 * sections above and below.
 */
export function AboutBackground() {
  return <SectionBackground blobs={BLOBS} />;
}
