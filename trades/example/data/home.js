/**
 * home.js
 * Homepage copy (src/pages/index.astro). Add one named export per homepage section as it is designed
 * (hero, services, reviews...), and render the page from them.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

export const homeSeo = {
    title: `${publicSite.name} | ${publicSite.city}, ${publicSite.region}`,
    description: `${publicSite.name} serves homes and businesses across ${publicSite.areaName}. Licensed, insured and local. Call or text for a free quote.`,
};

export const hero = {
    title: `${publicSite.name} in ${publicSite.city}`,
};
