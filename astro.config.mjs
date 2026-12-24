import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://mahfujarr.xyz",
  base: "/blog",
  integrations: [sitemap()],
});
