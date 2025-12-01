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
        "quip-blue": "#2D5C8F",
        "quip-teal": "#00A896",
        "quip-gray": "#F7F7F7",
      },
    },
  },
  plugins: [],
};
