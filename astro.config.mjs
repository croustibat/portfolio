// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: "https://baptiste.ultraviolettes.fr",
  trailingSlash: 'ignore',
  // Astro 7 defaults to 'jsx', which strips spaces between inline elements; keep the v6 behaviour.
  compressHTML: true,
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
