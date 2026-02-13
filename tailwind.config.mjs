export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0E6B5E', light: '#E8F5F1', dark: '#0A5549' },
        secondary: { DEFAULT: '#1B4965' },
        accent: { DEFAULT: '#F0A500' },
      },
      fontFamily: {
        sans: ['"Noto Sans SC"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};