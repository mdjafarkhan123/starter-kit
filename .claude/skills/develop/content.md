# Trades and content

Read `TRADES.md` first: it explains trade folders, demo builds, root links and `photo()`.

- **All editable text is in the trade's data files**: headings, descriptions, button labels, accessible labels,
  image alt text and page metadata. Each kind has its file:
    - `client.js`: business facts (code reads them through `src/data/client.js`);
    - `site.js`: site-wide copy (menus, header, footer, forms, labels);
    - one file per page: `home.js`, `not-found.js`;
    - `sections.js`: shared sections' default copy;
    - one file per topic for entries that make pages or lists: `services.js`, `areas.js`, `reviews.js`,
      `questions.js`.

  Follow each file's existing named exports and their object and array shapes.
- **A new text field or photo goes into every trade folder**, so every trade still builds.
- **Files that need a fixed URL stay in `public/`**: the favicon, `robots.txt`.
