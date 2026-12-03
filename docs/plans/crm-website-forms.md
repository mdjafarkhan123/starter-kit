# Website forms into the CRM — brief for the UCRM agent

Written 2026-12-02 by the website project's agent (`Client(Design1)`), for Jafar to hand to the UCRM project's
agent. Everything below is **Proposed** until Jafar approves it in UCRM's own planning (its campaign-memory
`planning.md`: kickoff, homework, meeting, plan). Facts about other products are **Unverified**: check them in
homework before relying on them.

## What Jafar wants

In his words (2026-12-02): "we can build any type of form on our end, on our Astro website, any type of form,
whether it's questionnaire, multi-step or whatever, with how many fields … the CRM should have such ability so
it reaches, it can accept any types of form."

And: "the CRM we are building for contractor that should have ultra flexibility, features regarding this web
form. We are following top industry but where clear improvements possible that really make us stand out we will
do by thinking deep. Most contractors are non technical so they should have tooling flexibility the way they
understand; again our support team will always be there."

**Who it is for:** Uplift's team builds every form on the website, in code. Contractors never build or edit
the form's code. They use the CRM to see, sort and act on what comes in, and to set simple rules in words they
understand. Uplift's support team helps when needed.

## The short answer: this is the normal, professional way

It is called a **form backend**, or "collect any form": the website owns the form, the CRM owns the lead.
Unverified examples to check: HubSpot collects forms from sites not built with HubSpot; GoHighLevel captures outside
forms through its tracking script; Formspree and Basin exist only to receive any website's form. Jobber, which
UCRM follows, seems to offer only its own request form, embedded or linked. Accepting any form would be one way
UCRM goes past Jobber.

## What UCRM has today (checked 2026-12-02)

- **Its own form builder.** Public forms at `/forms/[orgSlug]/[formSlug]` submit to
  `src/routes/api/public/forms/[orgSlug]/[formSlug]/submit/+server.ts`. Submissions become Requests through
  `submit_form_response` and `src/lib/server/forms/submission-worker.ts`. Question types are in
  `src/lib/forms/types.ts`.
- **That endpoint only takes its own forms.** It needs JSON, a Cloudflare Turnstile token, an idempotency key
  and answers keyed to the builder's own questions. Photos go up one at a time, as base64, to `.../photos`. It
  answers with JSON, not a redirect. A plain HTML form post from our website is refused.
- **Text and email consent are already recorded** with the exact wording shown (`src/lib/forms/sms-consent.ts`,
  `marketing-consent.ts`, `marketing-text-consent.ts`).
- **Website leads are counted** (`recordWebsiteLead`, `src/lib/server/website-counter/`). Lead sources report.
- **Deferred bug P1:** production refused every cross-site form post
  (`Memory/deferred/production-refused-outside-form-posts.md`, `refuseCrossSiteForm` in `src/hooks.server.ts`).
  The new website intake is exactly such a post, so it must be allowed through on purpose.
- **Related campaign:** `contractor-website-cms` (website editor, Astro sites) says "Leads go to the CRM".
  This work belongs beside it.

## Proposed: the first version

1. **One intake address per business website**, such as `https://<crm>/in/<site key>`. The key is public:
   anyone can read it in the page source. Protection comes from item 7.
2. **Any fields, no setup first.** A few standard field names fill the client and the Request properly (see
   "Website side" below). Every other field is kept on the Request as a question and answer, in the order sent.
   Example: `water_heater_age=10+ years` shows as "Water heater age: 10+ years".
3. **Forms set themselves up.** The first time a new form name arrives (the hidden `form` field, such as
   `quote`, `contact` or `water-heater-checkup`), UCRM adds it to the business's list of website forms, with the
   fields it saw. Staff can rename a label, hide a field, or mark "this is the phone number" when the website
   used an odd name. A new field appearing later is flagged ("New question: Is the tank leaking?").
4. **Two ways in.** Plain browser posts (`application/x-www-form-urlencoded` and `multipart/form-data` with
   photos), which work with JavaScript off, and JSON from a script for fancy multi-step forms.
5. **After saving:** a plain post redirects (303) to the website's thank-you page; a script post gets JSON. If
   saving fails, a plain post goes to the website's error page and the lead is not lost (item 8).
