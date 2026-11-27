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
        'border-dark': '#293B33',
        'green-deep': '#1A2922',
        'green-dark': '#131F19',
        'green-accent': '#2C4036',
        'green-soft': '#3D5447',
        'sage': '#60796B',
        'charcoal': '#1C1B1A',
        'charcoal-muted': '#5C5852',
        'charcoal-subtle': '#8A857D',
        'warm-terracotta': '#965C45',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      screens: {
        'xs': '420px',
      },
    },
  },
  plugins: [],
}
