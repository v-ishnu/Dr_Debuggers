/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F5F5F2',
        'bg-alt': '#ECECE6',
        'bg-card': '#FFFFFF',
        ink: {
          DEFAULT: '#0A0A0A',
          muted: '#5A5A55',
          faint: '#8E8E87',
          border: '#D8D8D0',
          'border-light': '#E8E8E0',
        },
        dark: {
          bg: '#0A0A0A',
          surface: '#141414',
          card: '#1A1A1A',
          border: '#282828',
          text: '#F5F5F2',
          muted: '#8A8A82',
        },
        signal: {
          orange: '#FF3E00',
          'orange-dark': '#E03700',
          green: '#00D664',
          blue: '#0066FF',
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      letterSpacing: {
        'tighter': '-0.035em',
        'tightest': '-0.05em',
        'widest-mono': '0.12em',
      },
    },
  },
  plugins: [],
};
