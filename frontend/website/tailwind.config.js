/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { 50: '#f0f7f3', 100: '#d9ece1', 500: '#2f7d5b', 600: '#256548', 700: '#1c4d37', 800: '#143a29', 900: '#0d2a1e' },
        emerald: { 400: '#34d399', 500: '#10b981', 600: '#059669' },
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
