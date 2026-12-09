import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        black: "#171717",
        espresso: "#34302C",
        mocha: "#76675A",
        champagne: "#C4B49D",
        linen: "#EAE4D9",
        paper: "#F2EEE7",
        ivory: "#EAE4D9",
        sand: "#C4B49D",
        earth: "#76675A",
        olive: "#76675A",
        charcoal: "#171717",
        bronze: "#C4B49D",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
