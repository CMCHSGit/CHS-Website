# About us page (the "About us" tab)

How the About us page (`/about/`) is put together, section by section, the company facts it
states (and where else on the site those facts appear), and what needs sign-off. Live at
https://cmchsgit.github.io/CHS-Website/about/. Correct as of 07-Dec-2026.

**This repository is public.** Put only facts that are already on the site or approved for
publication here. No internal figures, customer names, staff names, pricing or patient information.

## Where it is made

| What | Where |
|---|---|
| Sections, wording and images | `tools/build.mjs`, the "About" section (`write('about.html', …)`) |
| Page title and description | the same `write` call. The title shows as "About us \| Connected Healthcare Systems" |
| Header, nav and footer | `layout()` in `tools/build.mjs`. `current: 'about'` underlines "About us" (the `NAV` entry `['about.html', 'About us', 'about']`) |
| Phone in the closing band | `PHONE` in `tools/build.mjs`, plus a typed-out `tel:0800424797` link |
| Team photo | `assets/img/about-team.jpg` (with a 480 px copy, `about-team-w480.jpg`) |
| Styles | `css/styles.css`: `.split`, `.photo`, `.stat-card`, `.since`, `.pillars`, `.card` (`.green`, `.orange`), `.mini-grid`, `.mini`, `.cta-band` |
| Scripts | none. The page has no About-specific JavaScript |

As with every page, never edit `about/index.html`: change the source, then run
`node tools/build.mjs` and `node tools/check.mjs`. Search `tools/build.mjs` for the names here
rather than relying on line numbers, which move often.

**About-only details.**

- The meta description is longer than 155 characters, so `trimDesc()` cuts it at the first
  sentence. Search results show only "Connected Healthcare Systems NZ is a 100% New Zealand owned
  and operated medical technology company." The on-site search index keeps the full description.
- The page sets no sharing image of its own. `about-team.jpg` is `DEFAULT_SHARE_IMAGE`, so it is
  also the link-preview picture for every page that does not set one.
- The breadcrumb (Home / About us) becomes BreadcrumbList structured data for search engines.

## Sections, top to bottom

| # | Section | Source in `tools/build.mjs` | Notes |
|---|---|---|---|
| 1 | Page heading | inside `write` | Breadcrumb, "About us" overline, the page's only `<h1>` ("About Connected Healthcare Systems") and the lead: 100% New Zealand owned and operated; supply, install, commission, integrate, maintain and support. |
| 2 | "Based and decided in New Zealand" (Our people) | inside `write` | Two paragraphs: New Zealand is the only market, 36 staff, since 1994, the roles on the team, own staff do the work, every shareholder works in the business. Beside them, the team photo and a stat card (36 staff; Since 1994). |
| 3 | "What we build our work around" (Our pillars) | inside `write` | Three cards: Connecting Patients, Connecting Lives (green), Connected Health (orange). |
| 4 | "How we work" (Our values) | inside `write` | Five short values: Local and accountable, Clinical credibility, Keep it working, In for the long run, Do it properly. |
| 5 | Contact us band | inside `write` | Contact us button and a Call button with the phone number. |

**Shared wording.** Several of these facts are repeated, in slightly different words, on the Home,
Support, FAQ, Solutions, Education and product pages (see the register below). The About page has
no shared function like `alarmsSection()`, so each copy has to be changed by hand.

## Changing it

1. Pull first (`git pull --rebase`).
2. Edit the "About" section in `tools/build.mjs`. For looks, edit `css/styles.css`.
3. If you change a company fact, change every other place the register lists for it, and update
   its row here in the same commit.
4. Run `node tools/build.mjs`, then `node tools/check.mjs` (it must report "problems: 0").
5. Preview with `node tools/serve.mjs` at http://localhost:4173/about/. Check desktop width and
   below about 900 px, where the Our people section stacks the photo and stat card under the text.
6. Commit the regenerated `about/index.html` (and any other regenerated pages) with the source change.

Common changes:

- **Staff number:** change the paragraph and the stat card on About, and the FAQ answer "Where
  are you based?". Record the date of the count in the register.
- **Team photo:** replace `assets/img/about-team.jpg` and its `-w480` copy with the same names, or
  change the `src` on About and in the Home page's About band. Check `DEFAULT_SHARE_IMAGE` too,
  because it changes the link preview for most of the site.
- **A new value or pillar:** add a `.mini` or `.card` inside the existing grid; the layout adjusts.

## Company facts register

