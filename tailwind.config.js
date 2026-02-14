/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#0a0a0a',
        'bg-card': '#141414',
        'ember': '#ff6b35',
        'amber': '#f7931e',
        'text-primary': '#e8e8e8',
        'text-muted': '#9ca3af',
      },
      boxShadow: {
        'glow-orange': '0 0 20px rgba(255, 107, 53, 0.3)',
        'glow-orange-lg': '0 0 40px rgba(255, 107, 53, 0.4)',
      },
    },
  },
  plugins: [],
}
