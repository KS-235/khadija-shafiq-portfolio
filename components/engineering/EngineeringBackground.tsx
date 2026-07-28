import { SectionBackground, type BackgroundBlob } from '@/components/ui';

const BLOBS: BackgroundBlob[] = [
  {
    className: 'right-[-10%] top-[6%] h-[360px] w-[360px] bg-primary/10',
    duration: 24,
    x: [0, -24, 18, 0],
    y: [0, 16, -18, 0],
  },
  {
    className: 'left-[-12%] bottom-[8%] h-[360px] w-[360px] bg-highlight/10',
    duration: 29,
    x: [0, 22, -16, 0],
    y: [0, -18, 16, 0],
  },
];

/**
 * Engineering & Open Source backdrop — the same mesh + glow-orb + noise
 * language as every other section background (`AboutBackground`,
 * `SkillsBackground`, `CertificationsBackground`), recoloured (primary/
 * highlight) so this section reads as its own space without a new
 * background system.
 */
export function EngineeringBackground() {
  return <SectionBackground blobs={BLOBS} />;
}
