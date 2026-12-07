# Contact us page and enquiry form

How the Contact us page (`/contact/`) works, what its form sends, and what has to happen
before the form can go live. Correct as of 07-Dec-2026: the form is **not connected**.
Visitors can fill it in, but pressing Send tells them to call 0800 424 797.

## Where it is made

| What | Where |
|---|---|
| Page layout, fields and wording | `tools/build.mjs`, the "Contact" section (`write('contact.html', …)`) |
| Pre-filling, checks, attachments, sending | `js/site.js`, the "Enquiry form" block |
| Styles | `css/styles.css`: `.contact-grid`, `.contact-list`, `.form-card`, `.hp` (hides the spam trap) |
| Where the form sends to | `FORM_ENDPOINT` in `tools/build.mjs` (empty) |
| Phone number | `PHONE` in `tools/build.mjs` |

As with every page, never edit `contact/index.html`: change the source, then run
`node tools/build.mjs` and `node tools/check.mjs`.

**Phone and address are not all in one place.** `PHONE` covers the visible number, but
`tel:0800424797` links, the structured data (`+64 800 424 797`) and the messages in
`js/site.js` have it typed out. The address is typed out in the home page's structured
data, footer, Contact page (and its map link), privacy page, terms page and FAQ. If either
changes, search the source for every form of it.

## How visitors arrive

Links in the source are written `{{r}}contact.html`; the build turns them into `contact/`.
Two optional parameters give the form context about where the visitor came from:

| Parameter | What it does | Example |
|---|---|---|
| `?product=<text>` | Fills the message with "I would like to know more about the <text>." and picks the enquiry type: text containing "education" gives Education booking, "demonstration" or "demo" gives Demonstration, anything else gives Sales enquiry. Also sent to the hub as `product`. | `contact.html?product=Vocera%20demonstration` |
| `?topic=<type>` | Pre-selects the enquiry type. It must match one of the five options exactly; anything else is ignored. | `contact.html?topic=Service%20request` |

If both are given, the type chosen from `product` wins. The visitor can change either.

Used today:

- Product pages: "Ask about the …", "Request the brochure", "Send an enquiry" and the
  sticky button pass `product` (the product name, or "brochure for the …").
- Education: `?product=education for the …` and `?topic=Education booking`.
- Support page and FAQ: `?topic=Service request`, `?topic=Demonstration`, `?topic=Education booking`.
- Search with no results: "ask us" passes the search text as `product`.
- The header, footer, mobile header button and general "Contact us" buttons pass nothing.

For a new link, pass `product` when the visitor is asking about something specific, and
`topic` when only the kind of enquiry is known.

## The form

| Field | Name sent | Required |
|---|---|---|
| Name | `name` | Yes |
| Organisation | `organisation` | |
| Email | `email` | Yes, checked for a valid address |
| Phone | `phone` | |
| What is your enquiry about? | `topic` | Yes: Sales enquiry, Demonstration, Education booking, Service request, Something else |
| How can we help? | `message` | |
| Attachments | `files` | Up to 5 files, 5 MB each, 10 MB in total; PDF, Word, Excel, text, PNG or JPEG |
| Hidden spam trap | `website` | Must stay empty |

The browser checks these and shows a message beside each field. Those checks are only for
the visitor's convenience: whatever receives the form must check everything again.

**Patient information (QP33).** The page asks people not to send it in two places (the
attachments hint and the line above the Send button), and the FAQ repeats it for photos
and log files. The form cannot stop someone sending it, so whatever stores enquiries must
be treated as holding business information that may include it.

**"We reply within one working day"** appears beside the email field, in the thank-you
message and in the FAQ. Once the form is live that is a promise the team has to keep.

## What it sends, and what the receiver must do

Since 05-Dec-2026 the form posts to the CMCHS Hub. As of 07-Dec-2026, hub `main` has no
endpoint to receive it. This is what that endpoint has to accept.

**Request.** `POST` to `FORM_ENDPOINT`, with `Content-Type: text/plain;charset=utf-8`
(so the browser sends no pre-flight request), and a JSON body:

