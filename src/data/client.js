/**
 * client.js
 * The current trade's client facts (src/trade/data/client.js, the one file to change first) with the values
 * every page derives from them. Pages, components and data files import from here.
 * src/trade points at trades/<trade>/; astro.config.mjs sets it from TRADE (see TRADES.md).
 */

import { facts } from "../trade/data/client.js";

// Demo builds (scripts/build-demos.js, Uplift's preview server) show a made-up business to people deciding on a
// design. They are never indexed, and their forms send nothing: a request goes only to the thank-you page.
export const demoBuild = Boolean(process.env.DEMO_URL);

// What a demo's thank-you page says, so nobody thinks a real business got their request.
export const previewNote = "This is a preview: your customers' requests would arrive in your CRM.";

export const publicSite = {
    ...facts,
    // Demo builds are served from the demo host, not the client's domain.
    websiteUrl: process.env.DEMO_URL || facts.websiteUrl,
    leadWebhookUrl: demoBuild ? "" : facts.leadWebhookUrl,
};

// Whole years since the founding year ("10 yrs").
export const yearsInBusiness = new Date().getFullYear() - publicSite.foundingYear;

// Derived links used by every call, text and contact button.
export const contactLinks = {
    tel: `tel:${publicSite.contact.phoneHref}`,
    sms: `sms:${publicSite.contact.phoneHref}`,
    mail: `mailto:${publicSite.contact.email}`,
    // Where quote/contact buttons go until the new site has its own form.
    quote: "/#contact",
    // Google Maps directions to the office address.
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        [publicSite.address.street, publicSite.address.locality, publicSite.address.region, publicSite.address.postalCode].join(", "),
    )}`,
};
