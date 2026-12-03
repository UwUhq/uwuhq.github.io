/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dc: {
          lowest: 'var(--dc-bg-base-lowest)',
          lower: 'var(--dc-bg-base-lower)',
          primary: 'var(--dc-bg-base-primary)',
          surface: 'var(--dc-bg-surface-high)',
          higher: 'var(--dc-bg-surface-higher)',
          chat: 'var(--dc-chat-bg)',
          embed: 'var(--dc-embed-bg)',
          code: 'var(--dc-code-bg)',
          input: 'var(--dc-input-bg)',
          blurple: '#5865f2',
          blurpleHover: '#4752c4',
          blurpleSoft: '#c9cdfb',
          green: '#23a55a',
          greenBtn: '#248046',
          red: '#da373c',
          link: '#00a8fc',
          text: 'var(--dc-text-normal)',
          muted: 'var(--dc-text-muted)',
          header: 'var(--dc-header-primary)',
        },
      },
      fontFamily: {
        sans: [
          '"gg sans"',
          'var(--font-noto)',
          'Whitney',
          '"Helvetica Neue"',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        mono: [
          'var(--font-mono)',
          'Consolas',
          '"Andale Mono"',
          '"Courier New"',
          'monospace',
        ],
      },
    },
  },
  plugins: [],
};

export default config;
