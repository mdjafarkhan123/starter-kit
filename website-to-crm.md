# Connect a website to the Uplift CRM

The one guide for whoever builds a business's website (Astro or any other kind): everything a website does with
the business's CRM. Follow it and the website counts its visits and sends its leads into that business's CRM.

**Kept current:** whoever changes what a website sends to or gets from the CRM updates this file in the same
commit and copies it to the website starter kit (`CLAUDE.md` § Building). This file lives in the UCRM project;
the starter kit's copy is never edited by hand. **Ready** parts work today; **Not ready yet** parts are listed
so a site leaves room for them.

| Section                                          | What the website gets                                                       |
| ------------------------------------------------ | --------------------------------------------------------------------------- |
| [1. Connect the website](#1-connect-the-website) | Its key, and visits counted in the CRM's website report                     |
| [2. Forms](#2-forms)                             | Every form's sends become clients and Requests, with the customer's answers |

## 1. Connect the website

Do this once per website, before anything else.

1. **Get the website's key.** In the CRM's Control Room, open the business, then its **Website counter** card.
   The tracking code there reads `<script defer data-site="KEY" src="https://app.upliftcontractor.com/v.js">`.
2. **Add that tracking code to every page.** It counts visits and teaches the CRM the website's address, which
   the CRM uses to send visitors back to the right pages.

Done when the card shows **Counting**.

**Addresses:** `https://app.upliftcontractor.com` is the live CRM. Testing against the CRM's test database, use
`https://dev.upliftcontractor.com` instead; it works only while Jafar's computer is running the CRM.

## 2. Forms

Every form on the website sends its leads into the business's CRM: the visitor sees the website's own thank-you
page, and the business gets a client, a Request with the customer's answers, and an alert. CRM side: the
`website-forms` campaign (`docs/plans/website-forms/`).

### Steps

1. **Set the sending address once, in the site's settings** (the template site calls it `leadWebhookUrl`):

   ```text
   https://app.upliftcontractor.com/api/public/website-forms/KEY
   ```

   `KEY` is the website's key from section 1. Every form on the site posts to this one address.
   Done when no form's address is written anywhere but this setting.

2. **Build each form to the field rules below** (Reference). Done when every form has its `form` name, the
   standard names for the customer's details, and a `<label>` for every question.

3. **Add two pages:** `/thank-you/`, where visitors land after sending, and `/form-error/`, shown if the CRM
   could not save the send. `/form-error/` says sorry and shows the business's phone number as a call link.

4. **Test every form.** Send each one with a real phone number or email, then open the business in the CRM:
   **Requests** shows a new Request titled with the form's name, listing the answers, and the visitor landed on
   `/thank-you/`. Done when every form on the site has made one Request. Tell Jafar which test Requests to delete.

5. **Read the forms** in the CRM (Website › Forms › Read the forms; see Reference). Done when every form on the
   site shows as a card with its questions in the page's own words, none marked "Not read yet".

### Reference

#### Field rules

| Field `name`                                    | What it is                        | Notes                                                                                                                                           |
| ----------------------------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `form`                                          | The form's name, hidden           | Short and stable: `quote`, `contact`, `water-heater-checkup`. Each form on the site has its own. Changing it later makes a new form in the CRM. |
| `page`                                          | The page the form is on, hidden   | `/services/water-heaters/`. Optional: the CRM reads the browser's page when it is missing.                                                      |
| `thanks`                                        | Where to go after sending, hidden | Optional. A path such as `/thank-you-quote/` on the same website; anything else goes to `/thank-you/`.                                          |
| `name`, or `first_name` and `last_name`         | The customer's name               |                                                                                                                                                 |
| `phone`                                         | Phone number                      | A phone **or** an email is needed to make a lead; ask for at least one.                                                                         |
| `email`                                         | Email address                     |                                                                                                                                                 |
| `company`                                       | Company name                      | Optional.                                                                                                                                       |
| `address`, `city`, `state`, `zip` or `postcode` | Where the work is                 | Ask only what the business needs; a ZIP alone is fine.                                                                                          |
| `sms_consent`                                   | The texting permission box        | Optional, next to the phone. Sends `yes` when ticked; unticked sends nothing or `no`. Show the CRM's words beside it, never your own (below).   |
| any other name                                  | A question                        | Kept as the customer's answer, in the order the form sends them.                                                                                |

How answers read in the CRM:

- **Questions** read as the field name in words until the CRM reads the site's forms (`water_heater_age` reads
  "Water heater age"), then as the words in the field's `<label>`. Give every field a `<label for>` with the
  words a contractor would say. See "Reading the forms" below.
- **Choices** (radio buttons, dropdowns, tick boxes) arrive as their `value`. Make each `value` the words the
  customer sees: `value="Emergency"`, `value="This week"`. Tick boxes sharing one name arrive as one answer
  ("Kitchen, Bathroom").
- An answer longer than 5,000 characters is cut; a form sends at most 200 questions.

**The texting permission box.** A customer who ticks it can get the quick reply and work updates by text. The
website sends only yes or no; the CRM stores its own words as what the customer agreed to, so the box must show
exactly these, with the business's name filled in:

> **Text me about my request.** I agree to receive text messages from {business name} about my request, quotes and
> appointments. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help.
> Consent is not a condition of purchase.

Leave the box unticked by default, and make the tick required to send the form (`required`; Jafar, 2026-12-07).
Texting registration reviewers refuse a required box: for a business they turn down, make it optional. Put links to
the website's privacy policy and terms after the words. A tick with a number that cannot get texts still makes the lead,
with the note "This number can't get texts". Website › Forms › a form › Setup › **Copy words** copies them with
the business's name already in.

#### Sending

- **Plain form** (works with scripts off): `<form method="post" action="{sending address}">`. A form with no
  files uses the normal encoding; a form with files uses `enctype="multipart/form-data"`. The CRM answers with
  a redirect to the thank-you page.
- **Script** (fancy or multi-step forms): send the same fields with `fetch` as `FormData` and the header
  `Accept: application/json`, or as a JSON object. The CRM answers `{"ok": true}`, or `{"ok": false, "error":
"..."}` with an error status; on an error, show the `/form-error/` message on the page.
- **A multi-step form** is one `<form>` shown a step at a time, and it sends once, at the end.
- **Repeats:** the same form with the same answers within 10 minutes counts once, so a double click or a
  refresh makes one lead. Visitors still see the thank-you page.

#### Photos and files

- **What is kept:** photos (JPG, PNG, WebP, and iPhone HEIC), PDFs and short videos (MP4, and iPhone MOV), up to
  10 files and 25 MB in all for one send. The CRM checks what each file really is, not its name, and scans it for
  viruses before anyone can open it. The files show under "Photos and files" on the Request.
- **The field:** `<input type="file" name="photos" multiple accept="image/*,video/mp4,video/quicktime,application/pdf">`.
  Any field name works; the form must use `enctype="multipart/form-data"`. A script post sends the files in the
  same `FormData`. JSON sends cannot carry files.
- **Keep visitors under the limit** on the page (the template allows 5 files, 20 MB): a send over about 30 MB in
  all never reaches the CRM, and a visitor with scripts off sees an error page.
- **Another kind of file** (a `.zip`, a Word file) is left out; the lead still arrives, with the note "1 file
  could not be kept" on the Request.

#### Example

```html
<form method="post" action="https://app.upliftcontractor.com/api/public/website-forms/KEY">
	<input type="hidden" name="form" value="quote" />
	<input type="hidden" name="page" value="/" />

	<label for="service">What do you need?</label>
	<select id="service" name="service" required>
		<option value="Water heater">Water heater</option>
		<option value="Drain cleaning">Drain cleaning</option>
	</select>

	<fieldset>
		<legend>When do you need us?</legend>
		<label><input type="radio" name="when" value="Emergency" required /> Emergency</label>
		<label><input type="radio" name="when" value="This week" /> This week</label>
	</fieldset>

	<label for="name">Your name</label>
	<input id="name" name="name" autocomplete="name" required />
	<label for="phone">Phone</label>
	<input id="phone" name="phone" type="tel" autocomplete="tel" required />
	<label for="zip">ZIP code</label>
	<input id="zip" name="zip" autocomplete="postal-code" required />

	<button type="submit">Get my free quote</button>
</form>
```

In the CRM this becomes a client with the name and phone, a property with the ZIP, and a Request "Quote" with
"Service: Water heater" and "When: Emergency".

#### Spam protection

The CRM checks every send without the visitor noticing. A send that looks like spam is never thrown away: it is
kept in the business's Probably spam list for 90 days, and the visitor sees the same thank-you page.

- **The hidden box:** add to every form a field people never see, and leave it empty:

  ```html
  <div hidden aria-hidden="true">
  	<label for="_gotcha">Leave this empty</label>
  	<input id="_gotcha" name="_gotcha" tabindex="-1" autocomplete="off" />
  </div>
  ```

  A send with `_gotcha` filled in goes to Probably spam.
- **Other checks need nothing from the site:** a send from another website, more than 10 sends from one visitor
  in 15 minutes, or a send with neither phone nor email goes to Probably spam. A send whose browser names no
  website still makes the lead, marked "Sent without a website address". Over 100 sends a minute from one
  address are refused as an attack.

- **Cloudflare's robot check (Turnstile):** Uplift's widget "Uplift websites - forms" (Managed: most visitors
  see nothing or a box that ticks itself). Add it inside each form, before the button:

  ```html
  <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
  <div class="cf-turnstile" data-sitekey="0x4AAAAAAGdsHpl9gheUxrrV"></div>
  ```

  It sends its pass as `cf-turnstile-response` with the form. A pass only counts on an address the widget lists
  (up to 10; today `upliftcontractor.com`): ask Jafar to add the site's address in Cloudflare › Turnstile before
  it goes live. A script post must send the field too (it is in the form's `FormData`).
  Each form's check stays off until the CRM reads the forms and sees the widget on its page; then a send
  without a pass goes to Probably spam.

#### Reading the forms

**A site in the CRM's website editor needs no press:** every publish that goes live, a bring-back included, reads
the forms from the finished pages. A form's `action` names its website; a script-sent form with no `action` is
read this way only when the business has one website. The publish is refused when a form's texting box does not
sit in the form with the CRM's words, label and description both. Those words must not be editable boxes: put
`data-cms-auto` on their element, with the business name from Settings.

For any other site, after it goes live and after every change to a form, open the business in the CRM (Open as
Uplift) and press **Website › Forms › Read the forms**. The CRM reads the live site and shows each form as a card
with its pages and questions in the page's own words; leads that arrive afterwards use those words.

- **Which pages:** the home page, every page in `/sitemap-index.xml` (else `/sitemap.xml`), and pages leads were
  sent from; at most 50. Keep Astro's sitemap on, or a form on an unlisted page is only found once a lead used it.
- **Which forms:** every `<form>` with a hidden `form` field, or whose `action` is the sending address. Other forms
  (site search, newsletter) are left alone.
- **The form's heading:** the form's `aria-label`, else a heading inside it, else the nearest heading above it.
- **A question's words:** its `<label for>`, else the `<label>` around it; for radio buttons and tick-box groups,
  the `<fieldset>`'s `<legend>`; else `aria-label` or `placeholder`. A trailing `*` or `:` is dropped.
- **Kinds:** a dropdown, radio buttons or several tick boxes sharing a name are a choice (their `value`s are the
  choices); one tick box is yes or no; a file field is photos or files; anything else is a typed answer.
- **The robot check** turns on for a form whose page has the `cf-turnstile` box inside the form.
- The site's address is learned from its first visit (section 1), so read the forms after one visit.

#### Setting up a form

In Website › Forms, open a form. The owner, staff allowed to manage forms and Uplift (Open as Uplift) can change
these; each applies to leads that arrive afterwards.

- **Say what this is** (a question's ⋯ menu): when a field has an odd name, mark it Name, Phone, Email, Address
  or ZIP or postcode and it fills the client, as the standard names do. Mark one "Service" and its answer names
  the Request ("Water heater"); mark a choice "How did you hear about us?" and its answer is a new client's Lead
  source. Prefer the standard names in the site's code; marking is for sites already built.
- **Rename question** and **Hide from the Request**; the Setup tab renames the form and lists hidden questions.

#### Send a test lead

After the site goes live, press **Send a test lead** on a form (Website › Forms, Open as Uplift), then fill in
that form on the live website with the name `Uplift test` within 15 minutes. The CRM makes a Request titled
"Test lead · …" that alerts no one, starts no automation and is left out of the form's numbers; the form says
whether it arrived or landed in Probably spam and why. Press **Delete test lead** when done.
