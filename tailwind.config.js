/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors:{
        primary: "#5f0113",
        secondary: "#f3c913",
        dark: "#1B1B1B",
        light: "#F9FAFB", 
      },
    animation: {
      fadeIn: "fadeIn 0.6s ease-out",
    },
    keyframes: {
      fadeIn: {
        "0%": { opacity: 0 },
        "100%": { opacity: 1 },
      },
    },
    },
  },
  plugins: [],
}
