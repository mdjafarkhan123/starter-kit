/**
 * trade.js
 * Picks the trade a build or dev server shows. src/trade is a link to trades/<trade>/, so pages, data files
 * and these build scripts all import the trade's files by one fixed path ("../trade/data/services.js").
 * The link is made here, by astro.config.mjs, and is not committed (.gitignore).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const tradesDir = path.join(root, "trades");
const link = path.join(root, "src/trade");

// Every trade folder name ("cleaning", "hvac"), A to Z.
export const tradeNames = () =>
    fs.readdirSync(tradesDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();

// Points src/trade at trades/<name> (default: the first trade folder, A to Z) and returns the name. Throws for a
// trade that has no folder.
export function useTrade(name = tradeNames()[0]) {
    if (!tradeNames().includes(name)) throw new Error(`No trade "${name}": make trades/${name}/ (see TRADES.md)`);
    const target = path.join("..", "trades", name);
    let current = null;
    try {
        current = fs.readlinkSync(link);
    } catch {}
    if (current !== target) {
        fs.rmSync(link, { force: true, recursive: false });
        // A junction on Windows needs no admin rights; elsewhere the type is ignored.
        fs.symlinkSync(target, link, "junction");
    }
    return name;
}

// A trade's own colours: trades/<name>/colors.css holds one `:root { }` block that may set only the `--color-*`
// tokens src/styles/critical.css defines. Layout inlines it after critical.css, so a token it sets replaces the
// design's value and a token it leaves out keeps it. Throws, stopping the build, for anything else: a misspelt
// token would otherwise do nothing without a word.
export function checkTradeColors(name) {
    const file = path.join(tradesDir, name, "colors.css");
    if (!fs.existsSync(file)) throw new Error(`trades/${name}/colors.css is missing: copy one from another trade (see TRADES.md)`);
    const css = fs.readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").trim();
    const block = css.match(/^:root\s*\{([^{}]*)\}$/);
    if (!block) throw new Error(`trades/${name}/colors.css: it may hold only one ":root { }" block of colour tokens`);
    const critical = fs.readFileSync(path.join(root, "src/styles/critical.css"), "utf8");
    const known = new Set(critical.match(/--color-[\w-]+(?=\s*:)/g));
    for (const line of block[1].split(";").map((part) => part.trim()).filter(Boolean)) {
        const [, token, value] = line.match(/^(--[\w-]+)\s*:\s*(.+)$/s) ?? [];
        if (!token || !value.trim()) throw new Error(`trades/${name}/colors.css: "${line}" is not "--color-name: value"`);
        if (!known.has(token)) throw new Error(`trades/${name}/colors.css: ${token} is not a colour token in src/styles/critical.css`);
    }
}
