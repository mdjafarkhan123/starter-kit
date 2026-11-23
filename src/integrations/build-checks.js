/**
 * build-checks.js
 * Page checks run by `npm run build` (astro.config.mjs). They only warn, never stop the build.
 * After the build: an indexed page whose title is over 60 characters, whose description is outside 70–165,
 * or whose title or description another page already uses.
 * Add data checks (an "astro:build:start" hook) when the new site has lists that pages link to by key.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const titleMax = 60;
const descriptionRange = [70, 165];
const decode = (text) =>
    text
        .replace(/&amp;/g, "&")
        .replace(/&#39;|&#x27;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">");

function pageChecks(dist, warn) {
    const pages = [];
    const visit = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) visit(full);
            else if (entry.name.endsWith(".html")) pages.push(full);
        }
    };
    visit(dist);
    const seen = { title: new Map(), description: new Map() };
    for (const file of pages.sort()) {
        const html = fs.readFileSync(file, "utf8");
        if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
        const page = `/${path.relative(dist, file).replace(/index\.html$/, "")}`;
        const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
        const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
        if (title.length > titleMax) warn(`${page}: title is ${title.length} characters (keep it under ${titleMax}): ${title}`);
        if (description.length < descriptionRange[0] || description.length > descriptionRange[1]) {
            warn(`${page}: description is ${description.length} characters (keep it ${descriptionRange.join("–")})`);
        }
        for (const [kind, text] of [["title", title], ["description", description]]) {
            if (seen[kind].has(text)) warn(`${page}: same ${kind} as ${seen[kind].get(text)}`);
            else seen[kind].set(text, page);
        }
    }
}

export default function buildChecks() {
    return {
        name: "build-checks",
        hooks: {
            "astro:build:done": ({ dir, logger }) => {
                pageChecks(fileURLToPath(dir), (text) => logger.warn(text));
            },
        },
    };
}
