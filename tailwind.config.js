/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{html,js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        Darkgrye: {
          1: "#EB1C24",
          2: "#7C7D94",
          3: "#7C7D94",
          4: "#D7D7D7",
          5: "#8F86AC",
          6: "#9E9E9E",
          7: "#BEBEBE",
          8: "#6F6F76",
        },
      },
    },
    container: {
      center: true,
      padding: {
        DEFAULT: '1.5rem',
        sm: '2rem',
        md: '3rem',
        lg: '4  rem',
        xl: '8.2rem',
        '2xl': '11.2rem',
      },
    },
  },
  plugins: [],
}

