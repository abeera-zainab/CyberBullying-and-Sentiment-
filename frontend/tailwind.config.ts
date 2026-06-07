import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0B1220",
          900: "#0F172A",
          800: "#1E293B"
        },
        brand: {
          navy: "#0B1F3B",
          teal: "#0EA5A8"
        }
      }
    },
  },
  plugins: [],
} satisfies Config;

