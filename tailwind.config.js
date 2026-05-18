/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17201c',
        road: '#31433b',
        moss: '#4f7b5a',
        mint: '#d8f1df',
        curb: '#f5c84b',
        paper: '#f8faf7',
      },
      boxShadow: {
        soft: '0 18px 60px rgba(23, 32, 28, 0.12)',
      },
    },
  },
  plugins: [],
};
