import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101828",
        paper: "#f7f4ef",
        mint: "#0f766e",
        coral: "#e76f51",
        sky: "#2563eb"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(16, 24, 40, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
