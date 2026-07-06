import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: "#F6F4EF",
        surface: "#FFFFFF",
        accent: "#2563EB",
        "accent-soft": "#EAF2FF",
        ink: "#111827",
        muted: "#4B5563",
        line: "#E5E7EB",
      },
      boxShadow: {
        executive: "0 10px 30px rgba(15, 23, 42, 0.06)",
      },
      borderRadius: {
        card: "24px",
      },
      maxWidth: {
        content: "1200px",
      },
      fontSize: {
        "hero-lg": ["4.5rem", { lineHeight: "1", letterSpacing: "0" }],
      },
    },
  },
  plugins: [],
};

export default config;
