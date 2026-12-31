/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#071426',
        navy: '#102C54',
        electric: { DEFAULT: '#2563EB', dark: '#1D4FD1', soft: '#E8EFFE' },
        cyan: '#06B6D4',
        tint: '#F5F8FC',
        line: '#DCE5F0',
        // `muted` is the brief's secondary text colour. It only reaches 4.46:1 on the tinted
        // background, so tinted surfaces switch to a slightly deeper value (see .panel in index.css).
        muted: 'rgb(var(--muted) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Manrope Variable"', 'Manrope', '"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        // Small blur: large ones are slow to draw on phones.
        card: '0 10px 20px -12px rgba(7,20,38,.22)',
        lift: '0 24px 48px -28px rgba(7,20,38,.35)',
        frame: '0 32px 64px -36px rgba(7,20,38,.38)',
      },
      borderRadius: { panel: '1.25rem' },
      transitionTimingFunction: { out: 'cubic-bezier(.22,1,.36,1)' },
    },
  },
  plugins: [],
}
