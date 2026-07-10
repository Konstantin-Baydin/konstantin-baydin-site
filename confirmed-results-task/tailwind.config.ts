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
        page: "#F7F8FA",
        surface: "#FFFFFF",
        accent: "#2563EB",
        "accent-soft": "#EAF2FF",
        ink: "#111827",
        muted: "#6B7280",
        line: "#E5E7EB",
        "surface-muted": "#F9FAFB",
      },
      boxShadow: {
        executive: "0 16px 40px rgba(15, 23, 42, 0.06)",
        "executive-hover": "0 20px 44px rgba(15, 23, 42, 0.1)",
        accent: "0 12px 24px rgba(37, 99, 235, 0.18)",
      },
      borderRadius: {
        card: "20px",
        button: "14px",
      },
      maxWidth: {
        content: "1180px",
      },
      fontSize: {
        "display-1": ["clamp(2.75rem, 6vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "0" }],
        "display-2": ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.1", letterSpacing: "0" }],
        "heading-3": ["1.5rem", { lineHeight: "1.2", letterSpacing: "0" }],
        body: ["1rem", { lineHeight: "1.6", letterSpacing: "0" }],
        caption: ["0.875rem", { lineHeight: "1.55", letterSpacing: "0" }],
        metric: ["clamp(2rem, 4vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "0" }],
      },
      spacing: {
        section: "clamp(5.5rem, 8vw, 6rem)",
        hero: "clamp(6rem, 10vw, 7.5rem)",
        cta: "clamp(7rem, 10vw, 7.5rem)",
      },
      transitionDuration: {
        250: "250ms",
      },
      transitionTimingFunction: {
        executive: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
