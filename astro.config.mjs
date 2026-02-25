import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import partytown from '@astrojs/partytown';

import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
  integrations: [partytown({ config: { forward: ['dataLayer.push'] } })],
  experimental: { svgo: true },
  adapter: cloudflare(),
});