Every statement the site makes about the company itself (not about products), the wording used,
and where it appears. Use this wording when you write about the company anywhere on the site.

The About page text came from supplied copy, added on 03-Dec-2026 (commit `2f8d773`). The
repository records no sign-off for it, so every fact starts as "Not recorded". When management
signs a fact off, record who and when (dd-mmm-yyyy) in the Confirmed column.

### Who we are

| Fact | Wording on the site | Where it appears | Confirmed |
|---|---|---|---|
| Name | "Connected Healthcare Systems" | `SITE`: page titles, footer, organisation data | Not recorded |
| | "Connected Healthcare Systems NZ (CHSNZ)" | About: lead and meta description | Not recorded |
| | "CHS" | Defibrillators: AED range summary (`tools/catalog.mjs`) | Not recorded |
| Ownership | "100% New Zealand owned and operated" | About: lead and meta description. Home: About band | Not recorded |
| | "New Zealand owned and operated" | Footer, every page | Not recorded |
| What we do | "We supply, install, commission, integrate, maintain and support clinical technology for hospitals throughout the country." | About: lead. FAQ: "Do you only sell equipment?" | Not recorded |
| Who we serve | "hospitals throughout the country" | About: lead | Not recorded |
| | "hospitals and aged-care providers across New Zealand" | Home: Products and solutions | Not recorded |
| | "hospitals and residential aged care" | Solutions: Vocera tile | Not recorded |
| Market | "New Zealand is our only market." | About: Our people | Not recorded |
| Address | 6C Jack Conway Avenue, Manukau, Auckland 2104 | Footer, Contact, Privacy, Terms, FAQ, organisation data | Not recorded |
| | "stock held in our Auckland warehouse" | Defibrillators: AED range summary (`tools/catalog.mjs`) | Not recorded |
| Phone | 0800 424 797 | `PHONE` and typed-out `tel:` links (see `CONTACT.md`) | Not recorded |

### People and history

| Fact | Wording on the site | Where it appears | Confirmed |
|---|---|---|---|
| Staff numbers | "All 36 of our people live and work here"; stat card "36 staff, all based in New Zealand" | About: Our people. FAQ: "Where are you based?" | Not recorded |
| History | "Our team has been supplying and supporting medical technology in New Zealand hospitals since 1994"; stat card "Since 1994, supplying New Zealand hospitals" | About: Our people | Not recorded |
| Roles | "registered nurses, anaesthetic technicians, biomedical and IT engineers, clinical educators and project managers" | About: Our people | Not recorded |
| Own staff | "Service, training, integration and project delivery are all carried out by our own staff" | About: Our people. Support: page lead. FAQ: "Do you only sell equipment?" | Not recorded |
| Shareholders | "every shareholder works in the business, so a question that needs a decision gets one the same day" | About: Our people | Not recorded |
| Escalation | "Escalation runs from the engineer on site to the Managing Director in one step." | About: Local and accountable. Support: One step to the top | Not recorded |
| Clinical background | "We employ clinicians, and our training is delivered by people who have used this technology on a live shift." | About: Clinical credibility. Similar wording on Education | Not recorded |
| | "Our specialists have worked in the clinical environments they support" | About: Connecting Lives | Not recorded |

### Partners

| Fact | Wording on the site | Where it appears | Confirmed |
|---|---|---|---|
| Mindray | "the New Zealand distributor for Mindray Medical" | Solutions: page lead. FAQ: "Which brands do you supply?" | Not recorded |
| | "the New Zealand distributor of Mindray patient monitoring, anaesthesia, ventilation and resuscitation equipment" | Home: meta description | Not recorded |
| | "the exclusive distributor of Mindray AEDs in New Zealand" | Defibrillators: AED range summary (`tools/catalog.mjs`) | Not recorded |
| Vocera | "the representative for Vocera, now part of Stryker" | Solutions: page lead. FAQ: "Which brands do you supply?" | Not recorded |

### Service, support and education

`SUPPORT.md` covers the same service facts from the Support page's side, with a `git grep` that
finds every copy.

