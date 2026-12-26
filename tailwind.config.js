/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './projects/demo-app/src/**/*.{html,ts}',
    './projects/ui-lib/src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      colors: {
        royal: { DEFAULT: '#0a1f5c', deep: '#050f33' },
        neon: { green: '#39ff14', blue: '#00e5ff' },
      },
      fontFamily: { display: ['Fredoka', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};