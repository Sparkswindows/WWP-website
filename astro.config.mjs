import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://windowwashing.pro',
  trailingSlash: 'always',
  integrations: [react(), sitemap({ filter: (p) => !/\/(thanks|404)\/?$/.test(p) })],
});
