/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // enable manual dark mode with a `dark` class
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // legacy brand palette (mostly unused but kept for compatibility)
        brand: {
          50: '#f7fbfc',
          100: '#eef7f8',
          200: '#d7eff0',
          300: '#bfe0e3',
          400: '#99cfd3',
          500: '#4db7bd',
          600: '#3a9b9f',
          700: '#297476',
          800: '#1b5153',
          900: '#0c2b2b'
        },
        // custom crypto/neon colour scheme moved to dark blue variant
        crypto: {
          50: '#e0f2ff',
          100: '#b8e1ff',
          200: '#80c7ff',
          300: '#42a5ff',
          400: '#1e88e5',
          500: '#1976d2', // blue accent
          600: '#1565c0',
          700: '#0d47a1',
          800: '#0b3d91',
          900: '#082f75'
        },
        neon: '#ff1493',
        midnight: '#0a0a0a',
      },
      fontFamily: {
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['Montserrat', 'ui-sans-serif']
      }
    },
  },
  plugins: [],
}
