/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        tcBlue: "#1E4A8F",
        tcLight: "#E9F2FF",
        tcAccent: "#F2C94C"
      }
    },
  },
  plugins: [],
};
