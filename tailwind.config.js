/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        beige: "#F2EEE9",
        "blue-soft": "#AFCBFF",
        "snap-dark": "#1C1C1E",
        "snap-gray": "#8E8E93",
        "snap-pink": "#FF6B9D",
      },
      fontFamily: {
        sans: ["System"],
      },
    },
  },
  plugins: [],
};
