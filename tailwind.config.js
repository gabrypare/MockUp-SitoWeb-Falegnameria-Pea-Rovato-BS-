/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wood: {
          50:  '#FAF7F2',
          100: '#F5EFE3',
          200: '#E8D9BF',
          300: '#D4B896',
          400: '#C09670',
          500: '#A67450',
          600: '#8B5A38',
          700: '#6E4428',
          800: '#4F2F18',
          900: '#2C1A0A',
          950: '#1A0E05',
        },
        gold: {
          300: '#E8C87A',
          400: '#D4A843',
          500: '#C4933F',
          600: '#A67828',
          700: '#8B6318',
        },
        cream: '#F7F2EA',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Lato', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
