import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep forest green + brass — the Saim Estate & Builders palette.
        // A property agency, not a clinic: warm stone base, deep green
        // ink, brass as the single accent (deeds, keys, brass nameplates).
        // Deliberately NOT any dental palette (slate-teal, forest/amber,
        // navy+blue, plum+honey, terracotta). Token names are kept from
        // the shared skeleton so components work unchanged; only the
        // values change.
        navy: {
          50: "#eef5f0",
          100: "#d7e8db",
          200: "#b0d0ba",
          300: "#82b294",
          400: "#4f9070",
          500: "#2f7a55",
          600: "#1f6242",
          700: "#174a32",
          800: "#123524",
          900: "#0c241a",
          950: "#071710",
        },
        // Brass — the accent (buttons, highlights, keylines).
        accent: {
          DEFAULT: "#b98a2f",
          dark: "#96701f",
          light: "#f3e9cf",
        },
        ice: "#f7f4ee",
        mist: "#e9e2d2",
        gold: "#c09a3e",
        ink: "#14261d",
        muted: "#55655b",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Inter"', "sans-serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
