import { ImageResponse } from 'next/og';

// Edge runtime avoids a Node.js-runtime-only bug in the bundled @vercel/og
// asset resolver (throws `TypeError: Invalid URL` on Windows) — it's also
// the runtime Next.js recommends for ImageResponse routes generally.
export const runtime = 'edge';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/**
 * Apple touch icon — same generated-icon approach as `app/icon.tsx`, sized
 * for iOS home-screen bookmarks (which apply their own corner rounding, so
 * this fills the full square rather than pre-rounding it).
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#030712',
          fontFamily: 'system-ui, sans-serif',
          fontWeight: 700,
          fontSize: 96,
          color: '#F9FAFB',
        }}
      >
        K<span style={{ color: '#4F46E5' }}>.</span>
      </div>
    ),
    { ...size }
  );
}
