import type { ReactNode, HTMLAttributes } from 'react';

// ─── Generic props ────────────────────────────────────────────────────────────

export interface BaseProps {
  className?: string;
  children?: ReactNode;
}

export interface WithId {
  id?: string;
}

export interface WithAria extends HTMLAttributes<HTMLElement> {
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

// ─── Layout ───────────────────────────────────────────────────────────────────

export type ContainerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type SectionSpacing = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AlignmentType = 'left' | 'center' | 'right';

// ─── Typography ───────────────────────────────────────────────────────────────

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type HeadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
export type FontWeight = 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
export type TrackingPreset = 'tightest' | 'tight' | 'normal' | 'wide';

// ─── Buttons ──────────────────────────────────────────────────────────────────

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'outline'
  | 'accent'
  | 'highlight'
  | 'destructive'
  | 'link';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl' | 'icon' | 'icon-sm' | 'icon-lg';

// ─── Badges ───────────────────────────────────────────────────────────────────

export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'accent'
  | 'highlight'
  | 'outline'
  | 'success'
  | 'warning'
  | 'error';

// ─── Cards ────────────────────────────────────────────────────────────────────

export type CardVariant = 'default' | 'glass' | 'bordered' | 'gradient' | 'elevated';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl';

// ─── Icon buttons ─────────────────────────────────────────────────────────────

export type IconButtonVariant = 'default' | 'ghost' | 'primary' | 'accent' | 'outline';
export type IconButtonSize = 'sm' | 'md' | 'lg';

// ─── Gradient text ────────────────────────────────────────────────────────────

export type GradientVariant =
  | 'primary'
  | 'accent'
  | 'highlight'
  | 'aurora'
  | 'ember'
  | 'ocean'
  | 'warm';

// ─── Section title ────────────────────────────────────────────────────────────

export type SectionTitleSize = 'sm' | 'md' | 'lg';

// ─── Animation ────────────────────────────────────────────────────────────────

export type AnimationDirection = 'up' | 'down' | 'left' | 'right' | 'none';
export type AnimationVariant = 'fadeUp' | 'fadeIn' | 'scaleIn' | 'blurIn' | 'slideUp';
