/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#0E0E0E',
          soft: '#1A1A1A',
          muted: '#525252',
          subtle: '#737373',
        },
        canvas: {
          DEFAULT: '#FFFFFF',
          warm: '#F6F5F2',
          studio: '#ECEAE6',
          border: '#E5E3DE',
          dark: '#111111',
        },
        accent: {
          rust: '#A64B2A',
          olive: '#3F4A3C',
          slate: '#495A68',
          sand: '#C2B59F',
        },
      },
      letterSpacing: {
        widest2: '0.22em',
      },
      spacing: {
        'safe-b': 'env(safe-area-inset-bottom)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
};
