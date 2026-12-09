import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        oes: {
          // Primary Palette (Section 1)
          teal: {
            dark: "#0F4C5C",
            medium: "#1F6B75",
          },
          cyan: {
            highlight: "#E0F2F1",
          },
          // Canvas Neutral Backgrounds (Section 1)
          canvas: {
            white: "#FFFFFF",
            surface: "#F8FAFC",
            border: "#E2E8F0",
          },
          // Question Status Palette Tokens (Section 1)
          palette: {
            answered: "#22C55E",
            notAnswered: "#EF4444",
            marked: "#8B5CF6",
            notVisitedBg: "#E2E8F0",
            notVisitedText: "#94A3B8",
            answeredMarked: "#2563EB",
          },
          // Destructive Action & Alerts (Sections 1 & 2)
          danger: "#DC2626",
          timerBlue: "#1E3A8A",
          errorBg: "#FEE2E2",
          warningBg: "#FEF3C7",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-roboto)", "system-ui", "sans-serif"],
        arabic: ["var(--font-cairo)", "var(--font-noto-arabic)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "timer-pulse": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.72", transform: "scale(1.03)" },
        },
      },
      animation: {
        "timer-pulse": "timer-pulse 1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
