/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'akrobat': ['Akrobat', 'Rubik', 'Open Sans', 'Helvetica', 'Arial', 'sans-serif'],
        'rubik': ['Rubik', 'Open Sans', 'Helvetica', 'Arial', 'sans-serif'],
        'opensans': ['Open Sans', 'Noto Sans', 'Noto Sans JP', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        // Sougen.co exact colors
        'sougen-text': '#242424',
        'sougen-bg': '#ffffff',
        'sougen-selection': '#16ebeb',
        'sougen-selection-text': '#000000',
        
        // Green theme for Dan's portfolio
        'green': {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        'emerald': {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
      },
      fontSize: {
        // Sougen.co exact typography scale
        'sougen-h1': ['50px', { lineHeight: '52px', letterSpacing: '0.205em' }],
        'sougen-h2': ['50px', { lineHeight: '52px', letterSpacing: '0.205em' }],
        'sougen-h3': ['23px', { lineHeight: '125%', letterSpacing: '0.16em' }],
        'sougen-h4': ['16px', { lineHeight: '20px', letterSpacing: '0.16em' }],
        'sougen-h5': ['12px', { lineHeight: '15px', letterSpacing: '0.07em' }],
        'sougen-h6': ['12px', { lineHeight: '16px' }],
        'sougen-p': ['15px', { lineHeight: '160%', letterSpacing: '0.07em' }],
        'sougen-small': ['12px', { lineHeight: '19px', letterSpacing: '0.07em' }],
        'sougen-xs': ['9px', { lineHeight: '14px', letterSpacing: '0.03em' }],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'progress-bar': 'progressBar 2s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateZ(0)' },
          '50%': { transform: 'translate3d(0, -20px, 0)' },
          '100%': { transform: 'translateZ(0)' },
        },
        progressBar: {
          '0%': { transform: 'scaleX(0) translateZ(0)' },
          '100%': { transform: 'scaleX(1) translateZ(0)' },
        },
      },
    },
  },
  plugins: [],
}