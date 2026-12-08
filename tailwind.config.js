/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        lab: { 950: '#04060f', 900: '#070b1c', 800: '#0c1330', 700: '#141d45', 600: '#1f2b63' },
        cyan: { glow: '#5ee7ff' },
        violet: { glow: '#a78bfa' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        holo: '0 0 0 1px rgba(148,163,255,.18), 0 20px 60px -20px rgba(80,90,255,.45), inset 0 1px 0 rgba(255,255,255,.06)',
      },
    },
  },
  plugins: [],
}
