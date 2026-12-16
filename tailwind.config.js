/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EFFAF8',
          100: '#D5F2ED',
          200: '#A8E5DB',
          300: '#75D3C5',
          400: '#45BFAF',
          500: '#25A796',
          600: '#168A7D',
          700: '#117168',
          800: '#0D5954',
          900: '#073F3D',
        },
        cream: '#F7F7F0',
        accent: '#83E0D3',
        earth: {
          50: '#FAF8F4',
          100: '#F1EDE3',
          200: '#E3DCC9',
          300: '#CFC5A8',
          400: '#B3A67F',
          500: '#96865C',
          600: '#7A6C49',
          700: '#5F543B',
          800: '#443D2C',
          900: '#2B2619',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Nunito Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(20,83,45,0.08), 0 4px 14px rgba(20,83,45,0.06)',
        'card-hover': '0 4px 8px rgba(20,83,45,0.10), 0 12px 28px rgba(20,83,45,0.12)',
      },
    },
  },
  plugins: [],
};
