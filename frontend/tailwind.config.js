/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF7',
        ink: '#161512',
        stone: '#6E6B63',
        hairline: '#E4E1D8',
        brass: '#9C7A3C',
        'brass-light': '#C7A868',
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.2em',
      },
      maxWidth: {
        content: '1280px',
      },
      boxShadow: {
        book: '0 18px 34px -18px rgba(22,21,18,0.35)',
      },
    },
  },
  plugins: [],
};
