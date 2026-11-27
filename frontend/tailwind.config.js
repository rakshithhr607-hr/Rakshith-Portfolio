/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        bg: {
          primary: '#09090B',
          surface: '#141418',
          'surface-hover': '#1C1C22',
        },
        border: {
          subtle: '#27272A',
        },
        text: {
          primary: '#F4F4F5',
          muted: '#A1A1AA',
        },
        accent: {
          DEFAULT: '#10B981',
          emerald: '#10B981',
          glow: 'rgba(16, 185, 129, 0.16)',
          blue: '#3b82f6',
          purple: '#8b5cf6',
          cyan: '#06b6d4',
        },
        dark: {
          950: '#09090B',
          900: '#141418',
          850: '#18181D',
          800: '#1C1C22',
          700: '#27272A',
          600: '#3F3F46',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'emerald-radial': 'radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.15), transparent 60%)',
        'hero-glow': 'radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.12), transparent 65%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
