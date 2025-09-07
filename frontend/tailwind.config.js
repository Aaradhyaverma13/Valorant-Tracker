/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        valorant: {
          red: '#FF4655',
          dark: '#0F1419',
          light: '#1F2731',
          accent: '#FF4655',
          gold: '#FFD700',
          silver: '#C0C0C0',
          bronze: '#CD7F32'
        }
      },
      fontFamily: {
        'valorant': ['DIN Next LT Pro', 'sans-serif']
      }
    },
  },
  plugins: [],
}
