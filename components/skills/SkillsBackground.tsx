import { SectionBackground, type BackgroundBlob } from '@/components/ui';

const BLOBS: BackgroundBlob[] = [
  {
    className: 'right-[-10%] top-[4%] h-[340px] w-[340px] bg-highlight/10',
    duration: 26,
    x: [0, -25, 15, 0],
    y: [0, 18, -12, 0],
  },
  {
    className: 'left-[-12%] bottom-[10%] h-[380px] w-[380px] bg-primary/10',
    duration: 30,
    x: [0, 28, -18, 0],
    y: [0, -18, 14, 0],
  },
];

/**
 * Skills section backdrop — same mesh + glow-orb + noise language as the
 * rest of the site, mirrored left/right and recoloured (primary/highlight
 * instead of accent/highlight) so the section reads as its own space
 * without breaking the established visual system.
 */
export function SkillsBackground() {
  return <SectionBackground blobs={BLOBS} />;
}
