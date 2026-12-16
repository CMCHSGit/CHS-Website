# Home page (the "Home" tab)

How the Home page (the site root, the first item in the main navigation) is put together, section
by section, and what to watch when changing it. Live at https://cmchsgit.github.io/CHS-Website/.
Correct as of 17-Dec-2026.

## Where it is made

| What | Where |
|---|---|
| Sections, wording and images | `tools/build.mjs`, the "Home" section (`write('index.html', …)`), plus `SLIDES`, `REEL`, `ISO_STANDARDS` and `alarmsSection()` above it |
| Page title and description | the same `write` call: the title is the site name (`SITE`) |
| Header, nav and footer | `layout()` in `tools/build.mjs`. `current: 'home'` underlines "Home" (the `NAV` entry `['index.html', 'Home', 'home']`) |
| Carousel and video reel behaviour | `js/site.js`, the "Home hero carousel" and "Home reel" blocks |
| Styles | `css/styles.css`: `.hero-car`, `.reel`, `.tile-grid`, `.iso-grid`, `.photo-trio`, `.stats`, `.news-list`, `.hdr-phone` |
| Hidden drafts | `SHOW_STATS` and `SHOW_NEWS` in `tools/build.mjs` (both `false`) |

As with every page, never edit `index.html`: change the source, then run `node tools/build.mjs`
and `node tools/check.mjs`. Search `tools/build.mjs` for the names here rather than relying on line
numbers, which move often.

**Home-only extras.** Only the Home page carries the Organisation structured data for search engines
(`orgData` in `layout()`: name, phone, Manukau address, social links). It is left out of the on-site
search index (see `write()`), but it is in `sitemap.xml`.

## Sections, top to bottom

| # | Section | Source in `tools/build.mjs` | Notes |
|---|---|---|---|
| 1 | Hero carousel | `SLIDES`, `carousel` | Three slides: patient monitoring (BeneVision V Series and N1), the Mindray A9, and Vocera. The first slide's title is the page's only `<h1>`. The visitor moves the slides with the dots and the previous and next buttons. The slides do not advance on a timer. |
| 2 | "Certified to ISO 9001 and ISO 27001" | `ISO_STANDARDS`, `isoMark()` | ISO 9001 shows the Telarc mark image. ISO 27001 shows the Telarc mark as a vector SVG (from the Telarc EPS). The footer marks link to `#certifications`. |
| 3 | "Support after installation" | inside `write`, `#nz-support` | Three cards: clinical education, technical support (24/7 line on 0800 424 797, remote diagnostics, loan equipment), lifecycle and warranty. The same number is in the header strip. |
| 4 | Key figures strip | inside `write`, behind `SHOW_STATS` | **Hidden** (`SHOW_STATS = false`): 25+ years, 4,000+ devices, 24/7, 100% NZ-based educators. Not confirmed. Do not turn on without management sign-off. |
| 5 | "Equipment we supply and support" | `tile()` calls inside `write` | Ten tiles, one per category page, plus "View all solutions". This is the only product grid. Add a tile here when a new category page is added. |
| 6 | Video reel, "Scroll to see the range" | `REEL`, `reelSection()`, videos from `VID` | Six product areas, one sticky player that changes video as the visitor scrolls. Loads from youtube-nocookie.com only when it nears the screen, and plays muted. Pause and Turn sound on belong to this player. Hidden at 900 px wide or less, without JavaScript, or with reduced motion. There is no second card grid. |
| 7 | "Alarm notifications on the nurse's badge" | `alarmsSection({ band: true })` | **Shared**: the same section is on the Patient monitoring page, and on the Vocera page with `engage: true`. An edit changes all three pages. The wording is deliberate: these are *secondary* notifications, and bedside and central-station alarms stay primary. |
| 8 | Patient journey teaser | inside `write` | Links to `patient-journey.html`. |
| 9 | News and events | inside `write`, behind `SHOW_NEWS` | **Hidden** (`SHOW_NEWS = false`): four dated draft items. Do not turn on without sign-off. |
| 10 | "Looking for something else?" | `cassSection()` | Cass Medical, the sister company. Shared with the Solutions and About pages. |
| 11 | About us | inside `write` | "100% New Zealand owned and operated", three photos, About and Contact buttons. |

## Changing it

1. Pull first (`git pull --rebase`).
2. Edit `tools/build.mjs`. For behaviour or looks, edit `js/site.js` or `css/styles.css`.
3. Run `node tools/build.mjs`, then `node tools/check.mjs` (it must report "problems: 0").
4. Preview with `node tools/serve.mjs` at http://localhost:4173/. Check desktop width and 900 px or
   less. The reel is hidden at that width. The equipment tiles stay.
5. Commit the regenerated `index.html` with the source change.

Common changes:

- **Carousel slide:** add an entry to `SLIDES`; the dots and labels follow. `kind: 'cut'` is for
  cut-out product shots on white, and `pos` sets the image crop (CSS `object-position`).
- **Reel item:** add the video to `VID` first (check that YouTube allows embedding), then add it to
  `REEL`. The reel's scroll length grows with the number of items (`--n`).
- **Headline:** the first slide's title is the page `<h1>`, so changing it changes what search
  engines see as the page heading.

## Before it goes live

The Home page is the first thing customers see. New or changed copy, product claims and figures must
be checked by the author and signed off by management before they are pushed (IT Policy QP33). A push
to `main` is live within minutes.

## Loose ends (as of 17-Dec-2026)

- `SITE_URL` is still the GitHub Pages staging address. chsnz.co.nz points to the old Wix site.
- The key figures strip and news items are hidden until they are confirmed and signed off.
- The ISO 27001 mark is a generic placeholder.
- "24/7" appears in the hidden figures strip and also in the visible technical support card (and on
  the Support and monitoring pages). If that claim ever changes, change it everywhere.
