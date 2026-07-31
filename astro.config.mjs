import { defineConfig } from 'astro/config';
import partytown from '@astrojs/partytown';

import netlify from '@astrojs/netlify';

// https://astro.build/config
export default defineConfig({
  integrations: [partytown({ config: { forward: ['dataLayer.push'] } })],
  output: 'server',
  adapter: netlify(),
  client: {
    module: 'esm'
  }
});
