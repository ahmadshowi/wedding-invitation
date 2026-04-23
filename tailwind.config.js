/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        script: ['var(--font-great-vibes)', 'cursive'],
        body: ['var(--font-jost)', 'sans-serif'],
      },
      colors: {
        gold: {
          100: '#f7e9c3',
          200: '#f0d48a',
          300: '#e8be51',
          400: '#d4a017',
          500: '#b8860b',
          600: '#9a7009',
        },
        ivory: {
          50: '#fdfaf3',
          100: '#faf5e4',
          200: '#f5ebcc',
        },
        dark: {
          900: '#0a0804',
          800: '#13100a',
          700: '#1e1a12',
          600: '#2a2419',
        },
        rose: {
          champagne: '#f7d4b5',
          blush: '#e8b4b8',
          deep: '#8b3a52',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'petals': 'petals 10s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'text-shine': 'text-shine 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(3deg)' },
          '66%': { transform: 'translateY(-10px) rotate(-3deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        petals: {
          '0%': { transform: 'translateY(-10vh) translateX(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) translateX(100px) rotate(720deg)', opacity: '0' },
        },
        glow: {
          '0%': { textShadow: '0 0 20px rgba(212,160,23,0.5)' },
          '100%': { textShadow: '0 0 40px rgba(212,160,23,0.9), 0 0 80px rgba(212,160,23,0.4)' },
        },
        'text-shine': {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
    },
  },
  plugins: [],
}
