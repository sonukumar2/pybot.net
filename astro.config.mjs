// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://pybot.net',
  integrations: [sitemap()],
  build: { format: 'directory' },
});
