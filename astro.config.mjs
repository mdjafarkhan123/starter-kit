import { defineConfig } from "astro/config";
import yaml from "@rollup/plugin-yaml";
import sitemap from "@astrojs/sitemap"; // Import the Astro sitemap integration
import buildChecks from "./src/integrations/build-checks.js";
import demoPaths from "./src/integrations/demo-paths.js";
import { checkTradeColors, useTrade } from "./src/integrations/trade.js";

// The trade this build shows: trades/<TRADE>/ (default: the first trade folder, A to Z). `TRADE=hvac npm run dev`
// previews another.
const trade = useTrade(process.env.TRADE);
// Its colours (trades/<trade>/colors.css) may only set the design's colour tokens; anything else stops the build.
checkTradeColors(trade);
// Demo builds (npm run build:demos) set DEMO_URL and serve each trade under /<trade>/; a client build sits at /.
// DEMO_BASE puts every trade one folder deeper, for a host that shows several designs: DEMO_BASE=/design-1 serves
// trades/roofing/ at /design-1/roofing/ (Uplift's preview server).
const demo = Boolean(process.env.DEMO_URL);
const demoBase = (process.env.DEMO_BASE ?? "").replace(/\/+$/, "");
if (demoBase && !/^(\/[a-z0-9][a-z0-9-]*)+$/.test(demoBase)) throw new Error(`DEMO_BASE must look like /design-1, not "${demoBase}"`);
const { publicSite } = await import("./src/data/client.js");

// https://astro.build/config
export default defineConfig({
    // Production URL for the sitemap and canonical links; set it in trades/<trade>/data/client.js (websiteUrl).
    site: publicSite.websiteUrl,
    base: demo ? `${demoBase}/${trade}` : "/",
    
    // Enable sitemap auto-generation on build
    integrations: [
        // Demos are noindex: no sitemap. Their root links get the /<trade> prefix after the build.
        ...(demo ? [demoPaths()] : []),
        ...(demo ? [] : [sitemap({
            // Pages kept out of Google (noindex) are listed here, e.g. a thank-you page.
            filter: (page) => !page.endsWith("/thank-you/"),
        })]),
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
