import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://soundoussehayaty.github.io',
  base: '/soundoussehayatyportfolio',
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
});
