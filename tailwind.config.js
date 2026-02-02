/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Pacific Northwest inspired palette
        forest: {
          50: '#f0f7f4',
          100: '#dceee5',
          200: '#b9dccb',
          300: '#8dc4aa',
          400: '#5fa585',
          500: '#3f8a67',
          600: '#2d6e52',
          700: '#245943',
          800: '#1e4736',
          900: '#1a3b2e',
        },
        mountain: {
          50: '#f5f7fa',
          100: '#eaeef4',
          200: '#d0dae7',
          300: '#a7bcd3',
          400: '#7799bb',
          500: '#557ba5',
          600: '#42628a',
          700: '#375070',
          800: '#30445e',
          900: '#2b3b50',
        },
        sunset: {
          50: '#fef6ee',
          100: '#fdead7',
          200: '#fad1ae',
          300: '#f6b07a',
          400: '#f18344',
          500: '#ed6320',
          600: '#de4916',
          700: '#b83714',
          800: '#922d18',
          900: '#762816',
        },
        sand: {
          50: '#faf9f7',
          100: '#f3f1ec',
          200: '#e8e3d9',
          300: '#d9d0c0',
          400: '#c7b9a3',
          500: '#b7a389',
          600: '#aa927d',
          700: '#8e7967',
          800: '#746457',
          900: '#5f5349',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'float': 'float 6s ease-in-out infinite',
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
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
