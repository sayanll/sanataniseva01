/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        saffron: {
          DEFAULT: '#E07B39',
          light: '#F5A55A',
          dark: '#B05A1A',
        },
        earth: {
          DEFAULT: '#2D4A2F',
          light: '#3D6640',
          pale: '#EAF2EB',
        },
        gold: {
          DEFAULT: '#C8922A',
          light: '#F0C860',
        },
        cream: '#FAF6EF',
        beige: '#F0E8D8',
        'text-dark': '#1A1208',
        'text-mid': '#4A3520',
        'text-muted': '#8B6A40',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        dm: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
