import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#071326",
          900: "#0B1B34",
          800: "#112748",
          700: "#1B3863",
        },
        brand: {
          50: "#EEF4FF",
          100: "#D9E6FF",
          200: "#B8D0FF",
          500: "#155EEF",
          600: "#0E4AD4",
          700: "#0A3AB0",
        },
        gold: {
          100: "#FBF3E2",
          400: "#E0B462",
          500: "#C9963B",
          600: "#A87B28",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F6F8FB",
          border: "#E5EAF2",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11, 27, 52, 0.04), 0 8px 24px -12px rgba(11, 27, 52, 0.10)",
        cardHover: "0 14px 36px -14px rgba(11, 27, 52, 0.18)",
        search: "0 24px 60px -20px rgba(7, 19, 38, 0.40)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
