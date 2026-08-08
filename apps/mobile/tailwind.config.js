/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./navigation/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#0b1020",
        surface: "#141b2d",
        primary: "#7dd3c7",
        "on-surface": "#e8eef7",
        muted: "#8b9bb4",
      },
    },
  },
  plugins: [],
};
