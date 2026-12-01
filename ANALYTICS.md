# Visitor statistics

GitHub Pages keeps no visitor logs, so statistics come from a small analytics script loaded by every page. Nothing is collected until you switch it on.

## Recommended: Umami Cloud

Umami is a privacy-focused service with a hosted dashboard. It covers what Wix shows:

| Wix report | Umami |
|---|---|
| Visitors, sessions, page views | Yes, with a date range and comparison |
| Top pages, entry and exit pages | Yes |
| Where visitors come from (country, region, city) | Yes |
| Traffic sources (search, social, direct, referrers) | Yes |
| Devices, browsers, operating systems, screen sizes | Yes |
| Time on site (visit duration) and bounce rate | Yes |
| Live visitors right now | Yes |

It does not use cookies to track people, so it needs no cookie banner. The free plan covers up to 100,000 events a month, which is plenty for this site.

### Set up (10 minutes)
1. Create a free account at umami.is and add a website named "Connected Healthcare Systems" with the site address.
2. Copy the **Website ID** (it is not a secret).
3. In `tools/build.mjs` set `const ANALYTICS = { provider: 'umami', id: '<website id>' };`
4. `node tools/build.mjs`, then commit and push.
5. Open the live site once, then check the Umami dashboard shows the visit.

You can share the dashboard with colleagues by inviting them to the Umami team, or with a public share link.

## Alternatives (already supported)

- `provider: 'cloudflare'` with a Cloudflare Web Analytics token. Free and cookie-free, but it does not report visit duration.
- `provider: 'ga4'` with a Google Analytics measurement ID (for example `G-XXXXXXXXXX`). Free and the most detailed, but it uses cookies and stores data with Google. If you choose it, the privacy page text changes automatically.

## Privacy
The privacy page (`/privacy/`) describes the statistics in plain words and changes with the provider you choose. Have the author and management check it before the site goes live (IT Policy QP33).
