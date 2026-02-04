/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
      },
       fontFamily: {

      },
      fontSize: {
        // Hero / Mood copy
        "display-lg": ["28px", { lineHeight: "40px", letterSpacing: "-0.01em" }],
        "display-md": ["24px", { lineHeight: "34px", letterSpacing: "-0.01em" }],

        // Section title
        "title-lg": ["20px", { lineHeight: "30px", letterSpacing: "-0.005em" }],
        "title-md": ["18px", { lineHeight: "28px", letterSpacing: "-0.005em" }],

        // Body
        "body-lg": ["16px", { lineHeight: "26px" }],
        "body-md": ["14px", { lineHeight: "22px" }],

        // Caption / Meta
        "caption": ["12px", { lineHeight: "18px", letterSpacing: "0.01em" }],
      },
    },
  },
  plugins: [],
}