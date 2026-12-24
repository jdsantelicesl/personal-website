// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Where the site is served. With a custom domain (or a repo named
  // jdsantelicesl.github.io), set `site` to that URL and remove `base`.
  site: 'https://jdsantelicesl.github.io',
  base: '/personal-website',
  vite: {
    plugins: [tailwindcss()],
  },
});
