/** @type {import('tailwindcss').Config} */

/* ============================================================================
   Atlas — tailwind.config.js
   Theme tokens mirror the CSS variables in globals.css. Colors are referenced
   as rgb(var(--x) / <alpha-value>) so Tailwind opacity modifiers stay live
   (e.g. `text-fg/60`, `bg-surface/80`, `border-line/50`).
   Aesthetic: minimal dark editorial portfolio (landing.love / Yuta Abe).
   ========================================================================== */

// Helper: bind a CSS-var color triplet to Tailwind's alpha pipeline.
const withAlpha = (varName) => `rgb(var(${varName}) / <alpha-value>)`;

module.exports = {
  // Dark-only site — no toggle. We don't gate on `.dark`; tokens are dark.
  darkMode: 'class',

  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
    './data/**/*.{js,ts}',
  ],

  theme: {
    // ---- Color: single source of truth lives in globals.css :root ----
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',

      bg:            withAlpha('--bg'),
      'bg-elevated': withAlpha('--bg-elevated'),
      surface:       withAlpha('--surface'),
      'surface-hover': withAlpha('--surface-hover'),
      line:          withAlpha('--line'),
      'line-strong': withAlpha('--line-strong'),

      fg:        withAlpha('--fg'),
      'fg-strong': withAlpha('--fg-strong'),
      muted:     withAlpha('--muted'),
      faint:     withAlpha('--faint'),

      bone:      withAlpha('--bone'),
      signal:    withAlpha('--signal'),
      accent:    withAlpha('--accent'),
      'accent-fg': withAlpha('--accent-fg'),

      positive:  withAlpha('--positive'),
      focus:     withAlpha('--focus'),

      // Convenience aliases
      black: '#000000',
      white: '#ffffff',
    },

    // ---- Type families bound to next/font CSS variables ----
    fontFamily: {
      display: 'var(--font-display)',
      sans:    'var(--font-sans)',
      mono:    'var(--font-mono)',
    },

    // ---- Fluid type scale (matches globals.css clamps) ----
    fontSize: {
      xs:   ['var(--text-xs)',   { lineHeight: '1.4' }],
      sm:   ['var(--text-sm)',   { lineHeight: '1.5' }],
      base: ['var(--text-base)', { lineHeight: 'var(--leading-normal)' }],
      lg:   ['var(--text-lg)',   { lineHeight: 'var(--leading-snug)' }],
      xl:   ['var(--text-xl)',   { lineHeight: 'var(--leading-snug)' }],
      '2xl': ['var(--text-2xl)', { lineHeight: 'var(--leading-tight)' }],
      '3xl': ['var(--text-3xl)', { lineHeight: 'var(--leading-tight)' }],
      '4xl': ['var(--text-4xl)', { lineHeight: 'var(--leading-none)' }],
      '5xl': ['var(--text-5xl)', { lineHeight: 'var(--leading-none)' }],
    },

    letterSpacing: {
      tighter: 'var(--tracking-tighter)',
      tight:   'var(--tracking-tight)',
      normal:  'var(--tracking-normal)',
      wide:    'var(--tracking-wide)',
      label:   'var(--tracking-label)',
    },

    lineHeight: {
      none:    'var(--leading-none)',
      tight:   'var(--leading-tight)',
      snug:    'var(--leading-snug)',
      normal:  'var(--leading-normal)',
      relaxed: 'var(--leading-relaxed)',
    },

    extend: {
      // ---- Layout widths ----
      maxWidth: {
        container:    'var(--container)',
        measure:      'var(--measure)',
        'measure-wide': 'var(--measure-wide)',
      },

      // ---- Spacing: section/block rhythm + page gutter ----
      spacing: {
        gutter:  'var(--gutter)',
        block:   'var(--space-block)',
        section: 'var(--space-section)',
      },

      // ---- Radius ----
      borderRadius: {
        sm:   'var(--radius-sm)',
        DEFAULT: 'var(--radius)',
        lg:   'var(--radius-lg)',
        full: 'var(--radius-full)',
      },

      // ---- Motion ----
      transitionTimingFunction: {
        'out-expo':  'var(--ease-out-expo)',
        'out-quint': 'var(--ease-out-quint)',
        'in-out':    'var(--ease-in-out)',
        'out-soft':  'var(--ease-out-soft)',
      },
      transitionDuration: {
        fast:   '200ms',
        base:   '400ms',
        slow:   '700ms',
        slower: '1100ms',
      },

      // ---- Effects ----
      boxShadow: {
        pop: 'var(--shadow-pop)',
      },
      zIndex: {
        nav: '40', overlay: '50', grain: '60', cursor: '80', preloader: '90',
      },

      // ---- Animation (pairs with keyframes in globals.css) ----
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(1.5rem)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        blink: { '50%': { opacity: '0' } },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        'fade-up':   'fade-up var(--dur-slow) var(--ease-out-expo) both',
        marquee:     'marquee 28s linear infinite',
        blink:       'blink 1.1s steps(1) infinite',
        'spin-slow': 'spin-slow 12s linear infinite',
      },

      // Reading-measure for the typography plugin / prose blocks
      typography: null,
    },
  },

  plugins: [],
};
