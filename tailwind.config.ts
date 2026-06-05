import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
          950: "#083344"
        },
        mint: {
          50: "#effdf6",
          100: "#d9faea",
          200: "#b5f3d5",
          300: "#7ee7b6",
          400: "#3ad49a",
          500: "#17b67f",
          600: "#0f9266",
          700: "#0d7455",
          800: "#0e5c45",
          900: "#0d4b3a",
          950: "#062a22"
        }
      },
      boxShadow: {
        soft: "0 16px 40px rgba(15, 23, 42, 0.10)"
      }
    }
  },
  plugins: []
} satisfies Config;
