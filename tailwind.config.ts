import type { Config } from "tailwindcss";
import { existsSync, readFileSync } from "node:fs";
import { dirname, posix, sep } from "node:path";
import { preProcessFile } from "typescript";
import animate from "tailwindcss-animate";
import typography from "@tailwindcss/typography";

// Unused component templates contain thousands of utility candidates.
// Follow static and lazy TS imports for production, retaining the full glob
// during development so new files participate in hot reload immediately.
function browserSources() {
  const visited = new Set<string>();
  function visit(path: string) {
    if (visited.has(path)) return;
    visited.add(path);
    const { importedFiles } = preProcessFile(readFileSync(path, "utf8"), true, true);
    for (const { fileName } of importedFiles) {
      if (!fileName.startsWith(".") && !fileName.startsWith("@/")) continue;
      const base = fileName.startsWith("@/") ? "src/" + fileName.slice(2)
        : posix.join(dirname(path).split(sep).join("/"), fileName);
      const source = [base, base + ".tsx", base + ".ts", base + "/index.tsx", base + "/index.ts"]
        .find(file => /\.tsx?$/.test(file) && existsSync(file));
      if (source) visit(source);
    }
  }
  visit("src/main.tsx");
  return [...visited];
}

export default {
  darkMode: ["class"],
  content: process.env.NODE_ENV === "production" ? browserSources() : ["./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "var(--gutter)",
      screens: {
        "2xl": "1440px", // Increased for dashboard layouts
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-body)"],
        body: ["var(--font-body)"],
        heading: ["var(--font-display)"],
        mono: ["var(--font-code)"],
        editorial: ["var(--font-editorial)"],
      },
      fontSize: {
        display: ["var(--display)", { lineHeight: "1.07", letterSpacing: "-0.045em" }],
        title: ["var(--title)", { lineHeight: "1.14", letterSpacing: "-0.035em" }],
        label: ["0.75rem", { lineHeight: "1.5", letterSpacing: "0.05em" }],
      },
      spacing: {
        gutter: "var(--gutter)",
        section: "var(--section-space)",
        panel: "var(--panel-space)",
        header: "var(--header-height)",
      },
      transitionDuration: { fast: "var(--duration-fast)", normal: "var(--duration-normal)" },
      transitionTimingFunction: { standard: "var(--ease-standard)" },
      textColor: { primary: { DEFAULT: "hsl(var(--ink))" } },
      colors: {
        brand: "hsl(var(--brand))",
        "brand-ink": "hsl(var(--brand-ink))",
        success: "hsl(var(--success))",
        warning: "hsl(var(--warning))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      boxShadow: {
        'sm': 'var(--shadow-sm)',
        'md': 'var(--shadow-md)',
        'lg': 'var(--shadow-lg)',
        'glow': 'var(--shadow-glow)',
      },
      borderRadius: {
        panel: "var(--radius-panel)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [animate, typography],
} satisfies Config;
