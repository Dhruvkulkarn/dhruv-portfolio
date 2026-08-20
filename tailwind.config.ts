import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#090A0F",
        surface: "#11131C",
        "surface-light": "#171A26",
        cyan: "#00F2FE",
        azure: "#4FACFE",
        foreground: "#F5F7FF",
        muted: "#9499AA",
      },

      backgroundImage: {
        "cyan-gradient":
          "linear-gradient(135deg, #00F2FE 0%, #4FACFE 100%)",

        "hero-glow":
          "radial-gradient(circle at 50% 20%, rgba(79,172,254,0.16), transparent 50%)",

        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
      },

      boxShadow: {
        cyan: "0 0 50px rgba(0,242,254,0.18)",
        azure: "0 0 60px rgba(79,172,254,0.18)",
      },

      keyframes: {
        float: {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-12px)",
          },
        },

        glow: {
          "0%, 100%": {
            opacity: "0.35",
            transform: "scale(1)",
          },
          "50%": {
            opacity: "0.65",
            transform: "scale(1.08)",
          },
        },

        gridMove: {
          "0%": {
            backgroundPosition: "0 0",
          },
          "100%": {
            backgroundPosition: "40px 40px",
          },
        },
      },

      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glow 5s ease-in-out infinite",
        "grid-move": "gridMove 18s linear infinite",
      },
    },
  },

  plugins: [],
};

export default config;