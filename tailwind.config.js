/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-white': '#FAF9F6',
        'brand-cream': '#FDFCFB',
        'brand-gold': '#D4AF37',
        'brand-gold-light': '#E8C670',
        'brand-rose': '#F5E0E8',
        'brand-charcoal': '#2C2D2F',
        'brand-gray': '#5E5F5D',
        'brand-gray-light': '#C5C7C3'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      spacing: {
        'section-padding-desktop': '120px',
        'section-padding-mobile': '80px'
      }
    },
  },
  plugins: [],
}
