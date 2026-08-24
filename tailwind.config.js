/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc5fb',
          400: '#38a5f8',
          500: '#0f87ee',
          600: '#0269ce',
          700: '#0354a6',
          800: '#074788',
          900: '#0c3c70',
          950: '#08274d',
        },
        navy: {
          800: '#0f2744',
          900: '#081a2b',
          950: '#040d17',
        },
        accent: {
          cyan: '#0284c7',
          sky: '#38bdf8',
          emerald: '#10b981',
          amber: '#f59e0b',
        },
        surface: {
          canvas: '#f8fafc',
          card: '#ffffff',
          glass: 'rgba(255, 255, 255, 0.75)',
          darkGlass: 'rgba(8, 26, 43, 0.85)',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Manrope', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(15, 39, 68, 0.08)',
        'glass-hover': '0 14px 40px 0 rgba(15, 39, 68, 0.14)',
        'subtle': '0 2px 10px rgba(0, 0, 0, 0.04)',
        'premium': '0 20px 50px -10px rgba(8, 26, 43, 0.12)',
        'card': '0 4px 20px -2px rgba(15, 39, 68, 0.05), 0 2px 6px -1px rgba(15, 39, 68, 0.03)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        }
      }
    },
  },
  plugins: [],
}
