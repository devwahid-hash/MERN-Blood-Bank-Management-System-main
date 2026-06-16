/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blood-red': '#E63946',
        'crimson': '#C1121F',
        'navy': '#1D3557',
        'navy-light': '#457B9D',
        'light-gray': '#F8F9FA',
        'dark-bg': '#0a0f1e',
        'dark-card': '#0d1526',
        'dark-surface': '#111827',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0a0f1e 0%, #1a0a0f 50%, #0a0f1e 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
        'red-gradient': 'linear-gradient(135deg, #E63946, #C1121F)',
        'navy-gradient': 'linear-gradient(135deg, #1D3557, #457B9D)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.4)',
        'red-glow': '0 0 30px rgba(230, 57, 70, 0.3)',
        'card': '0 4px 24px rgba(0,0,0,0.5)',
      }
    },
  },
  plugins: [],
}
