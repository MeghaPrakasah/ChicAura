/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class", // enables dark mode via 'dark' class
  theme: {
    extend: {
      colors: {
        primary: "#660033",
      },
    },
  },
  plugins: [],
};
