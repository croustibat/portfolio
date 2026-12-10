// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: "https://baptiste.ultraviolettes.fr",
  trailingSlash: 'ignore',
  fonts: [{
    provider: fontProviders.google(),
    name: 'Bricolage Grotesque',
    cssVariable: '--font-bricolage',
    weights: [700],
    styles: ['normal'],
    subsets: ['latin', 'latin-ext'],
  }],
  vite: {
    plugins: [tailwindcss()]
  }
});
