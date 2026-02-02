import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        surface2: "rgb(var(--surface2) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        bronze: "rgb(var(--bronze) / <alpha-value>)",
        rose: "rgb(var(--rose) / <alpha-value>)",
        sage: "rgb(var(--sage) / <alpha-value>)",
        rosewood: "rgb(var(--rosewood) / <alpha-value>)",
      },
      borderRadius: {
        xl2: "1rem",
      },
      boxShadow: {
        soft: "0 10px 25px rgba(0,0,0,.06)",
      },
      fontFamily: {
        serif: ["ui-serif", "Georgia", "Cambria", "Times New Roman", "Times", "serif"],
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Inter", "Helvetica", "Arial", "sans-serif"],
      },
      letterSpacing: {
        luxe: ".18em",
      }
    },
  },
  plugins: [],
};
export default config;
