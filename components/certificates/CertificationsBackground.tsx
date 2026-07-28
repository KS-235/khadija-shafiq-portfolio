import { SectionBackground, type BackgroundBlob } from '@/components/ui';

const BLOBS: BackgroundBlob[] = [
  {
    className: 'left-[-10%] top-[10%] h-[360px] w-[360px] bg-accent/10',
    duration: 27,
    x: [0, 22, -18, 0],
    y: [0, -16, 20, 0],
  },
  {
    className: 'right-[-12%] bottom-[4%] h-[360px] w-[360px] bg-primary/10',
    duration: 25,
    x: [0, -20, 16, 0],
    y: [0, 18, -14, 0],
  },
];

/**
 * Certifications & Achievements backdrop — the same mesh + glow-orb + noise
 * language as `AboutBackground`/`SkillsBackground`, recoloured (accent/
 * primary) so the section reads as its own space without introducing a new
 * background system.
 */
export function CertificationsBackground() {
  return <SectionBackground blobs={BLOBS} />;
}
