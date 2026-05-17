/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Couleurs personnalisées inspirées du design Boardto
      colors: {
        primary: "#0ABDE3",
        sidebar: "#f8fafc",
      },
      fontFamily: {
        sans: ["'DM Sans'", "sans-serif"],
      },
    },
  },
  plugins: [],
}
