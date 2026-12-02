---
name: develop
description: Building this Astro site in code - section structure, components, trade content, styles, scripts, icons and the checks before finishing. Use for any change in src/, trades/ or public/, turning a Pencil design into code, or changing the build.
---

# Develop

## Critical rules

- **One container per section:** [Section structure](#section-structure) below.
- **Tokens only.** Every value in CSS and SCSS is a token from `src/styles/critical.css`. Add a missing token there
  and in `design.pen`, named like its neighbours.
- **Content lives in the trade folder.** Text, photos and videos go in `trades/<trade>/`; code imports them through
  `src/trade/` ([content.md](content.md)).
- **BEM class names:** `block`, `block__element`, `block--modifier`.
- **Mobile-first, with only the breakpoints in `src/styles/utils/_mixins.scss`.** Base rules are for phones;
  larger screens are added with `min-width` queries at those widths and no others:
    - SCSS files: `@include respond-to(<name>)`.
    - Critical CSS files (plain CSS, so they can't use the mixin): `@media (min-width: …)` with the same values.
    - JavaScript `matchMedia`: the same values.

    When a design needs a width that isn't there, ask Jafar.

- **Sizes that grow with the screen are fluid.** A font size, gap, padding or margin that is one value on phones
  and a bigger one on desktop uses one fluid token, set once, with no breakpoint ([styles.md](styles.md) § Tokens).
  Breakpoints are for layout changes: columns, stacking, showing or hiding.
- **Reuse components.** Look in `src/components` before writing markup, and extend an existing component's props
  while keeping its current uses working. A new component is only for markup used in two or more places, and Jafar
  approves it first: tell him what it is for, where it is reused and why no existing component fits. One-off
  sections stay in their page.

## Topic files

| File                               | Read before                                                          |
| ---------------------------------- | -------------------------------------------------------------------- |
| [content.md](content.md)           | adding or changing text, photos, videos or links; adding a trade     |
| [styles.md](styles.md)             | writing any CSS or SCSS                                              |
| [pages.md](pages.md)               | adding a page; changing Layout, a page's SEO data or its stylesheets |
| [interactions.md](interactions.md) | adding or changing JavaScript that runs in the browser               |
| [icons.md](icons.md)               | adding or using an icon                                              |
| [checks.md](checks.md)             | saying any change is done                                            |

## Section structure

Inside a `<section>`, place main content inside a width-constrained `__wrapper container` element.
Direct children of `<section>` outside `__wrapper container` are allowed only for full-bleed or full-width elements that span the section or edge-to-edge strip:

- Background image or video covering the section
- Full-width strips or bands (such as a logo strip)

Keep normal section content (headings, copy, buttons, cards, grids) inside `__wrapper container`. When using a background image or video, layer it behind the content so text and interactive elements remain readable and clickable.

Example:

```astro
<section id="hero" class="hero" aria-labelledby="hero-heading">
    <Image ... class="hero__image"/>        <!-- background -->
    <div class="hero__wrapper container">    <!-- all the content -->
        <h1 id="hero-heading" class="hero__title">{hero.title}</h1>
        ...
    </div>
    <div class="hero__band">...</div>        <!-- full-bleed band -->
</section>
```

- Content is built in normal flow; only backgrounds are positioned behind it.
- Section and heading IDs are unique, and `aria-labelledby` names the section's real heading. The page's main
  heading is its only `h1`; the headings below it step down in order.

**Done when** `python3 .claude/skills/develop/scripts/check-sections.py` shows no ERROR, and every CHECK it lists is
a background or a full-bleed band.
