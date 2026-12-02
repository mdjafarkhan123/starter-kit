# Icons

- Icons are `<symbol>`s in two sprites: `public/abovethefold.svg` for icons shown above the fold, `public/sprite.svg`
  for the rest. A new icon is a new symbol in one of them.
- Render an icon with `src/components/Svg.astro`, imported as `Icon`: `name` is the symbol ID, `src` is
  `"abovethefold"` or `"sprite"`.
- `Icon` is always hidden from screen readers (`aria-hidden`), so a control that shows only an icon needs its own
  `aria-label`.
