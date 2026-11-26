// Tailwind config. Add shared brand colors here (Person 2 + 3 agree first).
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#1f4e79", light: "#e8f0f8" },
      },
    },
  },
  plugins: [],
};
