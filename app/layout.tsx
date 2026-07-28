import type { Metadata, Viewport } from 'next';
import { fontVariables } from '@/lib/fonts';
import { siteConfig } from '@/config/site';
import { getJsonLd } from '@/lib/seo';
import { Providers } from './providers';
import '@/styles/globals.css';

// ─── SEO metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  // Title template — individual pages override the `default` segment
  title: {
    default:  siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,
  keywords:    [...siteConfig.keywords],

  authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
  creator: siteConfig.author.name,

  // Canonical URL
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: '/' },

  // Open Graph — images come from app/opengraph-image.tsx (generated at
  // request time, not a static file), so no `images` field is set here.
  openGraph: {
    type:        'website',
    locale:      'en_US',
    url:         siteConfig.url,
    siteName:    siteConfig.name,
    title:       siteConfig.title,
    description: siteConfig.description,
  },

  // Twitter / X card — falls back to app/opengraph-image.tsx for the image
  twitter: {
    card:        'summary_large_image',
    site:        siteConfig.twitterHandle,
    creator:     siteConfig.twitterHandle,
    title:       siteConfig.title,
    description: siteConfig.description,
  },

  // Indexing
  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:              true,
      follow:             true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet':       -1,
    },
  },

  // Favicons come from app/icon.tsx + app/apple-icon.tsx (generated at
  // request time) — no manual `icons` field needed.
  manifest: '/site.webmanifest',
};

// ─── Viewport ────────────────────────────────────────────────────────────────

export const viewport: Viewport = {
  themeColor:     '#030712',
  width:          'device-width',
  initialScale:   1,
  maximumScale:   5,   // Allow zoom for a11y — don't lock to 1
  userScalable:   true,
};

// ─── Layout ───────────────────────────────────────────────────────────────────

interface RootLayoutProps {
  children: React.ReactNode;
}

/**
 * Root layout — rendered once for every route.
 *
 * - Applies all three font CSS variables to <html>
 * - `suppressHydrationWarning` prevents next-themes mismatch noise — it
 *   adds the resolved `light`/`dark` class to <html> on the client before
 *   React hydrates, based on `storageKey` / system preference
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={fontVariables}
      suppressHydrationWarning
    >
      <body className="bg-background text-text font-body antialiased overflow-x-hidden selection:bg-primary/30 selection:text-text">
        {/* Person + WebSite structured data for search engines */}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getJsonLd()).replace(/</g, '\\u003c'),
          }}
        />

        <Providers>
          {/* Skip-to-content link for keyboard users */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-button focus:text-sm focus:font-medium"
          >
            Skip to main content
          </a>

          {children}
        </Providers>
      </body>
    </html>
  );
}
