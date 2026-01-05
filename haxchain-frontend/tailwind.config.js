/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'cyber-bg': '#020817',
        'cyber-card': '#0B1224',
        'cyber-primary': '#0EA5E9',
        'cyber-neon': '#22D3EE',
        'cyber-muted': '#94A3B8',
      },
      fontFamily: {
        'cyber': ['Space Grotesk', 'sans-serif'],
      },
    },
  },
  plugins: []
}


