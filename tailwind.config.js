/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif']
      },
      colors: {
        alabaster: '#F6F1E7',
        surface: '#FFFDF8',
        ink: '#14201B',
        brass: '#7A5A1E',
        obsidian: '#09100D',
        obsidianSurface: '#121D18',
        ivory: '#F2EDE0',
        gold: '#D9B76F',
        lolo: {
          emerald: '#168A5C',
          turquoise: '#1AA6A0',
          terracotta: '#D94E34',
          sun: '#F2B84B'
        }
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(1.2deg)' }
        },
        popIn: {
          '0%': { transform: 'scale(0.88)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        hopCelebrate: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '35%': { transform: 'translateY(-14px) scale(1.05)' },
          '70%': { transform: 'translateY(-4px) scale(1.01)' }
        },
        pulseSoft: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(217, 78, 52, 0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(217, 78, 52, 0)' }
        }
      },
      animation: {
        'float-slow': 'floatSlow 3.8s ease-in-out infinite',
        'pop-in': 'popIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'hop': 'hopCelebrate 0.75s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2s infinite'
      }
    }
  },
  plugins: []
};
