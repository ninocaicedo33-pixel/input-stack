/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050505',
        gold: { DEFAULT: '#d4af37', light: '#f4cf57', dim: '#a07d1a', deep: '#b8941e' },
        cream: '#f5ecd6',
        surface: '#0f0f0f',
        card: '#111111',
        border: '#1a1a1a',
        muted: '#4b5563',
        pillar: {
          music: '#c084fc',
          agency: '#fbbf24',
          body: '#60a5fa',
          mind: '#f472b6',
        },
        tier: {
          gold: '#d4af37',
          silver: '#9ca3af',
          bronze: '#b45309',
          miss: '#dc2626',
          pending: '#374151',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      animation: {
        'shimmer': 'shimmer 2.5s infinite linear',
        'float-up': 'floatUp 1.2s ease-out forwards',
        'pop': 'pop 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'ripple': 'ripple 0.55s ease-out forwards',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-300% center' },
          '100%': { backgroundPosition: '300% center' },
        },
        floatUp: {
          '0%': { opacity: 1, transform: 'translateY(0) scale(1)' },
          '50%': { opacity: 1 },
          '100%': { opacity: 0, transform: 'translateY(-90px) scale(0.85)' },
        },
        pop: {
          '0%': { transform: 'scale(0.6)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
        pulseGold: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        },
        ripple: {
          '0%': { transform: 'scale(1)', opacity: '0.55' },
          '100%': { transform: 'scale(3.2)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
