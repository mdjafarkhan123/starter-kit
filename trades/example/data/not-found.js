/**
 * not-found.js
 * Copy for the not-found page (src/pages/404.astro), shown for any wrong address with a 404 status and kept
 * out of Google. Its design is redone per site: it must read as a 404 at a glance, not as a copied hero.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];

export const notFoundPage = {
    seo: {
        title: `Page not found | ${brand}`,
        description: `This page has moved or no longer exists. Go back to the ${publicSite.name} homepage, or call us for a free quote.`,
    },
    numerals: "404",
    title: "This page can't be found.",
    text: "The link may be old, or the page has moved.",
    home: "Back to the homepage",
    call: `Call ${publicSite.contact.phone}`,
};
