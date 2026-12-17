import type { Config } from "tailwindcss";

/**
 * SIRA design system v3: flat two-tone system (see design-system/ntop-mirror/GUIDE.md).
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
const BACKGROUND = "#F6F2EF";
const SURFACE = "#F6F2EF";
const INK = "#0D0C0B";
const MUTED = "#6D6C6A";
const DIVIDER = "#C8C4BF";
const DEEP = "#0D0C0B";
const R = "0.25rem";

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
        charcoal: "#323232",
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
          muted: "#EDE8E3",
          hover: "rgba(13, 12, 11, 0.04)",
          border: DIVIDER,
        },
        text: {
          DEFAULT: INK,
          body: INK,
          muted: MUTED,
          dim: MUTED /* #9A9A9A failed contrast on paper */,
        },
        cta: {
          DEFAULT: PRIMARY,
          dark: PRIMARY_DARK,
          text: "#FFFFFF",
        },
      },
      fontFamily: {
        display: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        /* No serif in this system: the old flourish class falls back to the sans. */
        serif: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        body: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      /* One radius (4px) for every named size. `full` stays round for dots and avatars. */
      borderRadius: {
        sm: R, DEFAULT: R, md: R, lg: R, xl: R, "2xl": R, "3xl": R,
        pill: R, "2.5xl": R, "4xl": R, "5xl": R, "6xl": R, "7xl": R,
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(.15,1,.3,1)",
        site: "cubic-bezier(.15,1,.3,1)",
      },
      /* Durations on the scale: 200 (default), 400, 800. */
      transitionDuration: {
        DEFAULT: "200ms",
        400: "400ms",
        800: "800ms",
      },
      /* Flat system: the named elevations are kept as class names but draw nothing. */
      boxShadow: {
        soft: "none",
        card: "none",
        elevated: "none",
        "cta-glow": "none",
        glass: "none",
        "glass-strong": "none",
      },
    },
  },
  plugins: [],
};

export default config;
