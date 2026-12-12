/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm dark ramp: a backend console at night
        deep: '#12110f',
        canvas: '#161513',
        card: '#1c1a18',
        raised: '#262421',
        line: 'rgba(239, 233, 222, 0.08)',
        'line-strong': 'rgba(239, 233, 222, 0.16)',
        fg: {
          DEFAULT: '#efe9de',
          2: '#a9a59d',
          3: '#8e8a83',
        },
        // One accent: warm terminal amber
        accent: '#e0a85a',
        ok: '#7fbf8e',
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
