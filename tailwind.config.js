// Mantido alinhado à identidade visual caso a equipe volte a usar utilitários Tailwind.
// A landing page atual utiliza CSS próprio em src/styles/globals.css.
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#175CFF', dark: '#0C48DC', light: '#8FB0FF' },
        secondary: { DEFAULT: '#14213A', dark: '#0B1730', light: '#66738A' },
        accent: '#19A77A',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'DM Sans', 'sans-serif'],
      },
    },
  },
};
