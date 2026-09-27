import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#050506",
          900: "#08080a",
          800: "#0d0d10",
          700: "#141418",
          600: "#1c1c22",
        },
        silver: {
          DEFAULT: "#c8ccd4",
          light: "#e9ebef",
          dim: "#8a8f99",
        },
        // Vietnamese flag red, used as a controlled accent
        vn: {
          DEFAULT: "#da251d",
          bright: "#ff3b2f",
          deep: "#7a0f0a",
        },
        // Deep gold, inspired by the star on the Vietnamese flag
        gold: {
          DEFAULT: "#c9a44c",
          bright: "#ffcd00",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        hud: "0.28em",
      },
      screens: {
        xs: "420px",
      },
    },
  },
  plugins: [],
};

export default config;
