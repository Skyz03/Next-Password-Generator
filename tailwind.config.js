/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBackground: "#24232c",
        subduedText: "#817D92",
        lightAccent: "#E6E5EA",
        deepMuted: "#18171F",
        brightGreen: "#A4FFAF",
        brightRed: "#F64A4A",
        coralOrange: "#FB7C58",
        sunnyYellow: "#F8CD65",
      },
    },
  },
  plugins: ["prettier-plugin-tailwindcss"],
};
