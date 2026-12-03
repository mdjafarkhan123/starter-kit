# Checks

A change is done when every line below that applies to it is true.

- `npm run build` finishes with no warning about the pages you changed. Its page checks only warn and never stop
  the build, so read the output. After a change to the trade setup, Layout or the build, `npm run build:demos`
  finishes too.
- After any markup change, the section check passes ([SKILL.md](SKILL.md) § Section structure).
- After adding to any critical CSS file, every page's inline CSS is under budget ([styles.md](styles.md)).
- Each changed page has its landmarks, one descriptive `h1`, headings in order, link text that says where the link
  goes, and alt text on every content image.
- The page's essential content works without JavaScript. Images keep their `width` and `height`, and images on the
  first screen load eagerly.
- The changed pages look right at the phone and desktop widths, and every control works by keyboard.
- Each built section matches its design ([Comparing with the design](#comparing-with-the-design)).

## Looking at pages

**Jafar runs the dev server, and you never start one** (`npm run dev`, `astro dev`, `astro preview`). Look at pages
on `http://localhost:4321/`. When the Chrome extension is not connected, use Playwright's headless Chromium from
`/home/jafar/Projects/Ucrm/node_modules/playwright`: scroll the page, wait about 2.5 s, then capture. Screenshots go
in your scratchpad.

## Comparing with the design

In Pencil, export each top-level section of the desktop and phone frames on its own (a whole frame comes out
shrunk). Screenshot the page at the same widths as the frames and compare section by section, measuring tops and
heights in the browser. Where they differ, read the exact values from `design.pen`. Colour variants of shared
components count. Text and photos may differ from the design; only the design counts. Fix and compare again before
you show Jafar.
