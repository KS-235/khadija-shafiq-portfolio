import { SectionBackground, type BackgroundBlob } from '@/components/ui';

const BLOBS: BackgroundBlob[] = [
  {
    className: 'left-[-10%] top-[10%] h-[360px] w-[360px] bg-accent/10',
    duration: 26,
    x: [0, 24, -18, 0],
    y: [0, -18, 14, 0],
  },
  {
    className: 'right-[-12%] bottom-[6%] h-[380px] w-[380px] bg-primary/10',
    duration: 30,
    x: [0, -22, 18, 0],
    y: [0, 16, -18, 0],
  },
];

/**
 * Closing CTA + Contact backdrop — the same mesh + glow-orb + noise
 * language as every other section background, recoloured (accent/primary)
 * so this final stretch of the page reads as its own space without a new
 * background system.
 */
export function ContactBackground() {
  return <SectionBackground blobs={BLOBS} />;
}
