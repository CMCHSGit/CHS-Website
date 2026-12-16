# Going live on chsnz.co.nz: search engine checklist

Prepared 11-Dec-2026. The site currently builds for the GitHub Pages staging address. Nothing here changes until `SITE_URL` is switched, so it is safe to leave as is until DNS is ready.

## 1. The switch (one line, then rebuild)

In `tools/build.mjs` change

```js
const SITE_URL = 'https://cmchsgit.github.io/CHS-Website';
```

to

```js
const SITE_URL = 'https://www.chsnz.co.nz';
```

Then run `node tools/build.mjs` and `node tools/check.mjs`, commit and push (or push the source change and let the Rebuild site workflow regenerate the pages). With a non-github.io address the build also:

- writes `CNAME` (`www.chsnz.co.nz`), which GitHub Pages needs for a custom domain;
- writes a small redirect page at each old Wix address in `tools/redirects.mjs` (62 of them), each pointing at the new page and naming it as canonical;
- points every canonical link, og:url, og:image, the sitemap and `robots.txt` at the new address.

Switching back to the github.io address removes `CNAME` and the redirect pages again. Only pages carrying the `chs-redirect` marker are removed.

## 2. DNS and GitHub (IT, on the day)

The domain is registered with Crazy Domains and its DNS is hosted there too (nameservers `ns1.crazydomains.com` and `ns2.crazydomains.com`, checked 11-Dec-2026). Wix is only the web host, so the Wix plan can be cancelled later without affecting the domain or email. Records as they are today:

| Name | Type | Today | Change to |
|---|---|---|---|
| `chsnz.co.nz` | A | `185.230.63.107` (Wix) | four A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| `www` | CNAME | `pointing.wixdns.net` (Wix) | `cmchsgit.github.io` |
| `chsnz.co.nz` | MX | Microsoft 365 (`chsnz-co-nz.mail.protection.outlook.com`) | **leave alone** |
| `chsnz.co.nz` | TXT | SPF and verification records | **leave alone** |

Only the A and `www` records change. Leave the MX and TXT records exactly as they are, or company email will stop. Steps:

1. A day before: lower the TTL on the A and `www` records (for example to 300 seconds), so the change takes effect quickly and can be undone quickly.
2. Repo Settings > Pages: set the custom domain to `www.chsnz.co.nz`, and tick Enforce HTTPS once the certificate is issued (can take up to an hour after DNS points at GitHub).
3. In Crazy Domains DNS: replace the A record and the `www` CNAME as in the table. GitHub then sends `chsnz.co.nz` to `www.chsnz.co.nz`.
4. **Internal DNS.** From inside the CMCHS network `chsnz.co.nz` and `www.chsnz.co.nz` currently resolve to internal addresses (10.0.0.x), not to the public Wix site. IT should check what those are for and, if they only serve the website, update or remove them. Otherwise staff in the office will not see the new site, and testing from the office will mislead.
5. Do not cancel the Wix plan until the new site has been live for a few weeks.

## 3. The old site's addresses

The current site is Wix. Its pages are flat paths such as `/a9` and `/pm-60`. `tools/redirects.mjs` maps each of them to the new page. GitHub Pages cannot send a true 301, so these are instant redirects with a canonical link, which Google follows but handles more slowly than a 301. If a true 301 matters (for example for backlinks from Mindray or Vocera), put Cloudflare (free plan) in front of the domain and recreate the list there as redirect rules.

Some old pages have no exact equivalent (N17, N22, VS-900, UMEC, Wato, HyPort R80 and some education pages). They go to the nearest category page. Edit the right-hand side of `redirects.mjs` if a better target exists.

## 4. After it is live

1. Google Search Console: add `chsnz.co.nz` as a Domain property, verify with a DNS TXT record, submit `https://www.chsnz.co.nz/sitemap.xml`.
2. URL Inspection > Request indexing for the home page, Solutions, and the main product pages.
3. Bing Webmaster Tools: import the site from Search Console.
4. Google Business Profile: confirm the website link is `https://www.chsnz.co.nz`, and that the name, address and phone match the site.
5. Watch Search Console > Pages and Performance weekly for the first month. Expect rankings to move for a few weeks.
6. Ask Mindray (global and Australasia) and Vocera to list or update the NZ distributor link to the new address.
7. Turn on analytics (`ANALYTICS.md`).

## 5. Security headers

GitHub Pages already sends `Strict-Transport-Security`. It does not let this site set `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` or `Permissions-Policy`. Checked 17-Dec-2026 on `https://cmchsgit.github.io/CHS-Website/` (response from `Server: GitHub.com`).

Every page includes `<meta name="referrer" content="strict-origin-when-cross-origin">`. Do not add a Content-Security-Policy meta tag. It would block the YouTube and Vimeo players, the font files and analytics.

The headers above need a proxy in front of the custom domain. Cloudflare is already the option in section 3 for real 301 redirects. Set the headers there at go-live, after DNS moves off Wix. `www.chsnz.co.nz` is still the Wix site (`Server: cloudflare`, Wix request id). Do not switch `SITE_URL` until that DNS change is ready.

## Rollback

Put the old DNS records back (this is why the TTL was lowered) and, if needed, set `SITE_URL` back to the github.io address and rebuild.
