import type { Config } from "tailwindcss";

const c = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;
const family = ["Schibsted Grotesk", "Schibsted Fallback", "Arial", "sans-serif"];

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontSize: { sm: ["0.9375rem", "1.5"] },
      fontFamily: { display: family, body: family },
      colors: {
        border: c("border"), field: c("field"), background: c("background"), foreground: c("foreground"), card: c("card"),
        primary: { DEFAULT: c("primary"), foreground: c("primary-foreground") },
        muted: { DEFAULT: c("muted"), foreground: c("muted-foreground") },
        accent: { DEFAULT: c("accent"), pale: c("accent-pale") },
      },
      // Accent text changes with the ground it stands on, see index.css
      textColor: { accent: { DEFAULT: c("accent-text"), strong: c("accent-text-strong") } },
    },
  },
} satisfies Config;
