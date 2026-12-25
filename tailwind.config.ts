import type { Config } from "tailwindcss";

// Design tokens. Contrast was checked for every text color on every surface (all at least 5.6:1, WCAG AA).
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          // Charcoal with a slight navy cast instead of near-black, so sections can step up in tone.
          bg: "#0F1318",
          alt: "#141A21",
          card: "#1A212B",
          raised: "#202834",
          line: "#2A3340",
          "line-strong": "#3A4555",
          text: "#F1F4F8",
          muted: "#B3BCC8",
          subtle: "#97A1AF",
          // Kept so older class names still resolve to the new palette.
          surface: "#141A21",
        },
        accent: {
          blue: "#3B82F6",
          link: "#7DB3FF",
          purple: "#7C3AED",
          teal: "#2DD4BF",
          "teal-deep": "#14B8A6",
          orange: "#F97316",
        },
        cta: {
          DEFAULT: "#2563EB",
          hover: "#1D4ED8",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "1rem",
        panel: "0.75rem",
      },
      maxWidth: {
        // Comfortable reading width for body copy.
        copy: "42rem",
      },
      boxShadow: {
        card: "0 1px 0 rgba(255, 255, 255, 0.03) inset, 0 12px 32px -16px rgba(0, 0, 0, 0.6)",
      },
    },
  },
  plugins: [],
};

export default config;
