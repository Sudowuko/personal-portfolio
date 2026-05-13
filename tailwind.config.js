/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111317",
        paper: "#f6f1e8",
        muted: "#6d6b64",
        charcoal: "#20242b",
        coral: "#e95f47",
        moss: "#0d7c66",
        lake: "#276caa",
        amber: "#d79a21"
      },
      boxShadow: {
        panel: "0 24px 70px rgba(32, 36, 43, 0.14)"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};
