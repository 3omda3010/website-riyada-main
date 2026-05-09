/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eff5fb',
          100: '#d9e8f5',
          200: '#b3d1eb',
          300: '#7eb0d9',
          400: '#558bc0',
          500: '#3566a0',
          600: '#2b5a8f',
          700: '#234d7d',
          800: '#1c3f68',
          900: '#142f4f',
        },
        gold: {
          50: '#fefdf8',
          100: '#fef7cd',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
        primary: {
          50: '#eff5fb',
          100: '#d9e8f5',
          200: '#b3d1eb',
          300: '#7eb0d9',
          400: '#558bc0',
          500: '#3566a0',
          600: '#2b5a8f',
          700: '#234d7d',
          800: '#1c3f68',
          900: '#142f4f',
        },
        brand: '#3566a0',
      },
      fontFamily: {
        sans: ['Cairo', 'Inter', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'system-ui', 'sans-serif'],
        brand: ['El Messiri', 'Cairo', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'slideDown': 'slideDown 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('tailwindcss-rtl'),
    require('@tailwindcss/typography')
  ],
};