# Pages and Layout

Start by reading `src/layout/Layout.astro`, `src/pages/index.astro` and `src/pages/404.astro`: together they show
how a page is put together.

- **SEO data goes through Layout's props.** Each page has its own title and description, and a correct canonical
  URL. Layout adds the social metadata and structured data; structured data uses only verified business facts.
- **A page's own stylesheets go in its `<Fragment slot="bottom-style">`**, the last thing inside `<Layout>`: a
  `?url` import, a deferred link and a matching `<noscript>` fallback, the way existing pages do it.
