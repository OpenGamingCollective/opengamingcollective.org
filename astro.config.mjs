import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";
import { hastScrollableTables } from "./src/lib/hast-scrollable-tables";

export default defineConfig({
  site: "https://opengamingcollective.org",
  image: {
    domains: ["avatars.githubusercontent.com"],
  },
  markdown: {
    processor: satteri({ hastPlugins: [hastScrollableTables] }),
    shikiConfig: {
      theme: "github-dark-default",
    },
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    build: {
      rollupOptions: {
        onwarn(warning, defaultHandler) {
          if (
            warning.code === "UNUSED_EXTERNAL_IMPORT" &&
            warning.message.includes("@astrojs/internal-helpers/remote")
          ) {
            return;
          }

          defaultHandler(warning);
        },
      },
    },
  },
});
