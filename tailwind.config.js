/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          pink: {
            primary: "#ffd6e7",
            secondary: "#f7c2df",
          },
          lavender: "#e7d2fb",
          purple: "#cbb6ee",
          bg: "#fff9fc",
          charcoal: "#2a2a2a",
        },
      },
      fontFamily: {
        space: ["var(--font-space)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        'blob-morph': 'blob-morph 12s infinite alternate ease-in-out',
        'float-slow': 'float-slow 20s infinite linear',
      },
      keyframes: {
        'blob-morph': {
          '0%': { borderRadius: '42% 58% 70% 30% / 45% 45% 55% 55%' },
          '100%': { borderRadius: '70% 30% 52% 48% / 60% 40% 60% 40%' },
        },
      },
    },
  },
  plugins: [],
};
