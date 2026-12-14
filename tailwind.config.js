/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canopy: '#0C2117',
        emeraldDeep: '#153827',
        bambooGreen: '#2A6345',
        sunlitYellow: '#EAB308',
        marigold: '#FACC15',
        warmCream: '#FCFBF4',
        softGold: '#F5F1DF',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
