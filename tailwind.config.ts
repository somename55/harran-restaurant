import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'kirmizi': '#B91C1C',        // Deep Turkish red
        'kirmizi-dark': '#991B1B',
        'altin': '#D4A017',           // Gold
        'altin-light': '#F0D060',
        'koyu': '#1C1917',            // Dark charcoal
        'bej': '#FBF7F0',             // Warm off-white
        'krem': '#F5EDE0',            // Cream
        'toprak': '#8B6914',          // Earthy brown
        'zeytin': '#6B7B3A',          // Olive green
        'bakir': '#B87333',           // Copper
        'gri': {
          'sicak': '#78716C',
          'acik': '#E7E5E4',
        },
      },
      fontFamily: {
        'display': ['Playfair Display', 'Georgia', 'serif'],
        'body': ['Lato', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-md': ['1.75rem', { lineHeight: '1.3' }],
        'display-sm': ['1.375rem', { lineHeight: '1.4' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
