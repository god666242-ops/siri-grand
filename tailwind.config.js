/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0f2352",   // primary: the hotel's blue glass at dusk
        night: "#0a1738",  // footer / deepest tone
        cobalt: "#2a57c9", // interactive blue (booking button, links)
        sun: "#f2a516",    // marigold accent, from the gold monogram and festive garlands
        marble: "#f2f4f8", // cool marble white
        mist: "#e4e9f2",
        ink: "#14203b",
        mut: "#55617a",
        line: "#d5dcea",
      },
      fontFamily: {
        fd: ["var(--fd)", "system-ui", "sans-serif"],
        fb: ["var(--fb)", "system-ui", "sans-serif"],
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { rise: "rise 0.9s cubic-bezier(.2,.7,.2,1) backwards" },
    },
  },
  plugins: [],
};
