/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gov: {
          // India-style professional palette (saffron/white/green + Ashoka/ink neutrals)
          saffron: {
            50: '#fff7ed',
            100: '#ffedd5',
            200: '#fed7aa',
            300: '#fdba74',
            400: '#fb923c',
            500: '#ff9933',
            600: '#ea7a12',
            700: '#c35d0a',
            800: '#9a470b',
            900: '#7c3a0c',
          },
          green: {
            50: '#ecfdf5',
            100: '#d1fae5',
            200: '#a7f3d0',
            300: '#6ee7b7',
            400: '#34d399',
            500: '#138808',
            600: '#0f6e06',
            700: '#0c5605',
            800: '#0b4306',
            900: '#083306',
          },
          ashoka: {
            50: '#eef2ff',
            100: '#e0e7ff',
            200: '#c7d2fe',
            300: '#a5b4fc',
            400: '#818cf8',
            500: '#4f46e5',
            600: '#3f36d3',
            700: '#2f2aa8',
            800: '#24207f',
            900: '#1a237e',
          },
          ink: {
            50: '#f3f6fb',
            100: '#e6edf7',
            200: '#cbd9ee',
            300: '#a9bedf',
            400: '#7a9cc9',
            500: '#557bb3',
            600: '#3e6098',
            700: '#2f4a77',
            800: '#203451',
            900: '#0b1f3a',
          },
          blue: {
            50: '#f0f4f8',
            100: '#d9e2ec',
            200: '#bcccdc',
            300: '#9fb3c8',
            400: '#829ab1',
            500: '#627d98',
            600: '#486581',
            700: '#334e68',
            800: '#243b53',
            900: '#102a43',
          },
          gold: {
            50: '#fffbea',
            100: '#fff3c4',
            200: '#fce588',
            300: '#fadb5f',
            400: '#f7c948',
            500: '#f0b429',
            600: '#de911d',
            700: '#cb6e15',
            800: '#b44d12',
            900: '#8d2b0b',
          }
        }
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      backgroundSize: {
        '200%': '200% 200%',
      },
    },
  },
  plugins: [],
};
