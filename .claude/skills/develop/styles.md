# Styles

All styles live in `src/styles`, written in SCSS, except the critical CSS files below. Components have no `<style>`
blocks.

## Tokens

Tokens live in `src/styles/critical.css`. Keep the existing names and their grouping; values may change. Every
existing token stays, even when unused.

A fluid token (`clamp`) keeps its phone value up to 390 px wide, grows to its desktop value at the `desktop`
breakpoint in `_mixins.scss` (1200 px), and keeps that value on wider screens. Phones are designed at 360, so every
phone from 360 to 390 gets the phone value unchanged.

When an element's size differs between the phone and desktop designs and no fluid token has that pair, add one.
`python3 .claude/skills/develop/scripts/fluid-token.py <phone px> <desktop px>` prints its value and names any
token that already has it. Font sizes are `--fs-fluid-*`, spacing is `--space-fluid-*`.

## Critical CSS

Critical CSS is the CSS a page's first screen needs at the phone and desktop widths, inlined in that page so the
first screen shows without waiting for a stylesheet. Everything else goes in the deferred SCSS.

- `src/styles/critical.css`: only the first-screen CSS that every page uses: fonts, tokens, reset, buttons, small
  shared pieces, announcement bar, header, sticky bar. CSS that only some pages need goes in the files below, so
  no page inlines CSS it doesn't show.
- `src/styles/pages/<folder>/critical.css`: one page's own first-screen CSS, passed to Layout's `critical` prop as
  a `?raw` import. The inner-page hero and breadcrumbs are in `pages/inner/critical.css`, which Layout adds on
  pages with breadcrumbs.
- `src/styles/pages/sections/critical/<block>.css`: a block several pages share, in one file. A page that shows it
  on its first screen inlines it (`critical`); a page that shows it lower loads it deferred (`criticalLater`, a
  `?url` import).
- Each rule lives in one critical file only. When `critical.css` already has an empty rule for a selector, fill
  that rule in.
- **Budget:** each page's inline CSS stays under 14 KB gzipped, the first network round trip. After adding to any
  critical file, run `npm run build`, then `python3 .claude/skills/develop/scripts/inline-css-size.py`.
