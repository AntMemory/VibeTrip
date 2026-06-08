import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#10295f",
        lagoon: "#22a9f8",
        coral: "#ff5959",
        sun: "#ffd166",
        mint: "#e7f7ff",
        cloud: "#f7fbff"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(16, 41, 95, 0.12)",
        glow: "0 22px 55px rgba(34, 169, 248, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
