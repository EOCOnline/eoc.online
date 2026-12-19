import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://eoc.online',
  // Same addresses Hugo gave: /folder/ served from folder/index.html (SITE-0004 rule 1).
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !['/404', '/about/ai/', '/search/'].some((p) => new URL(page).pathname.startsWith(p)),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Every script is a file (CSP script-src 'self'): never inline small assets as data: URLs.
    build: { assetsInlineLimit: 0 },
  },
});
