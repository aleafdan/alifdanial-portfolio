/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0f172a",
        accent: "#38bdf8",

        // Colors used by the tutorial
        primary: "#38bdf8",            // sky-400
        secondary: "#0f172a",          // slate-900
        card: "#111827",               // gray-900
        input: "#334155",              // slate-700
        background: "#020617",         // slate-950
        border: "#334155",
        "muted-foreground": "#94a3b8", // slate-400
      },
    },
  },
  plugins: [],
};