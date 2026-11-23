/**
 * build-demos.js — `npm run build:demos`
 * Builds this design once per trade folder in trades/ into dist/<trade>/, so one deployment serves every
 * trade's demo: design1.vercel.app/cleaning/, design1.vercel.app/hvac/ … Demo pages are noindex.
 * dist/index.html lists the trades, so the bare host is not a 404.
 *
 * DEMO_URL is the demo host ("https://design1.vercel.app"). On Vercel it defaults to the project's
 * production address; locally to http://localhost:4321. `npm run build:demos -- hvac roofing` builds only
 * those trades (the others are left as they are in dist/).
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { tradeNames, useTrade } from "../src/integrations/trade.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = path.join(root, "dist");
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const demoUrl = process.env.DEMO_URL || (host ? `https://${host}` : "http://localhost:4321");

const all = tradeNames();
const asked = process.argv.slice(2);
const unknown = asked.filter((name) => !all.includes(name));
if (unknown.length) throw new Error(`No trade folder for: ${unknown.join(", ")} (have: ${all.join(", ")})`);
const trades = asked.length ? asked : all;

// A full run starts from an empty dist/, so a removed trade disappears from the deployment.
if (!asked.length) fs.rmSync(dist, { recursive: true, force: true });

for (const trade of trades) {
    console.log(`\n=== ${trade} → dist/${trade}/`);
    const result = spawnSync("npx", ["astro", "build", "--outDir", path.join("dist", trade)], {
        cwd: root,
        stdio: "inherit",
        env: { ...process.env, TRADE: trade, DEMO_URL: demoUrl },
    });
    if (result.status !== 0) process.exit(result.status ?? 1);
}
// Leave src/trade on the default trade for `npm run dev` and `npm run build`.
useTrade();

// The bare host lists every trade built in dist/.
const built = fs.readdirSync(dist).filter((name) => all.includes(name));
const items = built.map((name) => `<li><a href="/${name}/">${name.replace(/-/g, " ")}</a></li>`).join("\n");
fs.writeFileSync(
    path.join(dist, "index.html"),
    `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Demo sites</title>
<style>body{font:18px/1.6 system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1.5rem}li{text-transform:capitalize}</style>
</head>
<body><h1>Demo sites</h1><ul>
${items}
</ul></body>
</html>
`,
);
console.log(`\nDemos built: ${built.map((name) => `${demoUrl}/${name}/`).join("  ")}`);
