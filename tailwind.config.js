/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    "./src/hooks/**/*.{js,jsx,ts,tsx}",
    "./src/data/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#0F172A",
        card: "#1E293B",
        primary: "#7C3AED",
        secondary: "#06B6D4",
        accent: "#F43F5E",
        textPrimary: "#FFFFFF",
        textSecondary: "#94A3B8",
      },
      borderRadius: {
        'lg': '16px',
        'xl': '24px',
      }
    },
  },
  plugins: [],
}
