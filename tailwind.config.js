/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode:"class",
  theme: {
    extend: {
      colors: {
        Darkgrye: {
          1: "#EB1C24",
          2: "#7C7D94",
          3: "#7C7D94",
        },       
      },
    },
  },
  plugins: [],
}

