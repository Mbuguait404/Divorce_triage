import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#6B9B7F',
          light: '#E8F3ED',
        },
        slate: {
          DEFAULT: '#3D4A52',
          light: '#6B7680',
        },
        mist: '#F5F7F6',
        ember: {
          DEFAULT: '#D87060',
          light: '#E8B5A6',
        },
        stone: '#E8EEED',
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        serif: 'var(--font-serif)',
        mono: 'var(--font-mono)',
      },
      spacing: {
        '4.5': '1.125rem',
        '5.5': '1.375rem',
      },
      borderRadius: {
        sm: 'calc(var(--radius) - 0.125rem)',
        md: 'var(--radius)',
        lg: 'calc(var(--radius) + 0.25rem)',
        xl: 'calc(var(--radius) + 0.5rem)',
      },
      boxShadow: {
        subtle: '0 2px 8px rgba(0, 0, 0, 0.04)',
        standard: '0 4px 16px rgba(0, 0, 0, 0.08)',
        'inner-subtle': 'inset 0 1px 2px rgba(0, 0, 0, 0.05)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-in-up': 'slideInUp 0.5s ease-out',
        'gradient': 'gradientShift 3s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(10px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        gradientShift: {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            color: 'var(--foreground)',
            h1: {
              color: 'var(--foreground)',
              fontFamily: 'var(--font-serif)',
            },
            h2: {
              color: 'var(--foreground)',
              fontFamily: 'var(--font-serif)',
            },
            h3: {
              color: 'var(--foreground)',
              fontFamily: 'var(--font-serif)',
            },
            a: {
              color: 'var(--primary)',
              '&:hover': {
                color: 'var(--primary)',
                opacity: 0.8,
              },
            },
          },
        },
      },
    },
  },
  plugins: [],
}

export default config
