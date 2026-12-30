/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: { xs:'400px', sm:'640px', md:'768px', lg:'1024px', xl:'1280px', '2xl':'1536px' },
    extend: {
      colors: {
        pk: {
          /* dark backgrounds */
          main:   '#171717',
          sec:    '#1E1E1E',
          card:   '#242424',
          alt:    '#202020',
          /* orange accent */
          orange: '#FB923C',
          orangeLt:'#FDBA74',
          orangeAcc:'#F97316',
          orangeDk: '#EA580C',
          /* text */
          white:  '#FFFFFF',
          textSec:'#D1D5DB',
          muted:  '#A3A3A3',
          /* legacy (keep for any stray refs) */
          blue:   '#2563EB',
          blue50: '#EFF6FF',
          blue100:'#DBEAFE',
          deepBlue:'#172B4D',
          text:   '#334155',
          border: '#E2E8F0',
          accent: '#38BDF8',
          bg:     '#F7F9FC',
          lightBlue:'#EEF5FF',
        },
      },
      fontFamily: {
        sans:    ['Inter','system-ui','sans-serif'],
        display: ['Plus Jakarta Sans','Inter','sans-serif'],
      },
      boxShadow: {
        card:      '0 2px 16px rgba(249,115,22,0.07)',
        cardHover: '0 8px 32px rgba(249,115,22,0.14)',
        btn:       '0 6px 20px rgba(249,115,22,0.30)',
        nav:       '0 2px 20px rgba(0,0,0,0.5)',
        glow:      '0 0 24px rgba(249,115,22,0.22)',
      },
      animation: {
        fadeUp: 'fadeUp 0.55s ease forwards',
      },
      keyframes: {
        fadeUp: { '0%':{ opacity:0, transform:'translateY(22px)' }, '100%':{ opacity:1, transform:'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
