import { ImageResponse } from 'next/og';

// Edge runtime avoids a Node.js-runtime-only bug in the bundled @vercel/og
// asset resolver (throws `TypeError: Invalid URL` on Windows) — it's also
// the runtime Next.js recommends for ImageResponse routes generally.
export const runtime = 'edge';
export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

/**
 * Favicon, generated at request time instead of a static binary asset —
 * `public/` had no favicon.ico/16x16 PNG, so `metadata.icons` in
 * `app/layout.tsx` was pointing at files that 404'd. This file-convention
 * icon replaces that manual config entirely (Next.js wires the `<link
 * rel="icon">` tag automatically) and needs no new dependency — `next/og`
 * ships with Next.js.
 */
export default function Icon() {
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
          borderRadius: 8,
          fontFamily: 'system-ui, sans-serif',
          fontWeight: 700,
          fontSize: 20,
          color: '#F9FAFB',
        }}
      >
        K<span style={{ color: '#4F46E5' }}>.</span>
      </div>
    ),
    { ...size }
  );
}
