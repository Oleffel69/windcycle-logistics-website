import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        wind: {
          blue: "#1E405A",
          navy: "#0F2A3F",
          green: "#4D803F",
          leaf: "#69A154",
          moss: "#3F6F35",
          ice: "#F4F8FB",
          steel: "#6A7A89",
          line: "#D9E2E8",
          safety: "#D99B2B"
        }
      },
      boxShadow: {
        soft: "0 20px 45px rgba(6, 40, 64, 0.1)",
        line: "0 1px 0 rgba(6, 40, 64, 0.08)"
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(30, 64, 90, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 64, 90, 0.06) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
