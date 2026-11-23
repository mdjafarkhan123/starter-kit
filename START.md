# Starting a new site from this kit

The kit is the engineering of a finished site with no design in it: Layout (SEO, social cards, structured data,
inlined and minified critical CSS, deferred styles), the script loader, the SCSS setup, the data-file pattern,
build checks, agent rules and the campaign skill. The design, the pages and the components are made new for
each site.

## 1. Make the copy

1. Copy the whole `Website-Starter-Kit` folder to `Projects/<new-site>` (leave this kit untouched).
2. In the copy: `npm install`, then `npm run build` once. It should build two pages (home and 404) with no
   warnings.
3. `git init` and make a first commit, so every later change shows against the clean kit.
4. Rename `trades/example/` to the first trade you will show (`trades/cleaning/`). Every trade is a folder of
   content in `trades/`; `TRADES.md` explains how trades work and how to add one.

## 2. Give the new session what it needs

- `design-reference/` — inspiration screenshots, and website URLs in `design-reference/reference`.
- `trades/<trade>/data/client.js` — the business facts, if known now (name, city, phone, hours, address,
  website). Placeholders are fine while designing.
- `business.md` — what Jafar's agency offers; change only if the offer changed.

## 3. Start the campaign

Open Claude Code in the new folder and say what to build, for example:

> I like this type of design (see design-reference). Let's build a new website for <client / trade>.
> Start a campaign.

The campaign-memory skill plans it in `docs/plans/` and keeps the position in `Memory/`. The usual order:

1. Homepage designed in Pencil (`design.pen`), desktop then phone. Jafar reviews the whole page.
2. Design tokens from `design.pen` into `src/styles/critical.css`: values change, names stay. Pick fonts and
   replace the files in `public/fonts` (keep the family names Heading, Body, Accent, or update the
   `@font-face` blocks and the preloads in Layout together).
3. Homepage built: Header and Footer restyled, sections in `index.astro`, copy in `trades/<trade>/data/home.js`, first-screen CSS
   in `pages/home/critical.css`, the rest in `home.scss`.
4. Inner pages designed, then built, one at a time. Shared blocks become components when a second page needs
   them.
5. 404 redesigned to look like a 404. Legal, thank-you and other pages as the site needs them.

## 4. What to replace before launch

| What                  | Where                                                             |
| --------------------- | ----------------------------------------------------------------- |
| Client facts          | `trades/<trade>/data/client.js` (every placeholder: Acme, Springfield, (555)) |
| Site URL              | `websiteUrl` in `client.js` and the `Sitemap:` line in `public/robots.txt` |
| Logo mark             | `trades/<trade>/images/logo/logo.svg` (classes `logo__bg`, `logo__icon`) |
| Favicon               | `public/favicon.svg`                                              |
| Share image           | `trades/<trade>/images/share/share.jpg` (any size, cropped to 1200 × 630) |
| Fonts                 | `public/fonts/*.woff2`                                            |
| Icons                 | `public/abovethefold.svg` (first screen) and `public/sprite.svg` (the rest) |
| Menu                  | `navigation.items` in `trades/<trade>/data/site.js`               |

## What the kit leaves out on purpose

The last site's design and its components (cards, reviews, pricing, quote form, map, before/after...). Keeping
them would pull every new site toward the old look, because the rules say to reuse existing components. When
the new site needs one of those features, build it for the new design; the old site's code
(`Projects/Client(Cleaning)`) can be read as a reference for its logic.

## Keeping the kit current

When a site fixes something in the shared engineering (Layout, the build checks, the critical-CSS pipeline,
`menu.js`, the trade setup, the campaign skill, the agent rules), make the same fix here, so the next site starts with it.
