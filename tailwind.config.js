/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cuddle-pink': '#e86962',
        'sunny-yellow': '#FFECB3',
        'happy-green': '#91bb59',
        'sky-blue': '#BBDEFB',
        'warm-orange': '#FFCCBC',
        'pure-white': '#FFFFFF',
        'soft-gray': '#F5F5F5',
        'text-dark': '#424242',
        'deep-blue': '#3F51B5',
      },
      fontFamily: {
        'baloo': ['Baloo 2', 'cursive'],
        'nunito': ['Nunito', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s forwards',
        'draw-line': 'drawLine 0.8s forwards cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'content-fade': 'contentFadeIn 0.5s ease-in-out forwards',
      },
      keyframes: {
        fadeInUp: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        drawLine: {
          'to': { width: '70px' },
        },
        contentFadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}