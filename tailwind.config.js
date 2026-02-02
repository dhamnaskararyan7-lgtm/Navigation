// tailwind.config.js
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // App theme tokens
        primary: "#4f46e5", // indigo-600
        surface: {
          light: "#ffffff",
          dark: "#1e293b", // slate-800
        },
        muted: {
          light: "#64748b", // slate-500
          dark: "#94a3b8",  // slate-400
        },
      },

      borderRadius: {
        xl2: "1rem", // bigger rounded cards
      },

      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.15)",
      },

      transitionProperty: {
        colors: "background-color, border-color, color, fill, stroke",
      },
    },
  },

  plugins: [
    require("@tailwindcss/forms"),      // better inputs
    require("@tailwindcss/typography"), // prose / text
  ],
};

