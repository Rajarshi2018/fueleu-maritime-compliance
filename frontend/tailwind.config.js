/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        head: ["'Syne'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        ship: {
          bg:       "#0a0d14",
          bg2:      "#111520",
          bg3:      "#181d2c",
          surface:  "#1c2235",
          surface2: "#222840",
          border:   "rgba(255,255,255,0.08)",
          border2:  "rgba(255,255,255,0.14)",
          text:     "#e8ecf5",
          muted:    "#7a85a0",
          accent:   "#3b82f6",
          accent2:  "#60a5fa",
        },
      },
      animation: {
        spin: "spin 0.7s linear infinite",
        "fade-in": "fadeIn 0.3s ease forwards",
        "slide-up": "slideUp 0.25s ease forwards",
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: "translateY(8px)" }, to: { opacity: 1, transform: "translateY(0)" } },
      },
    },
  },
  plugins: [],
};
