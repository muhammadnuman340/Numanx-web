// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://web.numanxstudio.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file', // /restaurants.html served as /restaurants (Cloudflare Pages)
    inlineStylesheets: 'always', // one fewer request on slow mobile connections
  },
  compressHTML: true,
  // Internal links start loading on hover or focus; the demo button also on sight (see DemoButton).
  // Astro skips prefetching for Save-Data and 2G connections.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you') && !page.includes('/404'),
    }),
  ],
});
