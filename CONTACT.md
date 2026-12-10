# Contact us page and enquiry form

How the Contact us page (`/contact/`) works, what its form sends, and what to check before
changing the form or the hub that receives it. Correct as of 11-Dec-2026.

**The form is live.** Since 10-Dec-2026 it sends each enquiry to the CMCHS Hub, which runs
as a Google Apps Script web app. Staff read enquiries in the hub under Manage > Website
enquiries. Google's mail service also emails a copy to the team and sends the visitor an
automatic reply (as the privacy page says).

## Where it is made

| What | Where |
|---|---|
| Page layout, fields and wording | `tools/build.mjs`, the "Contact" section (`write('contact.html', …)`) |
| Pre-filling, checks, attachments, sending | `js/site.js`, the "Enquiry form" block |
| Styles | `css/styles.css`: `.contact-grid`, `.contact-list`, `.form-card`, `.hp` (hides the spam trap) |
| Where the form sends to | `FORM_ENDPOINT` in `tools/build.mjs`: the hub web app's address |
| Phone number | `PHONE` in `tools/build.mjs` |

As with every page, never edit `contact/index.html`: change the source, then run
`node tools/build.mjs` and `node tools/check.mjs`.

**`FORM_ENDPOINT` also carries the visitor statistics.** With `ANALYTICS` set to
`provider: 'hub'`, the tracker in `js/site.js` sends its counts to the same address. Emptying
`FORM_ENDPOINT` therefore turns off both: the form goes back to asking people to call, and
no statistics are sent.

**The address is public.** It is written into every page. Never put a key or token in it.
An Apps Script web app keeps its address when its existing deployment is edited to a new
version. Creating a *new* deployment gives a new address, and `FORM_ENDPOINT` would then
have to change too.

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
| `?product=<text>` | Fills the message with "I would like to know more about the <text>." and picks the enquiry type: text containing "education" gives Education booking, "demonstration" or "demo" gives Demonstration, anything else gives Product enquiry. Also sent to the hub as `product`. | `contact.html?product=Vocera%20demonstration` |
| `?topic=<type>` | Pre-selects the enquiry type. It must match one of the six options exactly; anything else is ignored. | `contact.html?topic=Service%20request` |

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
| What is your enquiry about? | `topic` | Yes: Sales enquiry, Product enquiry, Demonstration, Education booking, Service request, Something else |
| How can we help? | `message` | |
| Attachments | `files` | Up to 5 files, 5 MB each, 10 MB in total; PDF, Word, Excel, text, PNG or JPEG |
| Hidden spam trap | `website` | Must stay empty |

The browser checks these and shows a message beside each field. Those checks are only for
the visitor's convenience: the hub checks everything again.

**Patient information (QP33).** The page asks people not to send it in two places (the
attachments hint and the line above the Send button), and the FAQ repeats it for photos
and log files. The form cannot stop someone sending it, so the hub and the team mailbox
must be treated as holding business information that may include it.

**"We reply within one working day"** appears beside the email field, in the thank-you
message and in the FAQ. Now that the form is live, the team has to keep that promise.

## What it sends, and what the hub replies

Keep the website and the hub in step with this when either side changes.

**Request.** `POST` to `FORM_ENDPOINT`, with `Content-Type: text/plain;charset=utf-8`
(so the browser sends no pre-flight request), and a JSON body:

```json
{
  "name": "", "organisation": "", "email": "", "phone": "",
  "topic": "", "message": "", "product": "",
  "page": "/CHS-Website/contact/",
  "website": "",
  "took": 42,
  "journey": ["/CHS-Website/", "/CHS-Website/monitoring/", "/CHS-Website/contact/"],
  "files": [{ "name": "fault.jpg", "type": "image/jpeg", "data": "<base64, no data: prefix>" }]
}
```

- `website` is the spam trap. The browser sends nothing if it is filled, and the hub
  should also quietly drop any enquiry where it is not empty.
- `took` is how many seconds the page was open before Send. The hub treats a form sent
  in under 3 seconds as a program, and asks the visitor to check it and send it again.
- `journey` lists the last 15 pages viewed in this visit, so staff can see what the
  person looked at. It is there only when the tracker runs: on the site's own host names,
  and not for bots, visitors with Do Not Track on, or browsers opted out with `?chs_ignore=1`.
- `page` is always the Contact page's own path. Use `journey` and `product` to see where
  the visitor started.
- Base64 makes attachments about a third bigger, so 10 MB of files is a body of about
  14 MB. The hub must accept a body that size.

The tracker posts to the same address with `"t": "hit"` in the body, so the hub has to
tell statistics and enquiries apart by that field.

**Reply.** The form reads the reply as JSON:

| Reply | What the visitor sees |
|---|---|
| `{ "success": true }` | "Thank you. We will reply within one working day." The form clears. |
| `{ "success": false, "error": "…" }` | The `error` text exactly as written, so write it for the public in plain New Zealand English. The form keeps what they typed. |
| Anything else, or no reply | "Sorry, that did not send. Please call us on 0800 424 797." The form keeps what they typed. |

An Apps Script web app answers with HTTP 200 even when it refuses something, so the hub
has to report a refusal as `success: false` with an `error` message. Its replies can be read
cross-origin. If visitors are told an enquiry did not send but it arrives in the hub
anyway, check that first: they may send it again, and the hub would get duplicates.

**Changing a field or an enquiry type.** Make the hub accept the change before the website
sends it. For example, the Product enquiry type stayed off `main` until the hub accepted
it. The `took` field went the other way (15e3956): the website sent it first, which was
safe because the hub then ignored fields it did not know. Check that is still true
before relying on it.

## The old Worker (`worker/`)

`worker/` is the earlier route: a Cloudflare Worker that emails each enquiry to a
Microsoft 365 shared mailbox. It is not in use. It reads **multipart form data** and
replies `{ "ok": true }`, while the form sends JSON and expects `{ "success": true }`. To
use it again, it would have to change to match "What it sends" above.

## Privacy and terms

The privacy page (the `privacy.html` section of `tools/build.mjs`) describes the route the
form takes now:
- **Enquiries:** what the form collects, and that it goes to the internal staff system and
  by email to the team.
- **Who handles your information:** the hub runs on Google's cloud (Firebase and Apps
  Script), Google's mail service sends the copy and the automatic reply, and these may be
  outside New Zealand.
- **Website statistics:** that the list of pages viewed is kept with an enquiry.

Change that text whenever the form starts collecting something new or enquiries go
somewhere new. Privacy wording is public copy, so it needs author check and management
sign-off (QP33). The terms page only links to the form.

## Testing a change

Test on the live site, with made-up details and an email address you control. Every test
enquiry reaches the hub, emails the team and sends an automatic reply, so say "TEST" in
the message. Open the site once with `?chs_ignore=1` first if you don't want your visits
counted, but `journey` is then left out of your test enquiries. Try one with no files, one
with a small PDF, one with about 9 MB of files, and one the hub should refuse, to see its
message. Check each arrives once in Manage > Website enquiries.

## Known gaps (11-Dec-2026)

- `worker/` no longer matches the form, and is kept only as the earlier route.
- On the website, spam protection is only the hidden trap field and `took`. There is no
  bot check such as Turnstile, so any rate limit has to be in the hub.
