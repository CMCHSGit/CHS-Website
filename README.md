# Connected Healthcare Systems website

Static website (plain HTML, CSS and JavaScript) for Connected Healthcare Systems. There is no framework and there are no runtime dependencies.

## Run locally

```
node tools/serve.mjs
```

Then open http://localhost:4173.

## Edit content

Pages are generated from the files in `tools/`, so edit the source and rebuild:

- `tools/products.mjs`: patient monitors.
- `tools/catalog.mjs`: all other product categories, Vocera and the education programmes.
- `tools/build.mjs`: page layouts and the remaining page copy.
- `tools/partials/`: the animated Patient journey scenes.
- `css/styles.css` and `css/tokens/`: styling, using the CHS design tokens.

Working notes (company facts and sign-off, launch steps, contact form, statistics) are kept by the web team and are not in this repository, because it is public.

```
node tools/build.mjs
```

Commit the regenerated HTML along with the source change.

## Hosting

The site is plain files, so it can be served by GitHub Pages or any static host.

## Site address

`SITE_URL` near the top of `tools/build.mjs` is set to the GitHub Pages staging address. Change it to the final address (no trailing slash) at launch and rebuild; it drives the canonical link, og:url and the social-sharing image on every page. With a final (non-github.io) address the build also writes the `CNAME` file and redirect pages for the old chsnz.co.nz addresses (`tools/redirects.mjs`).

## Pictures

The site serves a WebP copy of each picture where one exists. After adding or replacing a picture, run `npm install --no-save sharp`, then `node tools/make-webp.mjs`, then rebuild. Until then the page shows the original.

## Before and after go-live

While `SITE_URL` is the staging address every page carries `noindex, nofollow`; the live address removes it. `_headers` lists the security headers the production host should send.
