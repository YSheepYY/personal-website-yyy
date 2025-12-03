import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Sport-inspired accent colors
        accent: {
          DEFAULT: '#FF6B35', // Energetic orange (Shokz-inspired)
          light: '#FF8F66',
          dark: '#E55A2B',
          50: '#FFF4F0',
          100: '#FFE8E0',
          200: '#FFD1C2',
          300: '#FFAA8A',
          400: '#FF8F66',
          500: '#FF6B35',
          600: '#E55A2B',
          700: '#CC4A22',
          800: '#A33B1B',
          900: '#7A2C14',
        },
        // Custom dark theme colors
        dark: {
          DEFAULT: '#0D0D0F',
          50: '#1A1A1F',
          100: '#141417',
          200: '#0D0D0F',
          300: '#0A0A0C',
          400: '#070709',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #0D0D0F 0%, #1A1A1F 50%, #0D0D0F 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,107,53,0.1) 0%, rgba(255,107,53,0.05) 100%)',
        'glow-gradient': 'radial-gradient(ellipse at center, rgba(255,107,53,0.15) 0%, transparent 70%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 8s ease infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'glow': '0 0 40px rgba(255, 107, 53, 0.3)',
        'glow-lg': '0 0 60px rgba(255, 107, 53, 0.4)',
        'inner-glow': 'inset 0 0 30px rgba(255, 107, 53, 0.1)',
      },
    },
  },
  plugins: [],
}
export default config

