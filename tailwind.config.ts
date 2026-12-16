import type { Config } from "tailwindcss";

/**
 * SIRA design system v2 (premium site system).
 *
 * Color slots: primary (buttons, icons, accents), primary-dark (hover, text
 * on light), primary-light (tints), accent (sparingly), background, surface,
 * ink, muted, divider and deep (dark sections: services grid, footer, hero).
 *
 * The older semantic names (surface.*, text.*, cta.*) are kept so existing
 * class names keep working; they now map onto the v2 slots.
 */
const PRIMARY = "#C15D3B";
const PRIMARY_DARK = "#9D4126";
const PRIMARY_LIGHT = "#E79776";
const ACCENT = "#AF7139";
const ACCENT_DARK = "#835126";
const BACKGROUND = "#F5F2EB";
const SURFACE = "#FBF9F4";
const INK = "#231F1B";
const MUTED = "#6C655E";
const DIVIDER = "#D9D1C5";
const DEEP = "#201F1D";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* v2 slots */
        ink: INK,
        paper: BACKGROUND,
        charcoal: "#302D29",
        muted: MUTED,
        divider: DIVIDER,
        deep: DEEP,
        background: BACKGROUND,
        accent: {
          DEFAULT: ACCENT,
          dark: ACCENT_DARK,
        },
        primary: {
          DEFAULT: PRIMARY,
          dark: PRIMARY_DARK,
          light: PRIMARY_LIGHT,
          50: "rgba(193, 93, 59, 0.08)",
          foreground: "#FFFFFF",
        },

        /* Semantic mapping — keeps existing class names working */
        surface: {
          DEFAULT: BACKGROUND,
          alt: SURFACE,
          nav: BACKGROUND,
          muted: "#EEE9DF",
          hover: "rgba(35, 31, 27, 0.04)",
          border: DIVIDER,
        },
        text: {
          DEFAULT: INK,
          body: "#302D29",
          muted: MUTED,
          dim: "#968D83",
        },
        cta: {
          DEFAULT: PRIMARY,
          dark: PRIMARY_DARK,
          text: "#FFFFFF",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        pill: "999px",
        "2.5xl": "1.25rem",
        "4xl": "2rem",
        "5xl": "2.5rem",
        "6xl": "3rem",
        "7xl": "4rem",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-in": "slideIn 0.5s ease-out forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "count-up": "countUp 1s ease-out forwards",
        blink: "blink 1s step-end infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        countUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,0.05)",
        card: "0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05)",
        elevated:
          "0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.04)",
        "cta-glow": "0 4px 14px rgba(11, 74, 47, 0.3)",
        /* Glass elevation (see .glass* in globals.css) */
        glass: "inset 0 1px 0 rgba(255,255,255,0.75), 0 12px 32px -16px rgba(26,26,26,0.18)",
        "glass-strong":
          "inset 0 1px 0 rgba(255,255,255,0.75), 0 24px 60px -24px rgba(26,26,26,0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
