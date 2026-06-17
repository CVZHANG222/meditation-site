import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        mist: {
          50: "#f7f8f5",
          100: "#edf1ea",
          200: "#d9e1d2",
          700: "#4b6047",
          900: "#1f2a20"
        },
        ink: "#202521",
        clay: "#b48b70",
        skyquiet: "#7f9eaa"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(32, 37, 33, 0.08)"
      }
    },
  },
  plugins: [],
} satisfies Config;
