import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "neon-green": "#4CFF7A",
        "night": "#05070A",
        "panel": "#0C1118",
        "grid": "rgba(76, 255, 122, 0.08)"
      },
      boxShadow: {
        glow: "0 0 20px rgba(76, 255, 122, 0.3)",
        card: "0 0 0 1px rgba(76, 255, 122, 0.08), 0 16px 32px rgba(0, 0, 0, 0.45)"
      },
      backgroundImage: {
        grid: "linear-gradient(to right, rgba(76, 255, 122, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(76, 255, 122, 0.08) 1px, transparent 1px)",
        noise: "url('data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\" width=\"120\" height=\"120\" viewBox=\"0 0 120 120\"%3E%3Cfilter id=\"n\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.8\" numOctaves=\"2\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"120\" height=\"120\" filter=\"url(%23n)\" opacity=\"0.12\"/%3E%3C/svg%3E')"
      },
      fontFamily: {
        mono: ["ui-monospace", "SFMono-Regular", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "Liberation Mono", "Courier New", "monospace"]
      }
    }
  },
  plugins: []
};

export default config;
