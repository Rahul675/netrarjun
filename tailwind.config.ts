import type { Config } from "tailwindcss";

/**
 * Netrarjun Infotech design system.
 *
 * One disciplined navy accent against a deep ink-charcoal base and warm,
 * editorial off-white reading surfaces. The whole palette is intentionally
 * narrow — restraint is the credibility signal.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep ink-charcoal base — never pure black.
        ink: {
          DEFAULT: "#15171B",
          soft: "#1E2127",
          raised: "#262A31",
        },
        // Warm off-white reading surfaces — editorial, not cold cream.
        paper: {
          DEFAULT: "#F4F0E8",
          raised: "#FAF7F1",
          sunken: "#ECE7DC",
        },
        // The single deliberate accent.
        navy: {
          DEFAULT: "#2F4B6C",
          light: "#3D5F85",
          dark: "#243A54",
        },
        // Text tokens.
        cream: "#E8E4DC",
        "cream-muted": "#9A958C",
        "ink-text": "#23262B",
        "ink-muted": "#5C584F",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // Small-label voice (eyebrows, indices, metric labels).
        label: ["var(--font-label)", "var(--font-sans)", "sans-serif"],
      },
      fontSize: {
        // Tracked mono eyebrows / instrument labels.
        eyebrow: ["0.78rem", { lineHeight: "1", letterSpacing: "0.2em" }],
        // Fluid display scale.
        "display-xl": [
          "clamp(2.75rem, 1.4rem + 5.4vw, 5rem)",
          { lineHeight: "1.03", letterSpacing: "-0.022em" },
        ],
        "display-l": [
          "clamp(2rem, 1.2rem + 3.1vw, 3.25rem)",
          { lineHeight: "1.08", letterSpacing: "-0.018em" },
        ],
        "display-m": [
          "clamp(1.55rem, 1.1rem + 1.6vw, 2.1rem)",
          { lineHeight: "1.14", letterSpacing: "-0.012em" },
        ],
        "body-lg": ["1.275rem", { lineHeight: "1.6", letterSpacing: "-0.005em" }],
        body: ["1.0625rem", { lineHeight: "1.65" }],
      },
      maxWidth: {
        container: "76rem",
        prose: "42rem",
      },
      spacing: {
        section: "clamp(5rem, 3rem + 9vw, 9.5rem)",
      },
      letterSpacing: {
        tightest: "-0.022em",
      },
      transitionTimingFunction: {
        // Quiet, weighty easing used across reveals.
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "scroll-hint": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.5" },
          "50%": { transform: "translateY(6px)", opacity: "1" },
        },
      },
      animation: {
        "scroll-hint": "scroll-hint 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
