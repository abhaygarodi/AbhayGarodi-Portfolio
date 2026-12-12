import type { Config } from "tailwindcss";

// Colours are CSS variables (see globals.css) so one class works in both
// light and dark mode, e.g. `bg-panel text-ink border-line`.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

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
        canvas: token("canvas"),
        panel: token("panel"),
        "panel-2": token("panel-2"),
        line: token("line"),
        "line-strong": token("line-strong"),
        ink: token("ink"),
        "ink-muted": token("ink-muted"),
        "ink-subtle": token("ink-subtle"),
        accent: token("accent"),
        "accent-ink": token("accent-ink"),
        warn: token("warn"),
        ok: token("ok"),
      },
      // Loaded from Google Fonts in app/layout.tsx
      fontFamily: {
        sans: ["Montserrat", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Montserrat", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "68rem",
      },
    },
  },
  plugins: [],
};
export default config;
