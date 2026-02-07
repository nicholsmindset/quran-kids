import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6C5CE7',
        'primary-light': '#A29BFE',
        secondary: '#00B894',
        'secondary-light': '#55EFC4',
        accent: '#FDCB6E',
        'accent-dark': '#F9A825',
        background: '#F8F9FF',
        'card-bg': '#FFFFFF',
        'text-primary': '#2D3436',
        'text-secondary': '#636E72',
        danger: '#FF6B6B',
        'streak-fire': '#FF9F43',
      },
      fontFamily: {
        heading: ['Nunito', 'sans-serif'],
        body: ['Nunito Sans', 'sans-serif'],
        arabic: ['Amiri', 'serif'],
      },
      borderRadius: {
        'kid': '12px',
        'kid-lg': '16px',
        'kid-xl': '24px',
        'pill': '999px',
      },
      boxShadow: {
        'kid': '0 2px 8px rgba(108, 92, 231, 0.1)',
        'kid-lg': '0 4px 16px rgba(108, 92, 231, 0.15)',
        'kid-hover': '0 6px 20px rgba(108, 92, 231, 0.2)',
      },
      animation: {
        'bounce-gentle': 'bounceGentle 0.5s ease-in-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'wiggle': 'wiggle 0.3s ease-in-out',
      },
      keyframes: {
        bounceGentle: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-3deg)' },
          '75%': { transform: 'rotate(3deg)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
