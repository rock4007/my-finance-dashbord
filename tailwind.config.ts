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
        ink: "#d9f2e6",
        canvas: "#071b17",
        panel: "#0d2923",
        accent: "#b2ff9e",
        accentStrong: "#6fdc8c",
        warn: "#ffcb6b",
        danger: "#ff8a80"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "sans-serif"]
      },
      boxShadow: {
        panel: "0 12px 40px rgba(0, 0, 0, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
