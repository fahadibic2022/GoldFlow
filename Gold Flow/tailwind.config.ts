import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf8f5',
          100: '#f5efe8',
          200: '#ead8c4',
          300: '#dfc1a0',
          400: '#d4aa7c',
          500: '#C29B6C', // Main gold-tan color
          600: '#a8855a',
          700: '#8e6f48',
          800: '#745936',
          900: '#5a4324',
        },
        dark: {
          50: '#f5f5f5',
          100: '#e5e5e5',
          200: '#d4d4d4',
          300: '#a3a3a3',
          400: '#737373',
          500: '#525252',
          600: '#404040',
          700: '#2E2E2E', // Main dark grey color
          800: '#262626',
          900: '#171717',
        },
      },
    },
  },
  plugins: [],
}
export default config

