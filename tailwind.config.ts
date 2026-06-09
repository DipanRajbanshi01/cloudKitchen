import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#1f1b16",
          soft: "#2b2620",
        },
        mustard: {
          DEFAULT: "#f4b400",
          deep: "#e0a000",
        },
        tangerine: "#f4791f",
        tomato: "#e63725",
        cream: {
          DEFAULT: "#fdf6e9",
          soft: "#fbeed6",
        },
        veg: "#1b8a3a",
        nonveg: "#c0271a",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 24px 60px -18px rgba(244, 121, 31, 0.55)",
        card: "0 10px 30px -12px rgba(31, 27, 22, 0.25)",
      },
      keyframes: {
        slideUp: {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        slideUp: "slideUp 320ms cubic-bezier(0.16, 1, 0.3, 1)",
        fadeIn: "fadeIn 200ms ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
