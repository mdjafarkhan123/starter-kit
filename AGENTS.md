# Agent instructions

These conventions apply throughout this Astro project. Preserve the existing structure when adding or changing features. Prefer explicit, maintainable code.

## Skills

**Campaigns.** Load the `campaign-memory` skill (`.claude/skills/campaign-memory/SKILL.md`) to guide multi-session
work from planning through design, building, checking and handover, including `read memory and continue`, and to
check the project's setup. It keeps the current position in `Memory/`. Clear single-session tasks take its short
path.

**Saving campaign memory.** In campaign work, before saying you are done, ask Jafar
"Shall I update the campaign memory now?" and save once he says yes.

## Working together

Several agents work in the main project folder, on `main`, at the same time. Claims keep them apart; manage
them with `python3 .claude/skills/campaign-memory/scripts/agent-work.py <command>`:

1. Before changing files, run `list` and pick a task nobody has claimed.
2. Claim it: `claim <campaign-or-standalone> <task-id> --owner <session-label> --mode write --area <area>`
   (`--mode read` for research). `--area` names everything the task changes that another task could also
   change: a feature, a shared component, the database or migrations, an outside service. Repeat `--area` for
   each.
3. A refused claim means another agent holds that task or area: pick another task. When Jafar asked you to
   continue that exact task, its old session has ended: release that claim and claim the task yourself.
4. Commit only the files you changed, staged by name at commit time. Unsaved files you did not make belong to
   other agents.
5. When the task is finished and committed, run `release <id>`.

When another agent's claim covers files you must change, or your change would leave the app broken while half
done, work in a separate copy as `.claude/skills/campaign-memory/copies.md` says.

## Before editing

- Read the files you will change and their existing callers or imports.
- For page or layout work, read `src/layout/Layout.astro`, `src/pages/index.astro` and `src/pages/404.astro`.
- For content work, read `TRADES.md` and the trade folder's data files you will change.
- For design work, read `DesignPreference.md` (then the page for your stage) and look at everything in `design-reference/`.
- For UI work, inspect `src/components` for reusable components before writing new markup.

## Design rules (Jafar's standing taste)

These came from building earlier sites; they apply to every design and build in this project.

- **References are inspiration.** Screenshots in `design-reference/` and sites listed in
  `design-reference/reference` shape design sense (type scale, colour rhythm, restraint). Never copy their
  sections or layouts; make original moves that fit the brand. When visiting live reference sites, read
  styles through page scripts; no screenshots unless asked.
- **Mobile is its own design.** Design phone screens as their own composition: same content and brand, but
  phone-native patterns where they fit (swipe rows instead of grids, toggles instead of wide tables, one plan at
  a time, collapsible footer, sticky call/quote bar). Never just stack the desktop sections.
- **Surfaces never blend.** Cards, panels and alternating bands always use a different colour from the page
  background (never white cards on a white page; a pale tint on a pale page blends too). Check background,
  white and offwhite/tint are distinct, and small text on tints keeps 4.5:1 contrast.
- **Fit content to page intent.** For each page, name the visitor's first question and make every hero
  element answer it. Special pages (404, thank-you, legal) get a composition that shows what they are: a 404
  must read as a 404 at a glance. Reuse the homepage's style tokens, not another page's content.
- **Simple content, beautiful look.** When Jafar calls something plain, static or minimal, keep the same
  content and improve the visual treatment (colour panels, type scale, accent font, depth). Do not add
  information, data or interactive widgets; ask before adding new UI to a card.
- **No extra writing per page.** Reading templates (articles, privacy, terms) never need a block someone must
  write for each page (summary, quick-answer box). Use what exists: title, description, photo, the text.
- **Contractor proof.** Clients' reviews are on Google, then Facebook, plus 4–5 trust badges (BBB, Google
  Guaranteed...). Never add Yelp, Houzz, Trustpilot or similar unless the client has them.
