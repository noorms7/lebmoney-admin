/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B1F3A",
        teal: "#12877E",
        tealDark: "#1FD1A6",
        gold: "#D4AF6A",
        surfacePage: "#F5F7FA",
        surfaceCard: "#FFFFFF",
        textSecondary: "#5C6B7A",
        textMuted: "#94A3B3",
        borderSoft: "#E2E8EE",
        success: "#1D9E75",
        successBg: "#E1F5EE",
        warning: "#C97A1E",
        danger: "#C4453E",
        dangerBg: "#FBEAE9",
        info: "#2E7FC1",
      },
      borderRadius: {
        card: "16px",
      },
    },
  },
  plugins: [],
};
