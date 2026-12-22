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
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you') && !page.includes('/404') && !page.includes('/wcmp-privacy'),
    }),
  ],
});