- **Videos outrank photos.** In proof blocks, show a job video on the first screen and video sections before
  photo grids. Client clips are upright phone videos: 9:16 cards. Never autoplay with sound.

## Working with Jafar

- **Review whole pages.** Jafar judges finished pages, one at a time (desktop first), not component kits,
  boards or skeletons. Build shared components as needed; his comments on a page change the components behind it.
- **"Don't build now" means design it.** Building means writing site code. When he says not to build something
  yet, still plan it and draw it in `design.pen`; hold back only the code. If unsure, ask "design now, code later?"
- **Dictation slips.** Jafar speaks his messages; match odd words by sound ("city card" meant the CTA card) and
  say which element you took it to mean.
- **Headless checks.** When the Chrome extension is not connected, screenshot the built site with Playwright's
  Chromium headless (`npm run build`, `npx astro preview`, scroll the page and wait ~2.5 s before capturing),
  and export `design.pen` sections one top-level frame at a time (export caps images at 8192 px).

## Components

- Reuse existing components. Modify their props or behavior when necessary, preserving existing usages.
- Create a component only when it will be used in at least two places. Keep one-off sections in their page.
- **Ask the user before creating any new component**, unless they have already explicitly approved that component. Explain its purpose, intended reuse, and why existing components cannot cover it.
- Store components in `src/components`, following the existing `ComponentName.astro` file convention.

## Trades and content

This site is one design shown to many contractor trades. The code in `src/` is the design; each trade is a
folder of content in `trades/<trade>/`. Read `TRADES.md` before you change content, add a trade, or change
how the site builds.

- Put all content in the trade folder: text in `trades/<trade>/data/`, photos in
  `trades/<trade>/images/<foldername>/`, videos in `trades/<trade>/videos/`. Never put text, photos or videos
  in `src/`. Trades share nothing: each trade folder has its own copy of every text and photo.
- In code, import content through `src/trade/`, never through `trades/<name>/`: `../trade/data/site.js`,
  `../trade/images/logo/logo.svg`. Load photos by name with `photo()` from `src/assets/media.ts`.
- When the design needs a new text field or photo, add it to every trade folder, so every trade still builds.
- Write site links from the root (`/contact/`, `/sprite.svg#phone`), never with a trade name in them. Demo
  builds add `/<trade>` to them.
- Keep all editable text in the trade's data files, including headings, descriptions, button labels,
  accessible labels, image alt text, and page metadata. Business facts go in `client.js` (code reads them
  through `src/data/client.js`); site-wide copy (menus, header, footer, forms, labels) in `site.js`; each
  page's copy in its own file (`home.js`, `not-found.js`); shared sections' default copy in `sections.js`
  (create it with the first shared section); entries that make pages or lists in their topic file (for
  example `services.js`, `areas.js`, `reviews.js`, `questions.js`). Follow the existing named exports and
  object/array structures; render content from those exports in templates.
- Store fonts in `public/fonts`.
- SVG icons follow the sprite rules below. Preserve existing public files that require a direct URL, such as the favicon and `robots.txt`.
- After changing the trade setup, Layout or the build, run both `npm run build` and `npm run build:demos`.

## Styling and responsiveness

- Use BEM naming: `block`, `block__element`, and `block--modifier`.
- Keep authored styles in `src/styles`. Use SCSS except for the critical CSS files below; avoid adding component-local style blocks or other standalone CSS files.
- Use these locations:
    - `src/styles/globals`: shared base styles.
    - `src/styles/pages/<foldername>`: page, Header, and Footer styles.
    - `src/styles/utils`: shared SCSS utilities and responsive mixins.
    - `src/styles/critical.css`: shared first-screen CSS only, inlined on every page: fonts, design tokens, reset, buttons, small shared pieces, announcement bar, header, sticky bar.
    - `src/styles/pages/<foldername>/critical.css`: that page's own first-screen CSS, passed to Layout's `critical` prop as a `?raw` import. The inner-page hero and breadcrumbs are in `pages/inner/critical.css` (Layout adds it on pages with breadcrumbs). A block several pages share has one file in `pages/sections/critical/`: the page that shows it on its first screen inlines it (`critical`); pages that show it lower load it deferred (`criticalLater`, a `?url` import). Never copy a rule into two critical files.
    - Critical CSS holds only what the first screen (1440 and 390) needs; everything else stays in the deferred SCSS. Budget: a page's inline CSS stays under 14 KB gzipped (the first network round trip); check it after adding to any critical file.
