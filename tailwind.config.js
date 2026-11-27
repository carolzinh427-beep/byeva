/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FDFBF7',
        cream: '#F7F3EC',
        sand: '#EDE6DC',
        'border-stone': '#E2DAD0',
        'border-dark': '#1F3327',
        'green-deep': '#14241B',
        'green-dark': '#0B150F',
        'green-night': '#08100C',
        'green-accent': '#203A2B',
        'green-soft': '#365E48',
        'sage': '#5B856E',
        'charcoal': '#1C1B1A',
        'charcoal-muted': '#5C5852',
        'charcoal-subtle': '#8A857D',
        'warm-terracotta': '#965C45',
      },
      fontFamily: {
        heading: ['Syne', 'Outfit', 'sans-serif'],
        sans: ['Outfit', 'Urbanist', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      screens: {
        'xs': '420px',
      },
    },
  },
  plugins: [],
}
