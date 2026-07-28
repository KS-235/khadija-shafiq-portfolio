import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';

/**
 * Space Grotesk — Display/Heading font
 * Geometric, modern, slightly quirky. Perfect for tech/AI portfolio.
 */
export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  preload: true,
});

/**
 * Inter — Body text font
 * Extremely legible at all sizes, designed for screens.
 */
export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  axes: ['opsz'],
  preload: true,
});

/**
 * JetBrains Mono — Code/monospace font
 * Ligature-rich, developer-grade readability.
 */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  preload: false, // Only used in code blocks, lazy-load is fine
});

/**
 * Combined className string for the <html> element.
 * Apply all three font CSS variables at once.
 */
export const fontVariables = [
  spaceGrotesk.variable,
  inter.variable,
  jetbrainsMono.variable,
].join(' ');
