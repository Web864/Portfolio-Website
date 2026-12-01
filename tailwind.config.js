/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./public/index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff8ff',
          100: '#dbeefe',
          200: '#bfe3fe',
          300: '#93d2fd',
          400: '#5bb7fa',
          500: '#3797f6',
          600: '#1f78eb',
          700: '#1860d8',
          800: '#194ead',
          900: '#1a4488',
        },
        ink: '#0b0c14',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
    screens: {
      sm: '640px',
      custom: '700px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
