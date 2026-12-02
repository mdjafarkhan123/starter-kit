# Browser JavaScript

- Browser code, GSAP included, lives in one module per feature: `src/code/modules/<name>.js`.
- `src/code/interaction.js` imports and starts every module, at one of its load points: immediately (tiny or
  first-screen code), on the first interaction or after 10 s (animation, lazy loading), or when the module's
  section comes within 200 px of the screen. Choose the latest point the feature allows.
- A module returns quietly when its elements are missing, so it is safe on every page.
- Use the libraries already in `package.json` before adding one.
