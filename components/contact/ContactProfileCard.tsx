import Image from 'next/image';
import { UserRound } from 'lucide-react';
import { personalInfo } from '@/data';

/**
 * Small profile-image placeholder for the Contact section's info column —
 * the exact glass-frame recipe from `AboutVisual` (`border-gradient`,
 * `noise`, `rounded-card`, `shadow-luxury`, `UserRound` fallback), scaled
 * down and without the pointer-tilt/floating-chip flourishes, since here
 * it's a supporting element rather than the section's centerpiece.
 */
export function ContactProfileCard() {
  return (
    <div className="relative mx-auto w-full max-w-[160px] sm:mx-0">
      <div
        className="glow-orb absolute inset-0 -z-10 bg-full-gradient opacity-20 animate-pulse-glow"
        aria-hidden="true"
      />

      <div className="border-gradient noise relative aspect-[4/5] overflow-hidden rounded-card border border-white/10 bg-white/[0.03] shadow-luxury backdrop-blur-2xl">
        {personalInfo.avatar ? (
          <Image
            src={personalInfo.avatar}
            alt={`Portrait of ${personalInfo.name}`}
            fill
            loading="lazy"
            sizes="160px"
            className="object-cover"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-full-gradient/10">
            <UserRound className="h-12 w-12 text-white/20" strokeWidth={1} aria-hidden="true" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
      </div>
    </div>
  );
}
