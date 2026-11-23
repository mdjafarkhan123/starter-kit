import { defineConfig } from "astro/config";
import yaml from "@rollup/plugin-yaml";
import sitemap from "@astrojs/sitemap"; // Import the Astro sitemap integration
import { publicSite } from "./src/data/client.js";
import buildChecks from "./src/integrations/build-checks.js";

// https://astro.build/config
export default defineConfig({
    // Production URL for the sitemap and canonical links; set it in src/data/client.js (publicSite.websiteUrl).
    site: publicSite.websiteUrl,
    
    // Enable sitemap auto-generation on build
    integrations: [
        sitemap({
            // Pages kept out of Google (noindex) are listed here, e.g. a thank-you page.
            filter: (page) => !page.endsWith("/thank-you/"),
        }),
        // Warnings (never errors): title and description lengths and duplicates. See src/integrations/build-checks.js.
        buildChecks(),
    ],

    vite: {
        plugins: [yaml()],
        build: {
            cssCodeSplit: true,
        },
        css: {
            preprocessorOptions: {
                scss: {
                    // This tells Sass it can look in these folders automatically
                    loadPaths: ["./src/styles"],
                },
            },
        },
    },
});
