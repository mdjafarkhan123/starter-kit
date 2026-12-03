# Contractor site — getting leads

Part of [the plan](plan.md); read its core first. Everything here is **Proposed** until Jafar approves it.

## What happens

Three ways to reach the business, always in this order of weight: **call**, **free quote form**, **text**.

- **Quote form (hero, contact page, service and town pages):** title "Book a plumber in 60 seconds" (trade word from
  data), a live line ("3 plumbers available today") and "Free estimate · Flat price before any work starts". Fields: what do you need (list of the trade's
  services plus "Something else"), when (Emergency · Today · This week), name, phone, ZIP code. No details box:
  the hero's "Text us a photo" button covers that. One step, so it works without JavaScript. Button: "Get my free estimate →". Under it: "Prefer
  to talk? Call (555) 010-0000 — we answer 24/7" and "We only use your number about this job."
- **Message form (contact page only, Jafar, 2026-12-01):** "Send us a message": what it is about (A new job · A
  past job · Billing · Other), name, phone, email (optional), message, photos or a video (optional, up to 5 files,
  20 MB, JPG/PNG/HEIC/PDF/MP4), how to reply (Call · Text · Email), "Send message". It sends without JavaScript as
  a multipart form; the client's lead endpoint must accept files, or a form service stores them.
- **After sending:** the thank-you page says what happens next ("We'll text you within 15 minutes, 7am–9pm") and
  shows the phone number for emergencies. Leads go to `leadWebhookUrl` once a client is connected; the demo shows the
  thank-you page only.
- **Calls and texts:** every phone number is a call link; text links appear beside call links. The header shows the
  number with its caption on desktop and a call icon on phones.
- **Phone sticky bar:** Call · Text · Free quote at the bottom of every page on phones; it hides while the hero form
  is on screen, so it never covers the form.
- **Emergency trades:** when the trade's data marks 24/7 service, the announcement bar, hero chip and "Emergency"
  service card show; otherwise they are absent.

## Checks

- Phone, JavaScript off → fill the hero form → the browser sends it and lands on the thank-you page.
- Tap the phone number anywhere → the phone dialer opens with the right number.
- A trade with no 24/7 service shows no emergency wording anywhere.

## Still open

- Form fields: is ZIP code needed, or is town enough? Proposed: ZIP (shorter on a phone, checks the service area).
- Response promise ("within 15 minutes") is a client fact: confirm per client before launch.

## Not doing

- Instant online prices — most trades need a diagnosis first.
- Live booking calendar and AI chat in the first version (Jafar's per-client add-ons).

## Sources

- [research.md](research.md) — short forms, call-first paths for emergencies (consensus).
