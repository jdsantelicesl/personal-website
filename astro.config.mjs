// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Your final URL. Change this once you have your domain.
  site: 'https://yourname.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
