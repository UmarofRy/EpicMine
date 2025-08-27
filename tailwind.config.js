/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'epic-yellow': '#FFD700',
        'epic-yellow-light': '#FFED4A',
        'epic-dark': '#0D1117',
        'epic-darker': '#010409',
        'epic-gray': '#21262D',
        'epic-gray-light': '#30363D',
      },
      fontFamily: {
        'minecraft': ['Minecraft', 'monospace'],
      },
      backgroundImage: {
        'epic-bg': "url('https://beastmine.fun/loxcha1.png')",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'fadeIn': 'fadeIn 0.5s ease-in-out',
        'slideUp': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px #FFD700' },
          to: { boxShadow: '0 0 30px #FFD700, 0 0 40px #FFD700' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
