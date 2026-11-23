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
