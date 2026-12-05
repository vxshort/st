/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAFCFE',
        canvasDeep: '#F1F6FB',
        ink: '#04172E',
        'ink-soft': '#012C65',
        'ink-mute': '#5D7188',
        'hair-line': 'rgba(4,23,46,0.10)',
        brand: {
          navy: '#04172E',
          blue: '#006CC1',
          deep: '#012C65',
          yellow: '#FDB800',
          'yellow-deep': '#F0B000',
          'yellow-soft': '#FDC83A',
          wash: '#FFF5D8',
        },
        gold: {
          DEFAULT: '#FDB800',
          soft: '#FDC83A',
          deep: '#F0B000',
          wash: '#FFF5D8',
        },
        emerald: {
          deep: '#006CC1',
          wash: '#E6F2FC',
        },
        ok: '#1E7A46',
        warn: '#B45309',
        err: '#B3261E',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(17,19,21,0.04), 0 8px 24px rgba(17,19,21,0.06)',
        lift: '0 2px 4px rgba(17,19,21,0.05), 0 18px 44px rgba(17,19,21,0.10)',
        cta: '0 4px 14px rgba(253,184,0,0.30)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in': 'fade-in 0.25s ease both',
        'slide-in-right': 'slide-in-right 0.4s cubic-bezier(0.22,1,0.36,1) both',
        'scale-in': 'scale-in 0.35s cubic-bezier(0.22,1,0.36,1) both',
      },
    },
  },
  plugins: [],
};
