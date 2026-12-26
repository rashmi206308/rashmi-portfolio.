/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f4f8f7',
          100: '#e5efed',
          700: '#123f38',
          800: '#0d2f2a',
          900: '#08211e',
          950: '#04120f',
        },
        primary: {
          50: '#effbf4',
          100: '#d7f5e4',
          300: '#6fd9a2',
          400: '#42c585',
          500: '#1fae6c',
          600: '#148c56',
          700: '#106f45',
        },
        accent: {
          300: '#f7d060',
          400: '#f2bf35',
          500: '#e0a415',
        },
      },
      fontFamily: {
        display: ['"Sora"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