```json
{
  "name": "", "organisation": "", "email": "", "phone": "",
  "topic": "", "message": "", "product": "",
  "page": "/CHS-Website/contact/",
  "website": "",
  "files": [{ "name": "fault.jpg", "type": "image/jpeg", "data": "<base64, no data: prefix>" }]
}
```

- `website` is the spam trap. The browser sends nothing if it is filled, but the receiver
  should also quietly drop any enquiry where it is not empty.
- `page` is the Contact page's own path, not the page the visitor came from. Only
  `product` (and the enquiry type) say where they started.
- Base64 makes attachments about a third bigger, so 10 MB of files is a body of about
  14 MB. The receiver must accept a body that size.

**Reply.** The form reads the reply as JSON:

| Reply | What the visitor sees |
|---|---|
| Success status with `{ "success": true }` | "Thank you. We will reply within one working day." The form clears. |
| Success status with `{ "success": false, "error": "…" }` | The `error` text exactly as written, so write it for the public in plain New Zealand English. The form keeps what they typed. |
| Any other status, a reply that is not JSON, or no reply | "Sorry, that did not send. Please call us on 0800 424 797." The form keeps what they typed. |

**Cross-origin reply.** A `text/plain` post needs no pre-flight, but the browser still hides
the reply unless it carries `Access-Control-Allow-Origin` for the site's address. Without
it the hub stores the enquiry while the visitor is told it failed, so they may send it
again. The addresses to allow are `https://cmchsgit.github.io` now, and
`https://chsnz.co.nz` and `https://www.chsnz.co.nz` once the domain moves.

**Also needed on the receiving side:** the same field and attachment checks as above, a
rate limit or other spam protection (the trap field is the only one on the site), and a
way for sales and management to see new enquiries promptly.

## The old Worker (`worker/`)

`worker/` is the earlier route: a Cloudflare Worker that emails each enquiry to a
Microsoft 365 shared mailbox. It reads **multipart form data** and replies
`{ "ok": true }`. Since commit `02dbe61` (05-Dec-2026) the site sends JSON and expects
`{ "success": true }`, so pointing `FORM_ENDPOINT` at the Worker as it stands would make
every enquiry fail. Step 5 of `worker/README.md` predates that change. To use the Worker
again, either change it to read the JSON body and reply as above, or change `js/site.js` back.

## Privacy and terms

The privacy page (the `privacy.html` section of `tools/build.mjs`) has an Enquiries
section that says the form "sends them straight to our internal staff system", which
matches the hub route. A later paragraph still says the form "passes through Cloudflare,
which delivers it to our Microsoft 365 email", which describes the old Worker route. The
two disagree on the live page. Before the form is switched on, that text needs to say
where the hub actually stores enquiries (including whether it is outside New Zealand),
and the change needs author check and management sign-off (QP33). The terms page only
links to the form.

## Switching the form on

Ask before doing this: it is one of the changes people would notice (see `CLAUDE.md`).

1. The hub endpoint is deployed, meets everything in "What it sends" above, and allows
   the site's address.
2. The privacy text is updated and signed off.
3. Set `FORM_ENDPOINT` in `tools/build.mjs` to the endpoint address. It is public: it is
   written into the page. Never put a key or token in it.
4. `git pull --rebase`, `node tools/build.mjs`, `node tools/check.mjs` ("problems: 0"),
   commit the source with the regenerated pages, push, then pull again (GitHub may add
   a rebuild commit).
5. On the live site, send test enquiries with made-up details only: one with no files,
   one with a small PDF, one with about 9 MB of files, and one the hub should refuse, to
   see its message. Confirm each one arrives in the hub, and nothing arrives twice.

## Known gaps (07-Dec-2026)

- The hub has no endpoint yet, so the form only ever tells people to call.
- Visitors only find that out after filling in the whole form.
- `worker/` no longer matches what the form sends.
- The privacy page describes both routes.
- The receiver is not told which page the visitor came from (`page` is always the
  Contact page). If staff want it, the site would have to pass it, for example from
  `document.referrer` or a new parameter on the links.
- No bot check beyond the hidden trap field.
