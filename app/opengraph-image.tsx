import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site';
import { personalInfo } from '@/data';

// Edge runtime avoids a Node.js-runtime-only bug in the bundled @vercel/og
// asset resolver (throws `TypeError: Invalid URL` on Windows) — it's also
// the runtime Next.js recommends for ImageResponse routes generally.
export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Open Graph / Twitter card image, generated at request time — `public/`
 * had no `og-image.png`, so `metadata.openGraph.images`/`twitter.images` in
 * `app/layout.tsx` were pointing at a 404. This file convention replaces
 * both (Next.js injects the correct `og:image`/`twitter:image` tags
 * automatically, and falls back to this same image for Twitter since no
 * separate `twitter-image.tsx` is defined).
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#030712',
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(79,70,229,0.35) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(6,182,212,0.25) 0%, transparent 50%)',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 72,
            fontWeight: 700,
            color: '#F9FAFB',
            letterSpacing: -2,
          }}
        >
          {personalInfo.name}
          <span style={{ color: '#4F46E5' }}>.</span>
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 24,
            fontSize: 32,
            fontWeight: 500,
            color: '#94A3B8',
          }}
        >
          {siteConfig.title.replace(`${personalInfo.name} — `, '')}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 40,
            fontSize: 24,
            color: '#4F46E5',
          }}
        >
          {personalInfo.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
