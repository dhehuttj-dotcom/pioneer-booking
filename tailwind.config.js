/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pioneer: {
          orange: '#F2680A',
          'orange-dark': '#D45A06',
          'orange-light': '#FEF0E7',
          navy: '#1B3872',
          'navy-light': '#2A4F9E',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
