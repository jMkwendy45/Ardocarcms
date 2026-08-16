/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ardo: {
          navy: '#00205B',
          navyDark: '#0B142B',
          navyLight: '#0A2540',
          orange: '#EA580C',       // Sophisticated burnt orange (less bright)
          orangeHover: '#C2410C',  // Soft dark burnt orange hover
          orangeLight: '#FFF7ED',
          blueAccent: '#1D4ED8',
          blueDark: '#1E40AF'
        },
        brand: {
          50: '#fff7ed',
          100: '#ffedd5',
          500: '#EA580C',
          600: '#00205B',
          700: '#0B142B',
          900: '#020B20',
        }
      }
    },
  },
  plugins: [],
}
