/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        royal: "#4169E1",
        deepTeal: "#003B46",
        neonAqua: "#00FFC6",
        darkBg: "#050816",
        purpleGradStart: "#6A11CB",
        purpleGradEnd: "#2575FC",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        pulseSoft: "pulse 2.5s infinite",
      },
    },
  },
  plugins: [],
};
