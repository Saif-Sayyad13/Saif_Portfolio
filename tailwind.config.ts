import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        base: '#050508',
        border: 'rgba(255, 255, 255, 0.08)',
        panel: 'rgba(15, 15, 19, 0.6)',
        text: {
          92: 'rgba(255, 255, 255, 0.92)',
          64: 'rgba(255, 255, 255, 0.64)',
          40: 'rgba(255, 255, 255, 0.40)',
        },
        accent: {
          'ai-ml': '#7C8CFF',
          dev: '#3DDC97',
          support: '#FFB454',
        },
      },
      fontFamily: {
        sans: ['var(--font-ibm-plex-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-ibm-plex-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'ui-monospace', 'monospace'],
      },
      borderRadius: { DEFAULT: '10px' },
      boxShadow: {
        DEFAULT: '0 24px 48px -12px rgba(0, 0, 0, 0.55)',
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '16px',
        4: '24px',
        5: '32px',
        6: '48px',
        7: '64px',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
