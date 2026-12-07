// Tailwind v3 config for public/demos/zafraan.html (moved here from the page, which used the Play CDN).
module.exports = {
  ...require('./page.cjs')('zafraan'),
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
};
