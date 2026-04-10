/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:   '#020B18',
        deep:   '#061A30',
        ocean:  '#0A2540',
        teal:   '#00C6BE',
        cyan:   '#00E5FF',
        lime:   '#C6F135',
        amber:  '#FFB800',
        coral:  '#FF5C5C',
        violet: '#7C3AED',
      },
      fontFamily: {
        heading: ['Syne','Plus Jakarta Sans','sans-serif'],
        body:    ['Cabinet Grotesk','DM Sans','sans-serif'],
      },
      backgroundImage: {
        'grad-teal':  'linear-gradient(135deg,#00C6BE 0%,#00E5FF 100%)',
        'grad-amber': 'linear-gradient(135deg,#FFB800 0%,#FF8A00 100%)',
        'grad-lime':  'linear-gradient(135deg,#C6F135 0%,#8FE000 100%)',
        'grad-hero':  'linear-gradient(135deg,#020B18 0%,#061A30 50%,#0A2540 100%)',
      },
      animation: {
        'orb-float': 'orbFloat 12s ease-in-out infinite',
        'pulse-glow':'pulseGlow 3s ease-in-out infinite',
        'slide-up':  'slideUp 0.6s ease-out forwards',
        'fade-in':   'fadeIn 0.5s ease-out forwards',
        'shimmer':   'shimmer 1.8s infinite',
        'float':     'float 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        orbFloat: {
          '0%,100%':{ transform:'translate(0,0) scale(1)' },
          '33%':    { transform:'translate(30px,-40px) scale(1.08)' },
          '66%':    { transform:'translate(-20px,20px) scale(0.95)' },
        },
        pulseGlow: {
          '0%,100%':{ boxShadow:'0 0 30px rgba(0,198,190,0.35)' },
          '50%':    { boxShadow:'0 0 60px rgba(0,198,190,0.65),0 0 0 14px rgba(0,198,190,0.08)' },
        },
        slideUp: {
          '0%':  { opacity:'0',transform:'translateY(30px)' },
          '100%':{ opacity:'1',transform:'translateY(0)' },
        },
        fadeIn: {
          '0%':  { opacity:'0' },
          '100%':{ opacity:'1' },
        },
        shimmer: {
          '0%':  { backgroundPosition:'-200% 0' },
          '100%':{ backgroundPosition:'200% 0' },
        },
        float: {
          '0%,100%':{ transform:'translateY(0)' },
          '50%':    { transform:'translateY(-12px)' },
        },
      },
      boxShadow: {
        'glow-teal':  '0 0 40px rgba(0,198,190,0.35)',
        'glow-amber': '0 0 40px rgba(255,184,0,0.35)',
        'glow-lime':  '0 0 40px rgba(198,241,53,0.3)',
        'card-vivid': '0 20px 60px rgba(0,0,0,0.5),0 0 40px rgba(0,198,190,0.12)',
        'card-dark':  '0 8px 32px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins:[],
}