6. **Each lead keeps where it came from:** the form, the page, the referrer, the ad tags (`utm_*`, `gclid`,
   `fbclid`) and any offer claimed. These feed the existing Lead sources report.
7. **Spam protection the visitor never sees:** a hidden trap field only robots fill in; a check that the post
   comes from the business's own domain; a minimum fill time; rate limits per form and address; Turnstile when
   the page has scripts. Doubtful leads go to a "Probably spam" folder, not the bin, so a real customer is never
   silently lost.
8. **Never lose a lead.** Proposed: the intake address is a small Cloudflare Worker (UCRM already has
   `workers/`) that stores each submission first, then hands it to UCRM, retrying if UCRM is down or being
   updated. A contractor's website keeps taking leads during a CRM release.
9. **No double leads.** A double click is caught by the idempotency key. The same phone number again within a
   short time joins the open Request instead of making a second one.
10. **Consent.** A form with a phone field sends the consent line the visitor saw. UCRM stores it the way it
    already does, and sends no automatic text without it.

## Ideas that could make UCRM stand out (to test in homework, then with Jafar)

Each idea is written for a contractor who is not technical.

- **Rules in plain words.** "When **When** is **Emergency**, text the on-call plumber and mark it urgent." "When
  the ZIP is outside my area, send a polite reply and tag it Out of area." "When the service is Water heaters,
  give it to Mike." Built by picking from the form's own questions and answers, never field names. An AI helper
  can suggest rules from past leads.
- **A reply in seconds.** An automatic text that uses the customer's own answers ("Hi Sarah, got your water
  heater request for today, we'll call in 10 minutes"), with consent. Plus a **no-reply alarm**: when nobody has
  answered a new lead in 10 minutes, the owner's phone rings or buzzes.
- **A lead summary on top.** AI turns the answers and photos into one line: "50-gallon tank, 10+ years, leaking
  at the base, wants today, ZIP 07928." It suggests the job type and, later, a price range from past quotes.
- **Half-finished forms.** On a multi-step form, the phone from step 1 is kept when the visitor leaves at
  step 3, and staff see "Started but did not finish". Only with consent and clear wording; check the law first.
- **Which form brings money.** Joined to quotes and invoices: "The offers page form brought 12 leads, 7 jobs,
  $9,400 this month." Most tools stop at counting leads.
- **A form health check for Uplift's team.** A website form that has sent nothing for an unusual time, or is
  failing, raises an alert in the Control Room before the contractor notices. A **"Send a test lead"** button
  checks a new site end to end.
- **Forms listed the way contractors think:** each one as a card showing its name, the page it is on, leads this
  week, the last lead, and its rules, with no technical settings on show.

## Website side (this project's part)

Small, and can start now; nothing here waits for UCRM:

- Every form posts to `leadWebhookUrl` in `trades/<trade>/data/client.js` once a client is connected. Until
  then, forms open `/thank-you/` as today.
- Standard field names: `name` (or `first_name`, `last_name`), `phone`, `email`, `address`, `city`, `zip`,
  `service`, `when`, `message`, `photos`. Any other name is a custom question.
- Hidden fields on every form: `form` (which form), `page` (which page), the spam trap, and a one-time key
  (filled by script). The current forms already send `page`; the contact form already sends `form`.
- A multi-step form is one HTML form shown a step at a time, so it still sends once, and works without scripts.
- Forms with a phone field show a short consent line when the business texts leads.
- The thank-you page reads the visitor's details from the browser's storage for that visit, not from the page
  address, so phone numbers never land in web addresses or analytics.

## Still open for Jafar

- Which of the stand-out ideas go in the first version, and which come later?
- Should contractors see and edit a website form's rules themselves, or only ask Uplift's support team?
- Half-finished forms: wanted at all, given the consent rules?
- Do contractors get an email copy of each lead as well as the CRM alert, as a safety net?

## Not doing (proposed)

- Contractors building or changing website forms themselves. Uplift builds them in code; the website editor
  (`contractor-website-cms`) may later let them change labels and choices.
- Replacing UCRM's own form builder. It stays for businesses without an Uplift website.
