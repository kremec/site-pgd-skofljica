// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://www.pgd-skofljica.si",
  integrations: [sitemap()],
  build: { inlineStylesheets: "always" },

  vite: {
    plugins: [tailwindcss()],
  },
});
