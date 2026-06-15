/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F4F1F0",
        lime: {
          DEFAULT: "#CBE465",
          bright: "#F5FF90",
        },
        forest: {
          600: "#273C2E",
          700: "#1D3022",
          800: "#15241A",
          900: "#0E1A12",
        },
        ink: "#242424",
        gray: {
          brand: "#545454",
        },
      },
      fontFamily: {
        display: ['"Archivo Expanded"', "Archivo", "sans-serif"],
        archivo: ["Archivo", "sans-serif"],
        body: ["Montserrat", "sans-serif"],
      },
      animation: {
        dash: "dash 2.6s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        "marquee-rev": "marquee-rev 36s linear infinite",
        "pulse-ring": "pulse-ring 2.6s ease-out infinite",
        scan: "scan 4.5s linear infinite",
      },
      keyframes: {
        dash: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(320%)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        "pulse-ring": {
          "0%": { opacity: "0.7", transform: "scale(0.9)" },
          "70%, 100%": { opacity: "0", transform: "scale(1.6)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(400%)" },
        },
      },
    },
  },
  plugins: [],
};
