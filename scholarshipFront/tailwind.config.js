/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    // tailwind.config.ts (extend más avanzado)
    extend: {
    colors: {
        primary: "#FFD700",
        primaryLight: "#FFE066",
        primaryDark: "#B38F00",
        surface: "#121212",
        surfaceAlt: "#1e1e1e",
        text: "#ffffff",
        textLight: "#d4d4d4",
        border: "#333333",
    },
    fontFamily: {
        inter: ["Inter", "sans-serif"],
    },
    boxShadow: {
        soft: "0 4px 12px rgba(0,0,0,0.1)",
        card: "0 2px 8px rgba(0,0,0,0.2)",
        glow: "0 0 12px rgba(255, 215, 0, 0.3)",
    },
    borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
    },
    transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
    },
    }
  },
  plugins: []
};
