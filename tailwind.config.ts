import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canopy: {
          50: "#edf8ef",
          100: "#d6efda",
          300: "#85c993",
          500: "#2f8f4e",
          700: "#176637",
          950: "#082918"
        },
        earth: {
          50: "#fbf7ef",
          100: "#f2e8d1",
          300: "#d5ad6a",
          600: "#8b5e2a",
          900: "#3a2715"
        },
        solar: "#e7b84b",
        clay: "#b76e4c",
        lagoon: "#227c8f"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(8, 41, 24, 0.13)",
        glow: "0 0 0 1px rgba(255,255,255,0.22), 0 24px 70px rgba(47,143,78,0.25)"
      },
      fontFamily: {
        display: ["var(--font-space)", "Inter", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
