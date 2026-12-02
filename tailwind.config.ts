import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // The main color (space-ranger purple). The name stays "columbia" so course
        // updates to the screens still apply cleanly.
        columbia: {
          50: '#f7f3fc',
          100: '#ede4f8',
          200: '#dccbf1',
          300: '#c2a3e6',
          400: '#a375d7',
          500: '#8650c4',
          600: '#6f35ad',
          700: '#5c2a90',
          800: '#4a2275',
          900: '#35185a',
        },
        // The accent color (lime green).
        ranger: {
          100: '#ecf9d5',
          300: '#bfe96f',
          400: '#9fd836',
          500: '#84c11f',
          700: '#4c7311',
        },
      },
    },
  },
  plugins: [],
};

export default config;
