/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './sections/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#EEF2F8',
          100: '#CDD9EF',
          200: '#9BB3DF',
          300: '#698DCF',
          400: '#3767BF',
          500: '#1E3A5F',
          600: '#182F4C',
          700: '#122439',
          800: '#0C1926',
          900: '#060D13',
        },
        gold: {
          50:  '#FBF6EC',
          100: '#F5E9CB',
          200: '#EBD397',
          300: '#E1BD63',
          400: '#D7A72F',
          500: '#C8A45D',
          600: '#A0834A',
          700: '#786238',
          800: '#504125',
          900: '#282113',
        },
        primary: '#1E3A5F',
        accent:  '#C8A45D',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0F1F36 0%, #1E3A5F 50%, #1a3556 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C8A45D 0%, #D7A72F 100%)',
        'card-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(31, 38, 135, 0.15)',
        'card':  '0 4px 24px rgba(30, 58, 95, 0.08)',
        'hover': '0 12px 40px rgba(30, 58, 95, 0.2)',
        'gold':  '0 4px 20px rgba(200, 164, 93, 0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
