# Trades: one design, a demo for every contractor trade

A site made from this kit is one **design**. The same design is shown to many trades (cleaning, HVAC,
roofing…), so each trade gets its own demo, like `design1.vercel.app/hvac/`. The design is the code in
`src/`; each trade is a folder of content in `trades/`. A design fix reaches every trade at once.

## What a trade folder holds

```text
trades/<trade>/
  colors.css  the trade's own colours (below)
  data/     every piece of text: client.js (the business facts), site.js (menus, header, footer),
            home.js, not-found.js, and one file per page or topic as the site grows
  images/   every photo and image: logo/, share/, and one folder per page or topic
  videos/   job videos
```

- All content lives in the trade folder. Nothing is shared between trades: each trade has its own text,
  photos, blog and legal pages, even when two trades say the same thing.
- `src/` holds no content. The only files in `src/data/` are code helpers: `client.js` works out values
  from the facts (years in business, call and text links) and `format.js` turns lists into words.
- `trades/example/` is the starting trade, with placeholder text (Acme, Springfield, `(555)` numbers).

## Colours

A trade changes colour without code changes. `trades/<trade>/colors.css` holds one `:root { }` block that sets
the colour tokens from `src/styles/critical.css` that differ for this trade; a token it leaves out keeps the
design's value. Layout inlines it right after `critical.css`, so it reaches every page.

```css
:root {
    --color-primary: #b42318;
    --color-hover: #912018;
}
```

Every trade has the file, empty (`:root { }`) when it uses the design's colours. Only `--color-*` tokens that
`critical.css` defines are allowed: anything else (another token, a misspelt name, a rule) stops the build with
the reason (`checkTradeColors` in `src/integrations/trade.js`). Change a token's companions with it: a new
`--color-primary` usually needs `--color-secondary`, `--color-hover` and `--color-tint` too. Text on a coloured
background keeps a contrast of at least 4.5:1.

## Adding a trade

1. Copy a trade folder to `trades/<trade>/`. Use lower case and hyphens: `pressure-washing`.
2. Change its text in `data/`, its colours in `colors.css`, and replace its photos. Keep the photo file names the
   data files use.
3. Run `TRADE=<trade> npm run dev` to see it at `http://localhost:4321/`.
4. Run `npm run build:demos` to build every trade into `dist/<trade>/`, or `npm run build:demos -- <trade>`
   to build only that one.

When a new text field is added to the design, add it to every trade folder's data file.

## Builds

| Command | What it makes |
| --- | --- |
| `npm run dev` | the site for one trade at `/` (`TRADE=<trade>`; without it, the first trade folder A to Z) |
| `npm run build:demos` | every trade under its own path in one `dist/`, for one Vercel project. Demo pages are hidden from Google (`noindex`, no sitemap). `dist/index.html` lists the trades. |
| Uplift's preview server | each trade at `preview.upliftcontractor.com/<design>/<trade>/`, built by the CRM a minute after a push to the server's copy (`TRADE=<trade> DEMO_URL=https://preview.upliftcontractor.com DEMO_BASE=/<design> astro build`). Hidden from Google like every demo. |
| `TRADE=<trade> npm run build` | a paying client's site: one trade at the root `/` of their own domain, shown to Google, with a sitemap |

## Demos send nothing

A demo shows a made-up business, so its forms never reach anyone: in every demo build `leadWebhookUrl` is empty
whatever the trade's `client.js` says, and a form goes straight to the thank-you page. A design's thank-you page
shows `previewNote` from `src/data/client.js` when `demoBuild` is true.

## How it works

- `astro.config.mjs` reads `TRADE` and points the link `src/trade` at that trade's folder
  (`src/integrations/trade.js`). Code always imports content through that one path:
  `../trade/data/site.js`, `../trade/images/logo/logo.svg`. The link is made by each build and is not
  committed. Only one trade is active at a time.
- Photos are picked by name through `src/assets/media.ts`: `photo("services/deep")` is
  `trades/<trade>/images/services/deep.jpg`.
- Write every site link from the root (`/contact/`, `/sprite.svg#phone`). In demo builds,
  `src/integrations/demo-paths.js` adds `/<trade>` to them after the build, so the same code works under
  `/hvac/` and at a client's `/`.
- `scripts/build-demos.js` sets `DEMO_URL` (the demo host). On Vercel it is the project's production
  address; locally `http://localhost:4321`.
