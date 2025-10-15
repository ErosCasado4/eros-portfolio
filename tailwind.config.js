/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: '#1e1b16',
        surface: '#2d261f',
        primary: '#f59e0b',
        'primary-light': '#fbbf24',
        secondary: '#10b981',
        text: '#fefce8',
        'text-muted': '#d6d3d1',
        border: '#3f3f46',
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #f59e0b, #10b981)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],      // para párrafos y texto normal
        heading: ['Montserrat', 'sans-serif'] // para títulos y encabezados
      },
    },
  },
  plugins: [],
};