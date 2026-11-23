/**
 * demo-paths.js
 * Demo builds only (astro.config.mjs): each trade is served under its own path, design1.vercel.app/hvac/.
 * Data files, components and critical CSS write site links from the root ("/services/", "/fonts/…",
 * "/sprite.svg#phone") so a client's site at "/" needs no change. After the build, this adds the trade's base
 * ("/hvac") to every such link in the pages and stylesheets, and to absolute links on the demo host
 * (canonical, share image, structured data). Astro's own files (/hvac/_astro/…) already carry it.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Every file under `dir` whose name ends with one of `endings`.
function files(dir, endings) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) return files(full, endings);
        return endings.some((ending) => entry.name.endsWith(ending)) ? [full] : [];
    });
}

export default function demoPaths() {
    let base;
    let origin;
    return {
        name: "demo-paths",
        hooks: {
            "astro:config:done": ({ config }) => {
                base = config.base.replace(/\/$/, "");
                origin = new URL(config.site).origin;
            },
            "astro:build:done": ({ dir, logger }) => {
                if (!base) return;
                // A root path that does not already start with the base: "/services/" yes, "/hvac/_astro/…" no.
                const notBased = `(?!/|${escape(base.slice(1))}(?:/|"|'|\\)|$))`;
                const attribute = new RegExp(`(\\s(?:href|src|action|poster|data-[\\w-]+)=["'])/${notBased}`, "g");
                const cssUrl = new RegExp(`(url\\(\\s*["']?)/${notBased}`, "g");
                const absolute = new RegExp(`(${escape(origin)})/${notBased}`, "g");
                // The bare host ("https://design1.vercel.app" in structured data) means the trade's home.
                const bareHost = new RegExp(`(["'])${escape(origin)}(["'])`, "g");
                const root = fileURLToPath(dir);
                let changed = 0;
                for (const file of files(root, [".html", ".css"])) {
                    const before = fs.readFileSync(file, "utf8");
                    let after = before.replace(cssUrl, `$1${base}/`).replace(absolute, `$1${base}/`);
                    if (file.endsWith(".html")) {
                        after = after.replace(attribute, `$1${base}/`).replace(bareHost, `$1${origin}${base}$2`);
                    }
                    if (after !== before) {
                        fs.writeFileSync(file, after);
                        changed += 1;
                    }
                }
                logger.info(`Links moved under ${base}/ in ${changed} files`);
            },
        },
    };
}
