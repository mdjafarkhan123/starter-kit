# What the contractor site needs from the UCRM website CMS

For the agent on UCRM's `contractor-website-cms` campaign. Written 2026-12-01 from the contractor site design
(`design.pen`: home, services, town, about, reviews, our work, contact, blog list and post) compared with
`docs/plans/contractor-website-cms/plan.md` and the test site's `cms/sections.json` and `cms/pages.json`.
These are recommendations only: Jafar decides, and items marked **Decision** change the approved CMS plan.

The CMS plan already covers most of what the site needs: fixed and flexible pages, section library, lists,
business details read from Settings, versions, draft preview. The gaps below are what this site's design uses
and the test site's field types (`text`, `longtext`, `image`, `list`, YouTube id) cannot express.

## 1. Field types to add

| Field type | Where this site uses it | Why plain text is not enough |
| --- | --- | --- |
| **Rich text with blocks** | Blog posts, legal pages, About story, service page copy | Headings, bold, links, lists, tables and photos inside the text. Store as structured JSON, not HTML, so the site controls the look |
| **Heading with highlight** | Almost every H1 and H2 ("Tips & *guides.*") | One word or phrase shown in the italic accent font. The editor marks the word; a limit of one highlight |
| **Button or link** | "Read the blog", "Get directions", every call to action | Label plus target: a page picker, the phone, a text message, or a web address. Never a typed internal URL |
| **Image with alt text and focus point** | Every photo | Alt text required (SEO and accessibility); the focus point keeps faces in view when a hero photo is cropped at 390 and 1440 |
| **Before/after pair** | Our work sliders | Two images that belong together, one caption |
| **Uploaded video** | Our work (videos first), service pages | The site plays its own MP4 files with a poster image, not only YouTube |
| **Choice** (dropdown) | Post category, review source (Google, Facebook…), icon from the site's icon set | Limits input to what the design supports |
| **Yes/no switch** | "24/7 emergency" (shows or hides the bar, chip, card and form option) | The site already hides those parts when off |
| **Date** | Post date, "last updated", offer expiry | Expired offers must disappear by themselves |
| **Link to another item** | Review tagged with its town and service; job photo tagged with its service; post's author; related services | Service and town pages show only their own reviews, jobs and questions |
| **Map pin** | Each town on the service-areas map | A pin dropped on a map, stored as coordinates |

## 2. Blog posts need special handling

- **Post body blocks** the writer picks from a menu inside the rich text: short-answer box, tip box, photo pair
  with captions, two side-by-side checklists, comparison table. Each renders in the site's design.
- **Filled in automatically, not by the writer:** table of contents (from the H2s), read time, the call box partway
  through the text (shared copy, after the second H2), the author box (from an author profile), related guides
  (same category first).
- **Per post:** title, slug, summary, category, cover photo, author, date, last-updated date, SEO title and description.
- **Authors** as a small list (name, photo, role, licence, short bio), so the author box and "More guides from
  Mike" work.
- **Decision:** the CMS plan says only Uplift adds blog posts and service-area pages "for now". A blog the
  contractor cannot post to will stay empty. Recommendation: posts, services and towns are **items that use a
  fixed page template**: the contractor adds one through a form; the design cannot break, because they only fill
  in boxes. Custom one-off pages stay Uplift-only.

## 3. Shared sections and colour rules

- **Shared sections, edited once.** Final call to action, Why choose us and Reviews appear on many pages with the
  same words. The CMS needs "shared section: edit once, shows everywhere", with an optional "use different words
  on this page" override (like WordPress reusable blocks).
- **Neighbouring sections never share a background colour** (a core design rule). When a contractor reorders
  sections, the site should pick each section's colour variant itself (sections declare their allowed variants),
  or the CMS should warn before Publish. Recommendation: the site picks; the contractor never sees colours.
- **Menus and footer lists** come from services, towns and pages automatically; the CMS shows them read-only,
  with only the menu labels editable.

## 4. Business details: fields Settings may not have yet

This site shows these on many pages and in Google's structured data. Add them to Business profile (kept once, as the CMS plan says):
licence number, insured (yes/no and amount), year founded, service area name, emergency service (yes/no), and
the guarantees. Rating and review count should come from the reviews-next Google import, not be typed.

## 5. Per page: SEO and visibility

SEO title, meta description and share image for every page and item; a "hide from Google" switch (thank-you page);
the address (slug) editable for items only, with old addresses redirected. A "hide this section" switch that keeps
the content (seasonal offers) is cheaper than delete and re-add.

## 6. Forms

Contact form topics and the quote form's "When" options editable as lists; the quote form's service options come
from the services list automatically. Leads go to the CRM; the thank-you page shows after sending. The form
stays undeletable (already in the plan).

## 7. Preview

Draft preview with a phone/desktop switch: this site's phone layouts differ from desktop, so contractors must see both.

## 8. Changes on the website side (our part, not the CMS)

So the CMS can read and write the content, this site will move from `trades/<trade>/data/*.js` to JSON or YAML
files with a `pages.json`/`sections.json` schema like the test site's, and photos stay in
`trades/<trade>/images/<folder>/`. That is part 13b of the contractor-site campaign and needs an ADR here.

## Priority, if not everything fits

1. Rich text with blocks, heading with highlight, button/link, image alt text: needed by every page.
2. Item-template pages (posts, services, towns) and the link-to-item field: needed by the blog and the service
   and town pages.
3. Shared sections and automatic colour variants: needed once contractors reorder sections.
4. Dates with expiry, uploaded video, before/after pair, map pin, SEO fields, preview width switch.
