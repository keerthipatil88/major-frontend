/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-blue': '#1E90FF',
        'neon-cyan': '#00E5FF',
        'neon-green': '#00D68F',
        'neon-purple': '#8B5CF6',
        'neon-orange': '#F59E0B',
        'neon-red': '#EF4444',
        'dark-bg': '#070B1A',
        'dark-card': '#0E1838',
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #070B1A 0%, #0E1838 100%)',
        'gradient-neon': 'linear-gradient(135deg, rgba(30, 144, 255, 0.2) 0%, rgba(0, 229, 255, 0.2) 100%)',
      },
      backdropBlur: {
        'xl': '20px',
        '2xl': '40px',
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(30, 144, 255, 0.5)',
        'neon-cyan': '0 0 20px rgba(0, 229, 255, 0.5)',
        'neon-green': '0 0 20px rgba(0, 214, 143, 0.5)',
        'glow': '0 0 40px rgba(30, 144, 255, 0.3)',
      },
      keyframes: {
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(30, 144, 255, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(30, 144, 255, 0.6)' },
        },
        'slide-in': {
          'from': { opacity: '0', transform: 'translateX(-100%)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-in': 'slide-in 0.3s ease-out',
      },
    },
  },
  plugins: [],
}
