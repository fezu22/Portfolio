/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      // Contrast notes (WCAG AA): ink/paper 16.6, muted/paper 6.1, cobalt/paper 5.6,
      // white/cobalt 6.3, ink/marker 12.9, cobalt-soft/ink 8.0, muted-dark/ink 8.2
      colors: {
        paper: '#F5F2EB',
        card: '#FFFFFF',
        ink: { DEFAULT: '#111318', 2: '#1B1E25' },
        muted: { DEFAULT: '#585B63', dark: '#A9ACB4' },
        cobalt: { DEFAULT: '#2B4BEE', dark: '#1F38C4', soft: '#8FA6FF' },
        marker: '#FFD23F',
        line: 'rgba(17,19,24,0.12)',
      },
      maxWidth: {
        page: '76rem',
      },
    },
  },
  plugins: [],
}
