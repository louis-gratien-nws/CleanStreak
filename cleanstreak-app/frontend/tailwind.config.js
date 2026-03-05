/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#F6F6F6',
        accent: '#4CAF50',
        highlight: '#FFB800',
      },
      fontFamily: {
        sans: ['Avenir Next', 'SF Pro Display', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 24px rgba(31, 41, 55, 0.08)',
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(0.85)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(76, 175, 80, 0.45)' },
          '70%': { boxShadow: '0 0 0 16px rgba(76, 175, 80, 0)' },
        },
      },
      animation: {
        pop: 'pop 300ms ease-out',
        pulseGlow: 'pulseGlow 1.5s ease-out',
      },
    },
  },
  plugins: [],
};
