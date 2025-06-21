/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        county: {
          50: '#f5e9ff',
          100: '#e5cfff',
          200: '#d4aaff',
          300: '#c080ff',
          400: '#a45dff',
          500: '#7b34fb',
          600: '#6a2ae1',
          700: '#591fc2',
          800: '#4915a1',
          900: '#3a0f80',
        },
        gold: {
          50: '#e0fff8',
          100: '#b3fff0',
          200: '#79ffe6',
          300: '#3fffd3',
          400: '#00ffbf',
          500: '#00d3a6',
          600: '#00b08c',
          700: '#008d73',
          800: '#006b5a',
          900: '#00493f',
        }
      },
      fontFamily: {
        sans: ['Trebuchet MS', 'Verdana', 'sans-serif'],
        heading: ['Trebuchet MS', 'Verdana', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%': { boxShadow: '0 0 5px currentColor' },
          '100%': { boxShadow: '0 0 20px currentColor, 0 0 30px currentColor' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'shimmer': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}