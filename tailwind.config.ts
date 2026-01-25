import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rw: {
          ink: "var(--rw-ink)",
          white: "var(--rw-white)",
          cloud: "var(--rw-cloud)",
          purple: "var(--rw-purple)",
          "lavender-1": "var(--rw-lavender-1)",
          "lavender-2": "var(--rw-lavender-2)",
          "lavender-shadow": "var(--rw-lavender-shadow)",
          blue: "var(--rw-blue)",
          "sky-mid": "var(--rw-sky-mid)",
          "sky-1": "var(--rw-sky-1)",
          mist: "var(--rw-mist)",
          red: "var(--rw-red)",
          coral: "var(--rw-coral)",
          "deep-red": "var(--rw-deep-red)",
          maroon: "var(--rw-maroon)",
          "warm-highlight": "var(--rw-warm-highlight)",
          wood: "var(--rw-wood)",
          "shadow-brown": "var(--rw-shadow-brown)",
        },
      },
      fontFamily: {
        sans: "var(--rw-font-body)",
        heading: "var(--rw-font-heading)",
      },
      borderRadius: {
        rw: "var(--rw-radius)",
      },
      boxShadow: {
        "rw-soft": "var(--rw-shadow-soft)",
        "rw-ui": "var(--rw-shadow-ui)",
      },
      letterSpacing: {
        "rw-wide": "var(--rw-tracking-wide)",
      },
    },
  },
  plugins: [],
};

export default config;
