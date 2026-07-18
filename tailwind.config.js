/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        'background-secondary': '#0B0B0D',
        card: '#111111',
        primary: '#7B2EFF',
        secondary: '#9F5CFF',
        success: '#00D084',
        text: {
          primary: '#FFFFFF',
          secondary: '#C5C5C5',
          muted: '#888888',
        }
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        space: ['Space Grotesk', 'sans-serif'],
      },
      backgroundImage: {
        'glow-radial': 'radial-gradient(circle, rgba(123,46,255,0.15) 0%, rgba(5,5,5,0) 70%)',
      }
    },
  },
  plugins: [],
}
