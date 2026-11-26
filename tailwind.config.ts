import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        /* ZophoAI design system */
        brand: {
          DEFAULT: "#2563EB",
          dark: "#1D4ED8",
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
        },
        cta: {
          DEFAULT: "#EA580C",
          hover: "#F97316",
        },
        ink: "#0F172A",
        muted: "#475569",
        line: "#E2E8F0",
        surface: "#F8FAFC",
        navy: {
          DEFAULT: "#0F172A",
          card: "#111C33",
          line: "#1E293B",
          deep: "#172554",
        },

        /* Legacy palette, kept so older components still compile */
        "p-bg": "#0d272c",
        "p-card": "#162e34",
        "p-espresso": "#322d2e",
        "p-mocha": "#5f5049",
        "p-cream": "#f9fbf9",
        "p-teal": "#3ec5c0",
        "p-gold": "#c9a97a",
        "p-teal-lt": "#7dd4d0",
        "p-mocha-lt": "#9a8078",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
