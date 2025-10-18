/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          black: '#0a0b1e',
          dark: '#1a1b2e',
          blue: '#16213e',
          electric: '#00d4ff',
          violet: '#8b5cf6',
          purple: '#a855f7',
        },
        celestial: {
          gold: '#fbbf24',
          silver: '#e5e7eb',
          nebula: '#ec4899',
        }
      },
      fontFamily: {
        'exo': ['Exo 2', 'sans-serif'],
        'space': ['Space Grotesk', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'twinkle': 'twinkle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #00d4ff, 0 0 10px #00d4ff, 0 0 15px #00d4ff' },
          '100%': { boxShadow: '0 0 10px #00d4ff, 0 0 20px #00d4ff, 0 0 30px #00d4ff' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        }
      },
      backgroundImage: {
        'space-gradient': 'linear-gradient(135deg, #0a0b1e 0%, #1a1b2e 50%, #16213e 100%)',
        'nebula-gradient': 'linear-gradient(45deg, #8b5cf6 0%, #00d4ff 50%, #ec4899 100%)',
      }
    },
  },
  plugins: [],
}


