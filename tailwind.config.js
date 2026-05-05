/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        navy: "#0F172A",
        lime: "#A3E635",
        sky: "#38BDF8",
        skyDark: "#0369A1",
      },
      boxShadow: {
        card: "0 18px 48px rgba(15, 23, 42, 0.08)",
        cardHover: "0 24px 70px rgba(15, 23, 42, 0.14)",
        dark: "0 24px 70px rgba(0, 0, 0, 0.28)",
        lime: "0 14px 32px rgba(163, 230, 53, 0.28)",
        limeLg: "0 18px 44px rgba(163, 230, 53, 0.38)",
      },
      fontFamily: {
        display: ["Montserrat", "Inter", "Segoe UI", "sans-serif"],
        body: ["Inter", "Segoe UI", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
