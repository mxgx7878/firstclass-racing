import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fcr: {
          orange: "#FF5500",
          orangeDark: "#E04A00",
          ink: "#101010",
          coal: "#292929",
          mist: "#F4F4F4",
          line: "#E5E5E5",
        },
      },
      fontFamily: {
        display: ["Rajdhani", "Arial Narrow", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,16,16,0.06), 0 8px 24px -12px rgba(16,16,16,0.18)",
        pop: "0 24px 60px -12px rgba(16,16,16,0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in-right": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "kenburns": {
          "0%": { transform: "scale(1.02)" },
          "100%": { transform: "scale(1.1)" },
        },
        "crack-draw": {
          "0%": { strokeDashoffset: "600", opacity: "0" },
          "15%": { opacity: "0.9" },
          "55%": { strokeDashoffset: "0", opacity: "0.55" },
          "100%": { strokeDashoffset: "0", opacity: "0.28" },
        },
        "shard-fly": {
          "0%": { transform: "translate(0,0) rotate(0deg)", opacity: "0" },
          "12%": { opacity: "0.95" },
          "45%": { opacity: "0.55" },
          "100%": { transform: "translate(var(--dx), var(--dy)) rotate(var(--rot))", opacity: "0.12" },
        },
        "sheen-sweep": {
          "0%": { transform: "translateX(-140%) skewX(-18deg)", opacity: "0" },
          "25%": { opacity: "0.5" },
          "60%": { opacity: "0.25" },
          "100%": { transform: "translateX(240%) skewX(-18deg)", opacity: "0" },
        },
        "toast-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.55s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 0.4s ease both",
        "slide-in-right": "slide-in-right 0.35s cubic-bezier(0.22,1,0.36,1) both",
        "kenburns": "kenburns 8s ease-out both",
        "crack-draw": "crack-draw 1.6s ease-out both",
        "shard-fly": "shard-fly 1.5s cubic-bezier(0.16,1,0.3,1) both",
        "sheen-sweep": "sheen-sweep 2.2s ease-in-out both",
        "toast-in": "toast-in 0.3s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
