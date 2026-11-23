/**
 * client.js
 * Client facts: the one file to change first for a new site.
 * Every page, the header and footer, the structured data and the sitemap read from it.
 * Everything here is a placeholder (Acme Services, Springfield, (555) numbers): replace it with the client's
 * verified details before launch.
 * Keep all editable text in src/data so .astro files stay presentation-only.
 */

/* ============================ Public site settings ============================ */
// Opening hours: pages write them from these parts.
const hours = {
    days: "Mon–Fri",
    daysLong: "Monday to Friday",
    open: "8am",
    close: "6pm",
    // The days the office is shut, for "Closed weekends and major holidays."
    closed: "weekends",
    // schema.org openingHours format.
    schema: "Mo-Fr 08:00-18:00",
};
// The state's full name: licence lines, legal terms, questions.
const state = "Illinois";

export const publicSite = {
    // "First word" renders as the wordmark, the rest as its small subtitle (Brand.astro).
    name: "Acme Home Services",
    owner: "Alex Morgan",
    foundingYear: 2015,
    websiteUrl: "https://www.example.com",
    city: "Springfield",
    region: "IL",
    state,
    areaName: "Greater Springfield",
    areas: ["Springfield"],
    address: {
        street: "123 Main St",
        locality: "Springfield",
        region: "IL",
        postalCode: "62701",
        country: "US",
    },
    contact: {
        email: "hello@example.com",
        phone: "(555) 010-0000",
        // Digits only, with country code, for tel: and sms: links.
        phoneHref: "+15550100000",
    },
    hours: {
        ...hours,
        // "Mon–Fri · 8am – 6pm" (footer), "Mon–Fri, 8am to 6pm" (copy), "8am–6pm" (short lines).
        label: `${hours.days} · ${hours.open} – ${hours.close}`,
        text: `${hours.days}, ${hours.open} to ${hours.close}`,
        range: `${hours.open}–${hours.close}`,
        short: `Call or text · ${hours.days}`,
    },
    // The real Google rating. Never added to structured data (Google treats a site's own rating of itself as
    // self-serving).
    rating: {
        value: 4.9,
        count: 100,
        source: "Google",
    },
    // Where form leads are sent (Jafar's CRM webhook). Connected later.
    leadWebhookUrl: "",
    // Leave a link "" and it is not rendered.
    social: {
        facebook: "",
        instagram: "",
        youtube: "",
        google: "",
    },
    license: `Licensed & insured in ${state}`,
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
