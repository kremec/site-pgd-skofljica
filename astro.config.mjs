// @ts-check

import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://www.pgd-skofljica.si",
  integrations: [sitemap()],
  build: { inlineStylesheets: "always" },

  vite: {
    plugins: [tailwindcss()],
  },
});
