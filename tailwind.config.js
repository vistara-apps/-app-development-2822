/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 80% 50%)',
        accent: 'hsl(200 90% 55%)',
        background: 'hsl(230 20% 15%)',
        surface: 'hsl(230 20% 20%)',
        'text-primary': 'hsl(230 20% 95%)',
        'text-secondary': 'hsl(230 20% 75%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0,0%,0%,0.1)',
        'modal': '0 12px 48px hsla(0,0%,0%,0.16)',
      },
    },
  },
  plugins: [],
}