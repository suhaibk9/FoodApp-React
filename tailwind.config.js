/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        leaf: '#0d5232', // banana leaf
        sprout: '#dcefb8',
        turmeric: '#ffb81c',
        chilli: '#b3261b',
        ink: '#14241b',
        soft: '#4d5f54',
        rule: '#d5ded2',
        wash: '#f1f6ea',
      },
      fontFamily: {
        sans: ['Anek Latin', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
