/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  safelist: [
    {
      pattern: /border-(flushOrange-600|lilac|blue|red|green|black)/,
      variants: ["hover", "focus"],
    },
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0055FF",
        primaryHover: "#121446",

        iris: {
          100: " #5D5FEF",
          80: " #7879F1",
        },
        flushOrange: {
          50: "#FFFAEC",
          1000: "#FFF4D3",
          100: "#FF9A0A",
          600: "#FF8200",
          700: "#CC5F02",
          800: "#A1490B",
        },
        forestGreen: {
          50: "#EDFFF3",
          600: "#00BF44",
          700: "#009639",
          900: "#085F2B",
        },
        torchred: {
          500: " #FF2348",
          600: "#FF002B",
          700: " #FF002B",
          800: "#B10320",
        },
        blac: {
          50: "#f6f6f6",
          100: "#e7e7e7",
          200: "#d1d1d1",
          300: "#b0b0b0",
          400: "#888888",
          500: "#6d6d6d",
          600: "#5D5D5D",
          700: "#4f4f4f",
          800: "#454545",
          900: "#3d3d3d",
          950: "#000000",
        },
      },
      screens: {
        bt: "470px",
        st: "450px",
      },

      fontFamily: {
        lato: ["Lato"],
        inter: ["Inter"],
        instrument: ["Instrument Serif"],
      },
    },
  },
  plugins: [require("tailwind-scrollbar-hide")],
};
