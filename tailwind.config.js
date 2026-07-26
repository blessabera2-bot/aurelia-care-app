/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#20281F',
        bg: '#F6F3EC',
        surface: '#FBFAF6',
        pine: '#2F5D50',
        'pine-dark': '#213F37',
        clay: '#B5654A',
        line: '#E1DCCB',
        muted: '#6F7A6A',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        card: '14px',
        frame: '28px',
      },
    },
  },
  plugins: [],
}
