import { rename } from 'node:fs/promises';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://eugenegusakov.vercel.app',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap(),
    {
      name: 'sitemap-entrypoint',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await rename(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir));
        },
      },
    },
  ],
});
