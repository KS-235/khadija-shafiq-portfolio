import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// ─── Tailwind class merging ──────────────────────────────────────────────────

/**
 * Merge Tailwind CSS classes without conflicts.
 * Combines clsx (conditional logic) + tailwind-merge (deduplication).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ─── Date / Time ─────────────────────────────────────────────────────────────

/**
 * Format a date value to a human-readable string.
 * @example formatDate('2024-01-15') → "January 2024"
 */
export function formatDate(
  date: string | Date,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    ...options,
  });
}

/**
 * Format a date range (e.g., experience period).
 * @example formatDateRange('2022-01', '2024-06') → "Jan 2022 – Jun 2024"
 */
export function formatDateRange(start: string, end?: string): string {
  const startStr = formatDate(start, { year: 'numeric', month: 'short' });
  const endStr = end ? formatDate(end, { year: 'numeric', month: 'short' }) : 'Present';
  return `${startStr} – ${endStr}`;
}

// ─── String utilities ────────────────────────────────────────────────────────

/**
 * Convert a string to a URL-safe slug.
 * @example slugify('Hello World!') → "hello-world"
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncate a string to a max length with ellipsis.
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return `${text.slice(0, length).trimEnd()}…`;
}

/**
 * Capitalize the first letter of a string.
 */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// ─── Math utilities ──────────────────────────────────────────────────────────

/**
 * Clamp a value between a min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Linear interpolation between two values.
 * @param t — interpolation factor [0, 1]
 */
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

/**
 * Map a value from one range to another.
 * @example mapRange(0.5, 0, 1, 0, 100) → 50
 */
export function mapRange(
  value: number,
  fromMin: number,
  fromMax: number,
  toMin: number,
  toMax: number
): number {
  return ((value - fromMin) / (fromMax - fromMin)) * (toMax - toMin) + toMin;
}

// ─── Async utilities ─────────────────────────────────────────────────────────

/**
 * Promise-based delay.
 */
export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ─── URL utilities ───────────────────────────────────────────────────────────

/**
 * Detect whether a URL is external (starts with http:// or https://).
 */
export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//.test(url);
}

/**
 * Create an absolute URL from a path, using the site's base URL.
 */
export function absoluteUrl(path: string): string {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

// ─── Array utilities ─────────────────────────────────────────────────────────

/**
 * Group an array of objects by a key.
 */
export function groupBy<T>(
  array: T[],
  key: keyof T
): Record<string, T[]> {
  return array.reduce(
    (acc, item) => {
      const groupKey = String(item[key]);
      acc[groupKey] = [...(acc[groupKey] ?? []), item];
      return acc;
    },
    {} as Record<string, T[]>
  );
}

/**
 * Remove duplicate values from an array.
 */
export function unique<T>(array: T[]): T[] {
  return [...new Set(array)];
}

// ─── Type utilities ──────────────────────────────────────────────────────────

/**
 * Type-safe Object.keys.
 */
export function keys<T extends object>(obj: T): (keyof T)[] {
  return Object.keys(obj) as (keyof T)[];
}

// ─── Clipboard / validation ──────────────────────────────────────────────────

/**
 * Copies text to the clipboard. Resolves `false` (never throws) when the
 * Clipboard API is unavailable or the write is rejected — callers should
 * treat that as "silently didn't copy".
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** Minimal but reliable email shape check for client-side form validation. */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
