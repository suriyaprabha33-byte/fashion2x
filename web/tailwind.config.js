/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080808',
        carbon: '#151515',
        graphite: '#1E1E1E',
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E6CA6B',
          dark: '#A88924',
        },
        silver: {
          DEFAULT: '#C0C0C0',
          muted: '#8C8C8C',
        },
        ivory: '#FFFFFF',
        ash: '#A0A0A0',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        futuristic: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.24em',
        editorial: '0.16em',
      },
      boxShadow: {
        gold: '0 0 28px rgba(212, 175, 55, 0.18)',
        'gold-sm': '0 0 14px rgba(212, 175, 55, 0.14)',
        elevated: '0 24px 60px rgba(0, 0, 0, 0.65)',
      },
      backgroundImage: {
        'gold-hairline': 'linear-gradient(90deg, transparent, rgba(212,175,55,0.65), transparent)',
        'silver-hairline': 'linear-gradient(90deg, transparent, rgba(192,192,192,0.35), transparent)',
      },
    },
  },
  plugins: [],
};
