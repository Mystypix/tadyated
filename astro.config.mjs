import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';

// https://astro.build/config
export default defineConfig({
  site: 'https://tetovanited.cz',
  // Stránky se generují při buildu a Netlify je posílá rovnou z CDN.
  output: 'static',
  adapter: netlify(),
});