- Preserve existing token names and their organization in `src/styles/critical.css`. Values may change; add missing tokens using the existing naming pattern. Do not delete existing tokens.
- Fill existing empty rules in `critical.css` where appropriate instead of duplicating selectors elsewhere.
- Design the desktop composition first, then implement mobile-first: base rules for small screens, with `min-width` queries for larger screens.
- In SCSS, use the `respond-to` mixin from `src/styles/utils/_mixins.scss`, following existing imports.
- In critical CSS files, write plain CSS media queries using the breakpoint values in `_mixins.scss`. They are loaded as raw CSS and cannot import SCSS mixins.

## Layout and page structure

- Preserve the organization of `src/layout/Layout.astro`: frontmatter imports and data, head metadata, inline critical CSS, Header/main/Footer, deferred styles, fallbacks, and the script entry point.
- Pass page-specific SEO data through the existing Layout props.
- Keep each page's `<Fragment slot="bottom-style">` at the bottom inside `<Layout>`. Follow the existing stylesheet URL imports, deferred links, and matching `<noscript>` fallbacks.
- Use the existing `container` class and this section structure:

    ```astro
    <section id="services" class="services" aria-labelledby="services-heading">
        <div class="services__wrapper container">
            <!-- h2 heading can contain here or inside any div where appropriate based on design -->
            <h2 id="services-heading">{services.title}</h2>
            <!-- Section content -->
        </div>
    </section>
    ```

- Make section and heading IDs unique. Each `aria-labelledby` must reference the actual heading ID. Use an `h1` for the page's primary heading and appropriate heading levels thereafter.

## JavaScript and interactions

- Keep browser interaction logic, including GSAP code, in modules under `src/code/modules`, following the existing `<modulename>.js` convention.
- Import and initialize modules through `src/code/interaction.js`. Preserve its immediate, deferred, and section-based loading patterns; choose the appropriate path for each interaction.
- Keep page-specific modules safe to load when their target elements are absent.
- Use JavaScript, GSAP, Splide, or other tools when needed for the requested behavior. Prefer existing dependencies and patterns.

## SVG icons

- Store icon symbols in the two existing sprites:
    - `public/abovethefold.svg`: icons used above the fold.
    - `public/sprite.svg`: all remaining icons.
- Render icons through `src/components/Svg.astro`, conventionally imported as `Icon`. Match `name` to the symbol ID and select the sprite with `src="abovethefold"` or `src="sprite"`.
- Extend these sprites for new icons. Do not add third-party icon libraries or separate icon SVG files.
- Hide decorative icons from assistive technology; give icon-only controls an accessible label.

## SEO and completion checks

- For page changes, check semantic landmarks, one descriptive `h1`, logical heading order, meaningful link text, and appropriate image alt text.
- Supply a relevant page title and description, verify the canonical URL, and preserve the Layout's social metadata and structured-data integration. Use verified business facts in structured data.
- Keep essential content available without interaction scripts. Preserve image dimensions and appropriate loading behavior, particularly for above-the-fold images.
- For code changes, run the applicable checks from `package.json`, including the build. For visual or interaction changes, inspect affected pages at mobile and desktop widths and check keyboard operation.
- Report what changed, what was verified, and any checks blocked by existing project issues. For documentation-only edits, verify paths and instructions against the project; a build is unnecessary.
