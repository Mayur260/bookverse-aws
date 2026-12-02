/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0D0F14",
        surface: "#151821",
        elevated: "#1D222E",
        alabaster: "#F4F1EA",
        pewter: "#9CA3AF",
        ash: "#6B7280",
        amber: {
          DEFAULT: "#E59853",
          glow: "#F3B678",
          deep: "#C97834"
        },
        // Keep semantic aliases mapped to the new nocturnal palette
        ivory: "#0D0F14",
        ink: "#F4F1EA",
        muted: "#9CA3AF",
        subtle: "#6B7280",
        burgundy: "#E59853",
        sand: "#252A38",
        beige: "#151821",
        taupe: "#2C3242"
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
