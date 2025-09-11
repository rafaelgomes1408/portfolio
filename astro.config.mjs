import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // importante para GitHub Project Pages:
  site: 'https://rafaelgomes1408.github.io/portfolio',
  base: '/portfolio',
  output: 'static',
  integrations: [tailwind({ applyBaseStyles: true })],
});
