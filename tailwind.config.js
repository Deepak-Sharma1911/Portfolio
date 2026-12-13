/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      // Every colour is a theme token (src/styles.css): RGB channels in a CSS variable,
      // so opacity modifiers like bg-accent/15 keep working in both themes.
      colors: {
        deep: 'rgb(var(--c-deep) / <alpha-value>)',
        canvas: 'rgb(var(--c-canvas) / <alpha-value>)',
        card: 'rgb(var(--c-card) / <alpha-value>)',
        raised: 'rgb(var(--c-raised) / <alpha-value>)',
        sidebar: 'rgb(var(--c-sidebar) / <alpha-value>)',
        plate: 'rgb(var(--c-plate) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        'line-strong': 'rgb(var(--c-line-strong) / <alpha-value>)',
        fg: {
          DEFAULT: 'rgb(var(--c-fg) / <alpha-value>)',
          2: 'rgb(var(--c-fg-2) / <alpha-value>)',
          3: 'rgb(var(--c-fg-3) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--c-accent) / <alpha-value>)',
          hover: 'rgb(var(--c-accent-hover) / <alpha-value>)',
          // Gold that is safe as text on the page background
          ink: 'rgb(var(--c-accent-ink) / <alpha-value>)',
        },
        'on-accent': {
          DEFAULT: 'rgb(var(--c-on-accent) / <alpha-value>)',
          hover: 'rgb(var(--c-on-accent-hover) / <alpha-value>)',
        },
        name: 'rgb(var(--c-name) / <alpha-value>)',
        ok: 'rgb(var(--c-ok) / <alpha-value>)',
        danger: 'rgb(var(--c-danger) / <alpha-value>)',
      },
      boxShadow: {
        float: 'var(--shadow-float)',
        pop: 'var(--shadow-pop)',
        soft: 'var(--shadow-soft)',
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'none' },
        },
        fill: {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        rise: 'rise 400ms cubic-bezier(0.22, 1, 0.36, 1) both',
        // Duration is set inline to match the carousel interval
        fill: 'fill linear both',
      },
    },
  },
  plugins: [],
}
