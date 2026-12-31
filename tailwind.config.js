/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
<<<<<<< HEAD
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
=======
        ink: '#102a43',
        muted: '#5f7388',
        brand: { 50: '#eef7ff', 100: '#d9edff', 200: '#b9dcf7', 500: '#2479b9', 600: '#0f5f9b', 700: '#0f4c81', 800: '#103f68' },
        accent: { 50: '#edfdf5', 500: '#24a36a', 600: '#178454' },
        violet: { 50: '#f5f3ff', 100: '#ede9fe', 500: '#7c5ce7', 600: '#6842d9' },
        cyan: { 50: '#ecfeff', 100: '#cffafe', 500: '#089fb5', 600: '#087f91' },
        coral: { 50: '#fff1f2', 100: '#ffe4e6', 500: '#f05d75', 600: '#dc405c' },
        amberx: { 50: '#fffbeb', 100: '#fef3c7', 500: '#e9a008', 600: '#c77d05' }
      },
      fontFamily: { sans: ['Inter', 'Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      boxShadow: { soft: '0 18px 48px -22px rgba(31,65,114,.3)', card: '0 12px 34px -22px rgba(31,65,114,.25)' }
    }
  },
  plugins: []
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
}
