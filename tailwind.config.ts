import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './styles/**/*.css',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // ─── Color Palette ──────────────────────────────────────────────
      // RGB triplets allow Tailwind opacity modifiers (bg-primary/20 etc.)
      colors: {
        background: 'rgb(var(--color-background) / <alpha-value>)',
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        primary: {
          DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
          foreground: '#FFFFFF',
        },
        accent: {
          DEFAULT: 'rgb(var(--color-accent) / <alpha-value>)',
          foreground: '#000000',
        },
        highlight: {
          DEFAULT: 'rgb(var(--color-highlight) / <alpha-value>)',
          foreground: '#FFFFFF',
        },
        text: 'rgb(var(--color-text) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        foreground: 'rgb(var(--color-text) / <alpha-value>)',

        // Transparent card/border — fixed alpha, theme-reactive tint (white
        // wash in dark mode, ink wash in light mode via --color-*-rgb)
        card: {
          DEFAULT: 'rgb(var(--color-card-rgb) / 0.05)',
          foreground: 'rgb(var(--color-text) / <alpha-value>)',
        },
        border: 'rgb(var(--color-border-rgb) / 0.08)',
        input: 'rgb(var(--color-border-rgb) / 0.08)',
        ring: 'rgb(var(--color-primary) / 0.6)',
      },

      // ─── Typography ─────────────────────────────────────────────────
      fontFamily: {
        heading: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'Menlo', 'Monaco', 'monospace'],
      },

      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },

      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
        tight: '-0.02em',
      },

      // ─── Border Radius ──────────────────────────────────────────────
      borderRadius: {
        button: '16px',
        card: '24px',
        input: '16px',
        tag: '8px',
        none: '0',
        sm: '4px',
        DEFAULT: '8px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
        full: '9999px',
      },

      // ─── Box Shadows (luxury, soft, no harsh edges) ──────────────────
      boxShadow: {
        'glow-xs': '0 0 12px rgba(79, 70, 229, 0.12)',
        'glow-sm': '0 0 20px rgba(79, 70, 229, 0.15)',
        glow: '0 0 40px rgba(79, 70, 229, 0.2)',
        'glow-lg': '0 0 60px rgba(79, 70, 229, 0.28)',
        'glow-xl': '0 0 80px rgba(79, 70, 229, 0.35)',
        'glow-accent': '0 0 40px rgba(6, 182, 212, 0.2)',
        'glow-accent-lg': '0 0 60px rgba(6, 182, 212, 0.28)',
        'glow-highlight': '0 0 40px rgba(168, 85, 247, 0.2)',
        'glow-highlight-lg': '0 0 60px rgba(168, 85, 247, 0.28)',
        card: '0 4px 24px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 8px 40px rgba(0, 0, 0, 0.5), 0 2px 4px rgba(0, 0, 0, 0.3)',
        luxury: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
        'inner-glow': 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'inner-border': 'inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
        none: 'none',
      },

      // ─── Background Images ───────────────────────────────────────────
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-mesh':
          'radial-gradient(ellipse 80% 50% at 20% -20%, rgba(79, 70, 229, 0.15) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(6, 182, 212, 0.1) 0%, transparent 50%), radial-gradient(ellipse 40% 30% at 60% 50%, rgba(168, 85, 247, 0.07) 0%, transparent 40%)',
        shimmer:
          'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
        'card-shine':
          'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 60%)',
        'primary-gradient': 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
        'accent-gradient': 'linear-gradient(135deg, #06B6D4 0%, #0EA5E9 100%)',
        'full-gradient': 'linear-gradient(135deg, #4F46E5 0%, #06B6D4 50%, #A855F7 100%)',
      },

      // ─── Spacing extras ─────────────────────────────────────────────
      spacing: {
        '4.5': '1.125rem',
        '13': '3.25rem',
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
      },

      // ─── Screens ────────────────────────────────────────────────────
      screens: {
        xs: '480px',
        ultra: '1920px',
      },

      // ─── Animations ─────────────────────────────────────────────────
      animation: {
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-down': 'fade-down 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-left': 'fade-left 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-right': 'fade-right 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'scale-in': 'scale-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'gradient-shift': 'gradient-shift 6s ease infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'bounce-subtle': 'bounce-subtle 2s ease-in-out infinite',
      },

      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-down': {
          '0%': { opacity: '0', transform: 'translateY(-24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-left': {
          '0%': { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'fade-right': {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },

      // ─── Z-index scale ───────────────────────────────────────────────
      zIndex: {
        hide: '-1',
        base: '0',
        raised: '1',
        dropdown: '1000',
        sticky: '1100',
        overlay: '1200',
        modal: '1300',
        popover: '1400',
        toast: '1500',
        tooltip: '1600',
      },
    },
  },
  plugins: [],
};

export default config;
