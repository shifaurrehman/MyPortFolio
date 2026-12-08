/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#8245ec",
          light: "#a855f7",
          soft: "#c4a5f5",
        },
      },
    },
  },
  plugins: [],
};
