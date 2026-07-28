import { SectionBackground, type BackgroundBlob } from '@/components/ui';

const BLOBS: BackgroundBlob[] = [
  {
    className: 'left-1/2 top-0 h-[420px] w-[640px] -translate-x-1/2 bg-primary/10',
    duration: 32,
    x: [0, 40, -40, 0],
    y: [0, 25, -15, 0],
  },
];

/**
 * Projects section backdrop — the quietest of the three (Hero, About,
 * Projects) on purpose: this section's job is to let the project cards
 * carry the "wow", not the background. A single slow-drifting blob at low
 * opacity, the shared mesh gradient, and a grain texture; top/bottom
 * vignettes blend into the sections above and below.
 */
export function ProjectsBackground() {
  return <SectionBackground blobs={BLOBS} meshOpacity={30} noiseOpacity={40} />;
}
