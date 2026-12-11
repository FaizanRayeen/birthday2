import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        noir: {
          950: '#070505',
          900: '#100A09',
          800: '#1A110F',
          700: '#271A17',
        },
        burgundy: {
          900: '#4A0D11',
          800: '#6B141A',
          700: '#8E191E',
          600: '#B91C1C',
        },
        parchment: {
          100: '#FFF8EA',
          200: '#F4E8CE',
          300: '#E5D3AE',
          400: '#CBB286',
        },
        champagne: {
          300: '#F7DDA4',
          400: '#F0CC82',
          500: '#D4A857',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;

