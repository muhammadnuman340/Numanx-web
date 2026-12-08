// Tailwind v3 config for public/demos/angara.html (moved here from the page, which used the Play CDN).
module.exports = {
  ...require('./page.cjs')('angara'),
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0908',
        ash: '#1A1513',
        crimson: '#9E1B1B',
        crimsonDeep: '#6D1010',
        brass: '#D4A359',
        brassLight: '#F0CB85',
        ivory: '#F6EFE6',
        parchment: '#EDE2D3',
        ink: '#1C1613',
        muted: '#665A52',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
};
