/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        mona: ['"Mona Sans Variable"', 'sans-serif'],
      },
      colors: {
        bg: '#0E1016',
        card: '#212531',
        cream: '#E4DED7',
        muted: '#95979D',
        lightgray: '#C4C4C4',
      },
    },
  },
  plugins: [],
}
