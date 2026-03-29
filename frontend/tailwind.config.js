/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#241942',
        accent: '#6d28d9',
        highlight: '#a78bfa',
        dark: {
          300: '#0a0a0f',
          200: '#0f0f1a',
          100: '#16213e',
          50: '#1a1a2e',
        },
        surface: {
          100: '#13131a',
          200: '#1a1a2e',
          300: '#241942',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-purple': '0 0 30px rgba(109, 40, 217, 0.4)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
}