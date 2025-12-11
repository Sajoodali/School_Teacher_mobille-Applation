/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF",
        secondary: "#2DD4BF",
        background: "#F3F4F6",
        text: "#1F2937",
        accent: "#F59E0B",
        success: "#10B981",
        error: "#EF4444",
      },
    },
  },
  plugins: [],
};
