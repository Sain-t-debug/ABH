/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7EBDD',
        'ivory-light': '#FAF4ED',
        accent: '#E98B50',
        'accent-hover': '#D97A3F',
        gold: '#C5A477',
        'gold-light': '#DFCAA9',
        'gold-dark': '#A68456',
        brown: '#5A3517',
        'brown-dark': '#3D230E',
        'brown-light': '#7A4D27',
        btn: '#F3CD97',
        'btn-hover': '#E8BE82',
        card: '#FFF9F1',
        border: '#DCC8A9'
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif']
      },
      boxShadow: {
        lux: '0 10px 30px -10px rgba(90, 53, 23, 0.08)',
        'lux-hover': '0 20px 40px -15px rgba(90, 53, 23, 0.16)',
        gold: '0 4px 20px -2px rgba(197, 164, 119, 0.25)'
      }
    }
  },
  plugins: []
};

