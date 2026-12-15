import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './app/**/*.{vue,ts,tsx}',
    './shared/**/*.ts',
    './server/**/*.ts',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A1B2A',
          2: '#0E2235',
          3: '#132B42',
        },
        blue: {
          DEFAULT: '#1D4ED8',
        },
        cyan: {
          DEFAULT: '#06B6D4',
        },
        sand: {
          DEFAULT: '#F6F4EF',
          2: '#EFEBE2',
        },
        grey: {
          DEFAULT: '#6B7280',
          body: '#4B5563',
          light: '#A3A3A3',
        },
        line: {
          dark: 'rgba(255, 255, 255, 0.12)',
          light: '#E2DDD2',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        container: '1200px',
      },
      borderRadius: {
        card: '16px',
      },
      transitionTimingFunction: {
        reveal: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
}
