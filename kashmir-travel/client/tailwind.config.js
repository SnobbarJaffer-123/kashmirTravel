/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
    extend: {
      colors: { lake: '#0F766E', saffron: '#D9930D', ink: '#10222B',mist: '#EEF4F4' },
      fontFamily: { sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
