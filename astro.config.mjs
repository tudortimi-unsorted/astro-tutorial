// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  site: "https://tudortimi-astro-tutorial.netlify.app",
  integrations: [preact()]
});