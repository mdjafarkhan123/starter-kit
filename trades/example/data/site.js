/**
 * site.js
 * Site-wide copy: page metadata defaults, menus, header, footer and shared labels.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 * Add new site-wide groups here as named exports (quote form, sticky bar, announcement...).
 */

import { publicSite } from "../../../src/data/client.js";

/* ============================ Page metadata ============================ */
export const seo = {
    // Layout's fallback when a page passes no title or description; every real page passes its own.
    home: {
        title: `${publicSite.name} | ${publicSite.city}, ${publicSite.region}`,
        description: `${publicSite.name} serves homes and businesses across ${publicSite.areaName}. Licensed, insured and local. Call or text for a free quote.`,
    },
    organizationDescription: `${publicSite.name} is a local service business in ${publicSite.areaName}.`,
    priceRange: "$$",
    currency: "USD",
    // Describes the default sharing image (trades/<trade>/images/share/share.jpg) on social cards.
    shareImageAlt: `${publicSite.name}, ${publicSite.city}`,
};

/* ============================ Shared labels ============================ */
export const navigation = {
    skipLink: "Skip to content",
    // Read after the brand name on the logo link: "Acme Home Services — Home".
    homeLabel: "Home",
    openLabel: "Open menu",
    closeLabel: "Close menu",
    menuLabel: "Menu",
    mainLabel: "Main navigation",
    mobileLabel: "Mobile navigation",
    // Top items link to real pages. A page is marked current in the menu, and so is its parent for pages
    // under it (/services/x/ marks Services). Add items as the pages are built.
    items: [{ label: "Home", href: "/" }],
};

export const breadcrumbs = {
    label: "Breadcrumb",
    home: "Home",
};

export const header = {
    phoneCaption: publicSite.hours.short,
    callLabel: `Call ${publicSite.contact.phone}`,
    cta: "Free quote",
};

/* ============================ Footer ============================ */
export const footer = {
    label: "Site footer",
    navLabel: "Footer navigation",
    contactHeading: "Contact",
    hoursHeading: "Hours",
    copyright: `© ${new Date().getFullYear()} ${publicSite.name}. All rights reserved.`,
};
