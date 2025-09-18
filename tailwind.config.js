/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ['Montserrat'],
        bebas: ['Bebas Neue', 'cursive'],
        poppins: ['Poppins', 'sans-serif'],

      },
      colors: {
        pastelPink: '#FFD1DC',
        pastelBlue: '#AEC6CF',
        pastelMint: '#BFD8B8',
      },
    },
  },
  plugins: [],
};
