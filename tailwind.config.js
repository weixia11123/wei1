/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./app/components/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "#05060a",
        panel: "#0f1720",
        neon: "#00e5ff",
        accent: "#7c3aed",
        muted: "#9ca3af",
      },
      backgroundImage: {
        'tech-grid': 'radial-gradient(circle at 10% 20%, rgba(0,229,255,0.04), transparent 10%), radial-gradient(circle at 90% 80%, rgba(124,58,237,0.03), transparent 10%)',
      }
    },
  },
  plugins: [],
}
