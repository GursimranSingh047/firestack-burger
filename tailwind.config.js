/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0b0b0c",
        charcoal: "#121214",
        ember: {
          DEFAULT: "#ff521b",
          bright: "#ff6a2b",
          deep: "#d93d0f",
        },
      },
      fontFamily: {
        display: ['"Cabinet Grotesk"', "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
