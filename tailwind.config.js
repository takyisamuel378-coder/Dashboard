/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17253d',
        muted: '#718096',
        canvas: '#f6f8fb',
        line: '#e8edf3',
        brand: '#4263eb',
        teal: '#15a88a',
      },
      boxShadow: {
        card: '0 2px 10px rgba(22, 38, 63, 0.035)',
      },
    },
  },
  plugins: [],
}