| Fact | Wording on the site | Where it appears | Confirmed |
|---|---|---|---|
| 24/7 line | "a 24/7 line to New Zealand-based biomedical engineers" | Home: Technical support card. Support: Urgent fault. Every product page: Supported in New Zealand (`moreDetail`). Monitoring: Supported locally | Not recorded. See question 1 |
| Engineers | "Engineers across both islands" | About: Keep it working. Support: description and Local engineers. Every product page | Not recorded |
| Parts and loans | "New Zealand parts stock, with remote diagnostics and loan equipment while yours is being repaired" | About: Keep it working. Home: Technical support card. Support. Every product page | Not recorded |
| Service agreements | "agreements of up to ten years" | About: Keep it working. Support. FAQ. Every product page | Not recorded |
| Reply time | "We reply within one working day." | Contact. Support. FAQ: "How quickly will you reply?" | Not recorded |
| Warranty | Five years on the BeneHeart R700, D1 Pro, D30, D60 and C Series; two years on other Mindray hardware; software, apps and Vocera covered separately | `FIVE_YEAR` at the top of `tools/build.mjs`. Support: Warranty. FAQ. Every product page | Set by CHS (code comment); sign-off not recorded |
| Education | "on-ward sessions, super-user programmes and on-demand modules" from "our New Zealand clinical educators"; eight programmes | Education. About. FAQ. Home | Not recorded |

### Quality, pillars and values

| Fact | Wording on the site | Where it appears | Confirmed |
|---|---|---|---|
| ISO 9001 | Quality management, with the Telarc registered mark | `ISO_STANDARDS`: Home (Certifications), footer, Support, About (Do it properly), every product page | Not recorded |
| ISO 27001 | Information security, shown with a drawn ISO badge (no certifier's mark) | Same places as ISO 9001 | Not recorded. See question 6 |
| Integration | "HL7 and ADT integration, enterprise imaging and clinical communication, built and maintained here in New Zealand" | About: Connected Health | Not recorded |
| Ethics and sustainability | "with ethical procurement and sustainability built into how we work" | About: Do it properly | Not recorded. See question 8 |
| Team photo | "The Connected Healthcare Systems team" (alt text) | About: Our people. Home uses the same photo as "Support specialists working with a hospital team" | Not recorded. See question 9 |

### Held back from the live site

Do not switch these on until each figure is confirmed and signed off.

| Draft | Content | Switch |
|---|---|---|
| Key figures strip (Home) | "25+ years serving New Zealand hospitals", "4,000+ devices supported nationwide", "24/7 technical support line", "100% NZ-based clinical educators" | `SHOW_STATS` |
| News and events (Home) | 14-Jul-2026 SV-Series ventilator distributor appointment; 02-Jul-2026 A9 education roadshow; 19-Jun-2026 Vocera rollout story; 28-May-2026 new Manukau workshop and parts hub | `SHOW_NEWS` |

## Before it goes live

The About page states facts about the company, and customers rely on them. New or changed copy,
claims and figures must be checked by the author and signed off by management before they are
pushed (IT Policy QP33). A push to `main` is live within minutes.

## Questions for sign-off (as of 07-Dec-2026)

1. **24/7 line.** It is live on the Home, Support and every product page, but the same figure is
   held back as unconfirmed in the `SHOW_STATS` strip. Confirm it, or take it off the live pages.
2. **1994.** The About text says the *team* has supplied New Zealand hospitals since 1994. The
   stat card reads as if the *company* started then. Which is right? The hidden "25+ years" fits either.
3. **Who we serve.** About says hospitals only. Home and the Vocera tile also say aged care.
   Should the About lead include aged care?
4. **Staff numbers.** Record the date of the 36 count.
5. **Mindray scope.** "Exclusive" is claimed for AEDs only. Is the distributorship exclusive for
   the rest of the range? Agree one wording for Home, Solutions and FAQ.
6. **ISO certificates.** Confirm both are current and that their scope covers what the site says
   ("the way we supply, install and support equipment"). For ISO 27001, which body certified it,
   and may its mark be shown as Telarc's is for ISO 9001?
7. **Shareholders and escalation.** Confirm every shareholder still works in the business, and
   that escalation still reaches the Managing Director in one step.
8. **Ethical procurement and sustainability.** Is there a policy or statement the site can link
   to? If not, consider softer wording until there is.
9. **Team photo.** Does `about-team.jpg` show Connected Healthcare Systems staff? If it is a stock
   or supplier photo, the About alt text should not call it "the Connected Healthcare Systems team".
10. **Company name.** Agree the first-mention form ("Connected Healthcare Systems" or "Connected
    Healthcare Systems NZ (CHSNZ)") and the short form ("CHS" or "CHSNZ"), and whether the Privacy
    and Terms pages should name the legal entity.
11. **Search description.** Search results show only the first sentence of the meta description.
    Should it be rewritten to fit 155 characters and say what the company does?
