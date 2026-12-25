import type { Config } from "tailwindcss";

const c = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontSize: { sm: ["0.9375rem", "1.45"] },
      fontFamily: {
        display: ["Cormorant Garamond", "Cormorant Fallback", "Georgia", "serif"],
        body: ["DM Sans", "DM Sans Fallback", "Arial", "sans-serif"],
      },
      colors: {
        border: c("border"), field: c("field"), background: c("background"), foreground: c("foreground"), card: c("card"), secondary: c("secondary"),
        primary: { DEFAULT: c("primary"), foreground: c("primary-foreground") },
        muted: { DEFAULT: c("muted"), foreground: c("muted-foreground") },
        navy: { mid: c("navy-mid") },
        gold: { DEFAULT: c("gold"), light: c("gold-light"), pale: c("gold-pale") },
        ink: { muted: c("muted-foreground") },
      },
      // Gold text changes with the ground it stands on, see index.css
      textColor: { gold: { DEFAULT: c("gold-text"), light: c("gold-text-strong") } },
    },
  },
} satisfies Config;
