/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8fdf1',
          100: '#c6f9d9',
          200: '#9af5c0',
          300: '#6df0a7',
          400: '#4bec94',
          500: '#29e361',
          600: '#21c451',
          700: '#19a041',
          800: '#127c31',
          900: '#0a5821',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}