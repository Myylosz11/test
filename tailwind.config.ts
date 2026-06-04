import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: {
            50:  "#f2f7f2",
            100: "#e0ede0",
            200: "#c2dcc3",
            300: "#97c299",
            400: "#66a269",
            500: "#4a8a4d",
            600: "#3a6e3d",
            700: "#305832",
            800: "#294729",
            900: "#223b23",
            950: "#0f1f10",
          },
          beige: {
            50:  "#faf8f4",
            100: "#f3ede3",
            200: "#e9dfc9",
            300: "#d9c8a4",
            400: "#c7ac7c",
            500: "#b8955e",
            600: "#a07d4e",
            700: "#856542",
            800: "#6c5239",
            900: "#584432",
          },
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
