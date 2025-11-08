import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: "#00E5FF",
          magenta: "#FF00E5",
          violet: "#7C3AED",
          lime: "#A3F635"
        }
      },
      backgroundImage: {
        cybergrid: "radial-gradient(circle at 1px 1px, rgba(124,58,237,0.15) 1px, transparent 0)"
      }
    }
  },
  plugins: []
} satisfies Config;
