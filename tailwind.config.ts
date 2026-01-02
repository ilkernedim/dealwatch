import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#13ec5b", // Neon Yeşil
        dark: {
          900: "#050b07", // En koyu arka plan
          800: "#0a1610", // Panel arka planı
          700: "#112217", // Kart arka planı
          600: "#1a2e23", // Hover durumları
          500: "#23482f", // Kenarlıklar
        },
        text: {
          main: "#ffffff",
          muted: "#92c9a4"
        }
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;