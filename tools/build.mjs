// Generates the static pages. Run from the project root: node tools/build.mjs
// Output is plain HTML/CSS/JS, so the site can be hosted anywhere. No dependencies.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GROUPS, PRODUCTS } from './products.mjs';
import { CATEGORIES, VENTILATION, TV80, VOCERA, EDUCATION } from './catalog.mjs';
import { TRAINING as TRAINING_VIDEOS } from './training-videos.mjs';
import { VENT_MORE } from './catalog-additions.mjs'; // also adds the products from the 04-Dec-2026 product list to CATEGORIES, GROUPS and PRODUCTS
import { applySpecEntries } from './spec-entries.mjs';
import { REDIRECTS } from './redirects.mjs';

// The site shows no warranty details, as CHS asked on 24-Dec-2026. Customers contact CHS for them.

// CHS may not sell infusion pumps until 01-Jan-2027, so the Infusion area is left out of every build made before that date (New Zealand time).
// .github/workflows/rebuild.yml rebuilds the site just after midnight on the day, which publishes it. BUILD_DATE=yyyy-mm-dd previews another date.
const INFUSION_FROM = '2027-01-01';
const BUILD_DATE = process.env.BUILD_DATE || new Intl.DateTimeFormat('en-CA', { timeZone: 'Pacific/Auckland' }).format(new Date());
const SHOW_INFUSION = BUILD_DATE >= INFUSION_FROM;

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Figures typed into tools/spec-entries.txt (plain text, safe to edit on a phone) are merged into the product data here.
applySpecEntries([...PRODUCTS, ...CATEGORIES.flatMap((c) => c.products), VENTILATION, TV80, ...VENT_MORE, ...VOCERA.products], path.join(ROOT, 'tools/spec-entries.txt'));
const SITE = 'Connected Healthcare Systems';
// Registered company, as on the Companies Register. Used in the footer, privacy statement, terms and organisation data.
const LEGAL_NAME = 'Connected Healthcare Systems Limited';
const NZBN = '9429041339053';
const PHONE = '0800 424 797';
const VOCERA_MARKS = 'Vocera is part of Stryker. Vocera and its product names are trade marks of Vocera Communications, Inc. or Stryker Corporation.';
// Public address of the site, with no trailing slash. Used for the canonical link, og:url, og:image and organisation data, which must be absolute.
// LAUNCH SWITCH: while this is the github.io address the site is staging. Set it to 'https://www.chsnz.co.nz' at go-live and rebuild:
// the build then also writes the CNAME file GitHub Pages needs for the custom domain and redirect pages for the old chsnz.co.nz
// (Wix) addresses listed in tools/redirects.mjs. GitHub Pages cannot set a
// content-security policy or the other custom headers; do not switch this until DNS is ready.
const SITE_URL = 'https://cmchsgit.github.io/CHS-Website';
const IS_LIVE = !/\.github\.io(\/|$)/.test(SITE_URL);
// Address of the service that receives enquiries. Leave empty until it is connected: the form then asks people to call.
const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzo1b11aq8L6QXrNBrfqMHTQu8O4voLsqwGGMr-E9gewZvcw5ebrzIbK0aG_BRN3AqPFQ/exec';
// Visitor statistics. provider: 'hub' | 'umami' | 'cloudflare' | 'ga4'.
//   'hub' is our own small tracker (js/site.js): it counts page views and clicks and sends them to the same enquiries service
//   as the contact form (FORM_ENDPOINT), which keeps the counts in the CMCHS Hub (Enquiries > Website stats). No third party, no id needed.
//   id: the website ID (umami), beacon token (cloudflare) or measurement ID (ga4).
// Leave provider empty and nothing is loaded and no data is collected.
const ANALYTICS = { provider: 'hub', id: '' };
const analyticsTag = () => {
  const { provider, id } = ANALYTICS;
  if (provider === 'hub') return FORM_ENDPOINT ? `<meta name="chs-stats" content="${FORM_ENDPOINT}">` : '';
  if (!provider || !id) return '';
  if (provider === 'umami') return `<script defer src="https://cloud.umami.is/script.js" data-website-id="${id}"></script>`;
  if (provider === 'cloudflare') return `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${id}"}'></script>`;
  if (provider === 'ga4') return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>\n<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');</script>`;
  return '';
};

/* Content-Security-Policy, as a <meta> tag (GitHub Pages cannot send headers; at go-live the host should send it as a header too, with
   frame-ancestors 'none', X-Content-Type-Options and Permissions-Policy). A meta tag cannot carry frame-ancestors.
   Only what the pages really use is allowed: this site's own scripts (plus the one tiny inline script, by its hash), YouTube's player API
   and its privacy-enhanced frames, Vimeo's player, and the enquiry service (Google Apps Script, which answers from script.googleusercontent.com). */
const NOJS_SCRIPT = "document.documentElement.classList.remove('no-js')";
const cspHash = (code) => "'sha256-" + createHash('sha256').update(code).digest('base64') + "'";
const FORM_HOSTS = FORM_ENDPOINT ? 'https://script.google.com https://script.googleusercontent.com' : '';
const ANALYTICS_HOSTS = { umami: 'https://cloud.umami.is https://api-gateway.umami.dev', cloudflare: 'https://static.cloudflareinsights.com https://cloudflareinsights.com', ga4: 'https://www.googletagmanager.com https://www.google-analytics.com https://region1.google-analytics.com' }[ANALYTICS.provider] || '';
const CSP = [
  "default-src 'self'",
  `script-src 'self' ${cspHash(NOJS_SCRIPT)} https://www.youtube.com ${ANALYTICS_HOSTS}`.trim(),
  "style-src 'self' 'unsafe-inline'", // the pages use style="" attributes
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self' blob:",
  `connect-src 'self' ${FORM_HOSTS} ${ANALYTICS_HOSTS}`.replace(/\s+/g, ' ').trim(),
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

// Marketing draft items that need confirming before they are published. Set to true to show them.
const SHOW_STATS = false; // "25+ years", "4,000+ devices", "24/7", "100%" strip on the home page
const SHOW_NEWS = false;  // the four dated news items on the home page

/* Image width and height, read from the file header so pages can reserve space before images load (no layout jump). */
const sizeCache = new Map();
function imageSize(file) {
  if (sizeCache.has(file)) return sizeCache.get(file);
  let out = null;
  try {
    const b = fs.readFileSync(file);
    if (b[0] === 0x89 && b[1] === 0x50) out = [b.readUInt32BE(16), b.readUInt32BE(20)];
    else if (b.toString('ascii', 0, 4) === 'RIFF') {
      const t = b.toString('ascii', 12, 16);
      if (t === 'VP8X') out = [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
      else if (t === 'VP8 ') out = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
      else if (t === 'VP8L') { const v = b.readUInt32LE(21); out = [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
    } else if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) { out = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; }
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  } catch { /* leave without size */ }
  sizeCache.set(file, out);
  return out;
}
const withImageSizes = (html, outFile) => html.replace(/<img\b[^>]*>/g, (tag) => {
  if (/\swidth=/.test(tag)) return tag;
  const m = tag.match(/\ssrc="([^"]+)"/);
  if (!m || /^(https?:|data:|\/)/.test(m[1])) return tag;
  const dim = imageSize(path.join(ROOT, path.dirname(outFile), m[1]));
  if (!dim) return tag;
  // Images that declare their display width (sizes) get a 480 px copy for phones when one exists.
  let srcset = '';
  const small = m[1].replace(/\.jpg$/, '-w480.jpg');
  if (/\ssizes="/.test(tag) && small !== m[1] && fs.existsSync(path.join(ROOT, path.dirname(outFile), small))) {
    srcset = ` srcset="${small} 480w, ${m[1]} ${dim[0]}w"`;
  }
  return tag.replace(/^<img/, `<img width="${dim[0]}" height="${dim[1]}"${srcset}`);
});

// assets/img/webp.json (made by tools/make-webp.mjs) records the original each WebP copy was made from. If a picture has been
// replaced since, its hash no longer matches and the page uses the original until the copy is made again.
const WEBP = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/img/webp.json'), 'utf8')); } catch { return {}; } })();
const webpFresh = new Map();
function webpFor(src, outFile) {
  if (/^(https?:|data:|\/)/.test(src) || !/\.(jpe?g|png)$/i.test(src)) return src;
  const file = path.posix.join(path.posix.dirname(outFile), src);
  if (!WEBP[file]) return src;
  if (!webpFresh.has(file)) webpFresh.set(file, fileSha(path.join(ROOT, file)) === WEBP[file]);
  return webpFresh.get(file) ? src.replace(/\.(jpe?g|png)$/i, '.webp') : src;
}
const fileSha = (f) => { try { return createHash('sha1').update(fs.readFileSync(f)).digest('hex'); } catch { return ''; } };
// Both files of a srcset must have copies, or neither is swapped. Only <img> tags change: sharing pictures stay JPG.
const withWebp = (html, outFile) => html.replace(/<img\b[^>]*>/g, (tag) => tag.replace(/\s(src|srcset)="([^"]+)"/g,
  (m, attr, value) => ` ${attr}="${value.split(', ').map((part) => { const [url, size] = part.split(' '); return [webpFor(url, outFile), size].filter(Boolean).join(' '); }).join(', ')}"`));

const VARY_NOTE = 'Features and availability can vary by model, contact us for more information.';
const noteText = (p) => esc([p.notes, /can vary by model/.test(p.notes || '') ? '' : VARY_NOTE].filter(Boolean).join(' '));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const NAV = [
  ['index.html', 'Home', 'home'],
  ['solutions.html', 'Solutions', 'solutions'],
  ['education.html', 'Education', 'education'],
  ['support.html', 'Support', 'support'],
  ['about.html', 'About us', 'about'],
  ['contact.html', 'Contact us', 'contact']
];

const SOCIAL = [
  ['LinkedIn', 'https://nz.linkedin.com/company/connected-healthcare-systems'],
  ['YouTube', 'https://www.youtube.com/channel/UCMGFXrx8RJpcwmuJ5k-FYyA'],
  ['Facebook', 'https://www.facebook.com/connectedhealthcaresystems/'],
  ['Instagram', 'https://www.instagram.com/connectedhealthcare/?hl=en']
];

const VISIBLE = PRODUCTS.filter((p) => !p.hidden);

// The product areas: used by the Solutions menu and the footer.
const AREAS = [
  ['monitoring.html', 'Patient monitoring'],
  ['anaesthesia.html', 'Anaesthesia'],
  ['ventilation.html', 'Ventilation'],
  ['infusion.html', 'Infusion'],
  ['defibrillators.html', 'Defibrillators and AEDs'],
  ['electrocardiography.html', 'Electrocardiography'],
  ['surgical.html', 'Surgical'],
  ['minimally-invasive-surgery.html', 'Minimally invasive surgery'],
  ['pendants.html', 'Pendants'],
  ['radiology.html', 'Radiology'],
  ['vocera.html', 'Vocera']
].filter(([href]) => SHOW_INFUSION || href !== 'infusion.html');
// Monitors listed in the Solutions menu (the V Series family, N1 and the other ranges' lead products).
const MENU_MONITORS = ['benevision-v-series', 'benevision-v700', 'benevision-v500', 'benevision-v200', 'benevision-vmax', 'benevision-n1', 'tm80', 'bp10', 'epm', 'vs9']
  .map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(Boolean);

const DEFAULT_SHARE_IMAGE = 'assets/img/about-team.jpg';

// Version tags so browsers fetch the new CSS and JS after a rebuild.
const assetHash = (f) => createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0, 8);
// Key features: show the first FEATURES_SHOWN, with a button for the rest (all visible without JavaScript).
const FEATURES_SHOWN = 10;
function featureList(features) {
  const extra = features.length - FEATURES_SHOWN;
  const items = features.map((f, i) => `        <li${i >= FEATURES_SHOWN ? ' class="feat-more"' : ''}>${esc(f)}</li>`).join('\n');
  if (extra <= 0) return `      <ul class="feat-list">
${items}
      </ul>`;
  return `      <ul class="feat-list is-capped" id="feat-list">
${items}
      </ul>
      <button type="button" class="btn secondary feat-toggle" aria-expanded="false" aria-controls="feat-list" data-more="Show ${extra} more feature${extra === 1 ? '' : 's'}" data-less="Show fewer features">Show ${extra} more feature${extra === 1 ? '' : 's'}</button>`;
}
// One stylesheet request instead of nine: css/styles.css pulls in the design tokens with @import, which makes the browser fetch them
// one after another before it can paint. Inline them into css/site.css (the file the pages load) and drop the comments.
{
  const cssDir = path.join(ROOT, 'css');
  // Source files are saved with Windows line endings on some machines. Normalise first, or blank lines survive and the
  // bundled sheet no longer matches the one committed from a Unix checkout.
  // The token files sit one folder deeper than site.css, so their ../../assets paths lose one level here.
  const readCss = (file) => fs.readFileSync(path.join(cssDir, file), 'utf8').replace(/\r\n/g, '\n').replaceAll('../../assets/', '../assets/');
  const bundled = readCss('styles.css')
    .replace(/@import\s+url\(["']?([^"')]+)["']?\);?[ \t]*\n?/g, (m, file) => readCss(file) + '\n')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^[ \t]+/gm, '')
    .replace(/\n{2,}/g, '\n');
  fs.writeFileSync(path.join(cssDir, 'site.css'), bundled);
}
const ASSET_V = { css: assetHash(path.join(ROOT, 'css/site.css')), js: assetHash(path.join(ROOT, 'js/site.js')) };

// Telarc registration marks for the two certifications.
const ISO_STANDARDS = [
  { n: '9001', name: 'ISO 9001', what: 'Quality management', img: 'assets/img/iso-9001-telarc.png', alt: 'Telarc registered, Quality ISO 9001', w: 483, h: 948 },
  { n: '27001', name: 'ISO 27001', what: 'Information security', img: 'assets/img/iso-27001-telarc.svg', alt: 'Telarc registered, ISMS ISO 27001', w: 283, h: 609 }
];
const isoMark = (std, r) => std.img ? `<img class="iso-mark iso-img" src="${r}${std.img}" alt="${std.alt}" width="${std.w}" height="${std.h}" style="aspect-ratio:${std.w} / ${std.h}" loading="lazy">` : `<svg class="iso-mark" viewBox="0 0 64 64" role="img" aria-label="${std.name}"><circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="32" cy="32" r="23" fill="none" stroke="currentColor" stroke-width="1" opacity=".5"/><text x="32" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" letter-spacing="1">ISO</text><text x="32" y="44" text-anchor="middle" font-size="${std.n.length > 4 ? 12 : 14}" font-weight="700" fill="currentColor">${std.n}</text></svg>`;

/* Descriptions are cut to about 155 characters (search results cut longer ones off), at the end of a sentence where there is one. */
const trimDesc = (d, max = 155) => {
  d = String(d).replace(/\s+/g, ' ').trim();
  if (d.length <= max) return d;
  const cut = d.slice(0, max);
  const stop = cut.lastIndexOf('. ');
  if (stop >= 70) return cut.slice(0, stop + 1);
  return cut.replace(/[\s,;:–-]+\S*$/, '').replace(/[.,;:]$/, '') + '…';
};
const cleanHref = (h) => h.replace(/index\.html$/, '').replace(/\.html$/, '/');

function layout({ file, title, titleFull, description, section, current, body, image, schema, sticky, rootUrl, noindex, faq }) {
  const depth = file.split('/').length - 1;
  const r = rootUrl || '../'.repeat(depth);
  // Titles over 65 characters are cut off in search results: drop the subtitle after a colon, then shorten the site name.
  let fullTitle = titleFull || (title === SITE ? SITE : `${title} | ${SITE}`);
  if (fullTitle.length > 65) fullTitle = `${title.replace(/:.*$/, '')} | ${SITE}`;
  if (fullTitle.length > 65) fullTitle = `${title.replace(/:.*$/, '')} | CHS`;
  description = trimDesc(description);
  // Product pages are long, so they get a short jump menu under the first screen (category pages and the A9 page have their own).
  if (schema && sticky && !body.includes('class="subnav')) {
    const jumps = [];
    const addId = (from, id) => {
      if (!body.includes(from)) return false;
      body = body.replace(from, from.replace(/^<h2/, `<h2 id="${id}"`));
      return true;
    };
    if (addId('<h2 style="font:var(--type-h1);margin:0 0 16px">Key features</h2>', 'features')) jumps.push(['#features', 'Features']);
    if (addId('<h2 style="font:var(--type-h3);margin:0">Specifications</h2>', 'specifications')) jumps.push(['#specifications', 'Specifications']);
    else if (addId('<h2 style="font:var(--type-h3);margin:0">At a glance</h2>', 'glance')) jumps.push(['#glance', 'At a glance']);
    if (body.includes('id="more-detail"')) jumps.push(['#more-detail', 'Support']);
    if (jumps.length > 1) {
      const bar = `<div class="subnav pdp"><div class="wrap" role="navigation" aria-label="On this page">${jumps.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a class="btn sm" href="${sticky.href}">Ask us</a></div></div>`;
      body = body.replace('</section>', '</section>\n' + bar);
    }
  }
  // Every breadcrumb starts at Home (some pages began at Solutions or Education).
  body = body.replace(/(<nav class="crumbs"[^>]*>)(?!<a href="[^"]*index\.html">Home)/, '$1<a href="{{r}}index.html">Home</a><span aria-hidden="true">/</span>');
  const navLink = ([href, label, id]) => {
    const attr = current === id ? ' aria-current="page"' : '';
    const cls = section === id && current !== id ? ' is-section' : '';
    return `<a class="navlink${cls}" href="${r}${href}"${attr}>${label}</a>`;
  };
  const byId = Object.fromEntries(NAV.map((n) => [n[2], n]));
  const solutionsMenu = `<div class="mega" id="menu-solutions">
        <div class="mega-col mega-areas">
          <p class="mega-h">Product areas</p>
          <ul>
            ${AREAS.map(([h, t]) => `<li><a href="${r}${h}">${t}</a></li>`).join('\n            ')}
          </ul>
        </div>
        <div class="mega-col mega-mon">
          <p class="mega-h">Patient monitors</p>
          <ul>
            ${MENU_MONITORS.map((p) => `<li><a href="${r}monitoring/${p.slug}.html">${esc(p.name)}</a></li>`).join('\n            ')}
          </ul>
          <p class="mega-all"><a href="${r}monitoring.html">All monitors<span class="arr" aria-hidden="true">→</span></a></p>
        </div>
        <div class="mega-col mega-more">
          <p class="mega-h">See it working</p>
          <ul>
            <li><a href="${r}patient-journey.html">Patient journey</a></li>
            <li><a href="${r}education.html">Education programmes</a></li>
            <li><a href="${r}support.html">Service and support</a></li>
            <li><a href="${r}search.html">Search products</a></li>
          </ul>
          <p class="mega-all"><a href="${r}solutions.html">All solutions<span class="arr" aria-hidden="true">→</span></a></p>
        </div>
      </div>`;
  const nav = [
    navLink(byId.home),
    `<div class="nav-item">
      ${navLink(byId.solutions)}
      <button class="sub-toggle" type="button" data-name="Solutions" aria-expanded="false" aria-controls="menu-solutions" aria-label="Show Solutions menu"></button>
      ${solutionsMenu}
    </div>`,
    navLink(byId.education),
    navLink(byId.support),
    navLink(byId.about),
    `<a class="navlink navsearch"${current === 'search' ? ' aria-current="page"' : ''} href="${r}search.html"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span class="srch-t">Search</span></a>`,
    `<a class="btn nav-contact"${current === 'contact' ? ' aria-current="page"' : ''} href="${r}contact.html">Contact us</a>`
  ].join('\n      ');
  const shareImage = image || DEFAULT_SHARE_IMAGE;
  const shareSize = imageSize(path.join(ROOT, shareImage));
  const shareAlt = image ? '' : 'The Connected Healthcare Systems team';
  const pagePath = file === 'index.html' ? '' : file.replace(/index\.html$/, '');
  const meta = [
    `<meta name="theme-color" content="#554596">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${SITE}">`,
    `<meta property="og:locale" content="en_NZ">`,
    `<meta property="og:title" content="${esc(fullTitle)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    // The staging site must never appear in search results. (A robots.txt inside a github.io project folder is ignored, so this tag does the work.)
    ...(noindex || !IS_LIVE ? [`<meta name="robots" content="${IS_LIVE ? 'noindex' : 'noindex, nofollow'}">`] : []),
    ...(SITE_URL && !noindex ? [
      `<link rel="canonical" href="${SITE_URL}/${pagePath}">`,
      `<meta property="og:url" content="${SITE_URL}/${pagePath}">`,
      `<meta property="og:image" content="${SITE_URL}/${shareImage}">`,
      ...(shareSize ? [`<meta property="og:image:width" content="${shareSize[0]}">`, `<meta property="og:image:height" content="${shareSize[1]}">`] : []),
      `<meta property="og:image:alt" content="${esc(shareAlt || fullTitle)}">`,
      `<meta name="twitter:title" content="${esc(fullTitle)}">`,
      `<meta name="twitter:description" content="${esc(description)}">`,
      `<meta name="twitter:image" content="${SITE_URL}/${shareImage}">`,
      `<meta name="twitter:card" content="summary_large_image">`
    ] : [])
  ].join('\n');
  // Organisation details for search engines, on the home page only.
  const orgData = file === 'index.html' ? `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE,
    legalName: LEGAL_NAME,
    ...(SITE_URL ? { url: SITE_URL, logo: `${SITE_URL}/assets/logo/logo-full-colour.png` } : {}),
    telephone: '+64 800 424 797',
    address: { '@type': 'PostalAddress', streetAddress: '6C Jack Conway Avenue', addressLocality: 'Manukau', addressRegion: 'Auckland', postalCode: '2104', addressCountry: 'NZ' },
    sameAs: SOCIAL.map(([, u]) => u)
  })}</script>` : '';
  // The trail of pages above this one, for search engines (read from the visible breadcrumb).
  const crumbNav = SITE_URL && !noindex ? (body.match(/<nav class="crumbs"[^>]*>([\s\S]*?)<\/nav>/) || [])[1] : '';
  const crumbItems = crumbNav ? [...crumbNav.matchAll(/<a href="([^"]*)">([^<]*)<\/a>|<span aria-current="page">([^<]*)<\/span>/g)].map((m) => m[3]
    ? { name: m[3].replace(/&amp;/g, '&'), url: `${SITE_URL}/${pagePath}` }
    : { name: m[2].replace(/&amp;/g, '&'), url: new URL(cleanHref(m[1].replaceAll('{{r}}', r)), `${SITE_URL}/${pagePath}`).href }) : [];
  const crumbData = crumbItems.length > 1 ? `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbItems.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url }))
  })}</script>` : '';
  const faqData = faq ? `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } }))
  })}</script>` : '';
  // Product details for search engines (no price or reviews: CHS quotes on request).
  const productData = schema && SITE_URL ? `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: schema.name,
    description: schema.description,
    brand: { '@type': 'Brand', name: schema.brand },
    ...(schema.image ? { image: `${SITE_URL}/${schema.image}` } : {}),
    url: `${SITE_URL}/${pagePath}`
  })}</script>` : '';
  // Phone-only bar that follows the reader down a product page, shown once the first screen has scrolled past.
  const stickyBar = sticky ? `<aside class="sticky-cta" id="sticky-cta" aria-label="Ask or call about this product" data-after="${sticky.after || 'main > section:first-child'}" hidden>
  <a class="btn" href="${sticky.href.replaceAll('{{r}}', r)}">${sticky.label}</a><a class="btn secondary" href="tel:0800424797">Call</a>
</aside>
` : '';
  const html = `<!doctype html>
<html lang="en-NZ" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${meta}
<meta name="chs-contact" content="${r}contact/">
${schema && sticky ? `<meta name="chs-product" content="${esc(schema.name)}">\n` : ''}<link rel="icon" href="${r}favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" href="${r}assets/logo/logo-mark.png">
<link rel="apple-touch-icon" href="${r}assets/logo/apple-touch-icon.png">
<link rel="preload" href="${r}assets/fonts/source-sans-3-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r}assets/fonts/titillium-web-600-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}css/site.css?v=${ASSET_V.css}">
<script>${NOJS_SCRIPT}</script>
${orgData}
${crumbData}
${faqData}
${productData}
${analyticsTag()}
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>
<div class="scroll-progress" aria-hidden="true"></div>
<header class="site-header">
  <div class="hdr-util"><div class="hdr-util-in"><a class="hdr-phone" href="tel:0800424797"><span class="hdr-phone-k">24/7 support</span><span class="hdr-phone-n">${PHONE}</span></a></div></div>
  <div class="hdr-in">
    <a class="logo-link" href="${r}index.html" aria-label="${SITE}, home"><span class="logo-stack"><img class="logo-base" src="${r}assets/logo/logo-static.png" alt="${SITE}" width="400" height="190"><img class="logo-fill logo-fill-0" src="${r}assets/logo/logo-fill-purple.png" alt="" aria-hidden="true" width="400" height="190"><img class="logo-fill logo-fill-1" src="${r}assets/logo/logo-fill-green.png" alt="" aria-hidden="true" width="400" height="190"><img class="logo-fill logo-fill-2" src="${r}assets/logo/logo-fill-orange.png" alt="" aria-hidden="true" width="400" height="190"><img class="logo-outline" src="${r}assets/logo/logo-outline.png" alt="" aria-hidden="true" width="400" height="190"></span></a>
    <a class="btn hdr-cta-m" href="${r}contact.html">Contact us</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span aria-hidden="true"></span></button>
    <nav class="hdr-nav" id="site-nav" aria-label="Main">
      ${nav}
    </nav>
  </div>
  <div class="stripe-rule t4" aria-hidden="true"><span></span><span></span><span></span></div>
</header>
<main id="main">
${body.replaceAll('{{r}}', r)}
${section === 'solutions' && schema ? `<section class="notice-band"><div class="wrap"><p class="notice">Features and availability can vary by model, contact us for more information. For the regulatory status of the configuration supplied in New Zealand, see our <a href="${r}regulatory.html">regulatory information</a>. Our clinical products are for healthcare professionals.${schema.brand === 'Vocera' ? ` ${VOCERA_MARKS}` : ''}</p></div></section>
` : ''}</main>
<footer class="site-footer">
  <div class="stripe-rule t5" aria-hidden="true"><span></span><span></span><span></span></div>
  <div class="ft-in">
    <div>
      <img src="${r}assets/logo/logo-full-reversed.png" alt="${SITE}" width="190" height="90">
      <address class="ft-addr">6C Jack Conway Avenue,<br>Manukau, Auckland 2104<br><a href="tel:0800424797">${PHONE}</a></address>
    </div>
    <div class="ft-col">
      <div class="chs-overline">Patient monitoring</div>
      <a href="${r}monitoring.html">All monitors</a>
      ${VISIBLE.map((p) => `<a href="${r}monitoring/${p.slug}.html">${esc(p.name)}</a>`).join('\n      ')}
    </div>
    <div class="ft-col">
      <div class="chs-overline">Solutions</div>
      ${AREAS.map(([h, t]) => `<a href="${r}${h}">${t}</a>`).join('\n      ')}
    </div>
    <div class="ft-col">
      <div class="chs-overline">Connected Healthcare</div>
      <a href="${r}patient-journey.html">Patient journey</a>
      <a href="${r}education.html">Education</a>
      <a href="${r}support.html">Service and support</a>
      <a href="${r}faq.html">Questions we are asked</a>
      <a href="${r}search.html">Search</a>
      <a href="${r}about.html">About us</a>
      <a href="${r}contact.html">Contact us</a>
      <a href="${CASS_URL}/">Cass Medical, our parent company</a>
    </div>
  </div>
  <div class="ft-base"><div>
    <span class="ft-iso" aria-label="Certifications and supplier listing"><span class="ft-marks">${ISO_STANDARDS.map((x) => `<a href="${r}index.html#certifications" title="${x.name}: ${x.what}">${isoMark(x, r)}</a>`).join('')}</span><img class="ft-totika" src="${r}assets/img/totika-listed-supplier.png" alt="Tōtika listed supplier" width="480" height="192" loading="lazy"></span>
    <span>© ${new Date().getFullYear()} ${LEGAL_NAME} (NZBN ${NZBN}). New Zealand owned and operated. <a class="ft-link" href="${r}privacy.html">Privacy</a> <a class="ft-link" href="${r}terms.html">Terms and conditions</a> <a class="ft-link" href="${r}regulatory.html">Regulatory</a> <a class="ft-link" href="${r}accessibility.html">Accessibility</a></span>
    <span class="social">${SOCIAL.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</span>
  </div></div>
</footer>
${stickyBar}<script src="${r}js/site.js?v=${ASSET_V.js}" defer></script>
</body>
</html>
`;
  // Clean URLs: internal links to page.html become page/ (index.html becomes the folder above)
  const absRoot = rootUrl ? rootUrl.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&') : '';
  // Opening quote marks at the start of a paragraph hang into the margin (see .hq in css/styles.css)
  const hung = html.replace(/(<(?:p|li|dd|dt|h[1-6]|summary|blockquote|figcaption)(?:\s[^>]*)?>)([“‘])/g, '$1<span class="hq">$2</span>');
  return withWebp(withImageSizes(hung, file), file).replace(new RegExp(`href="((?:\\.\\.\\/)*${absRoot ? '|' + absRoot : ''})([A-Za-z0-9_\\/-]+)\\.html([#?][^"]*)?"`, 'g'), (m, pre, p, tail) => {
    tail = tail || '';
    if (p === 'index') return `href="${pre || './'}${tail}"`;
    return `href="${pre}${p}/${tail}"`;
  });
}

function write(file, opts) {
  // page.html is written as page/index.html so addresses have no extension
  const outFile = file === 'index.html' ? file : file.replace(/\.html$/, '/index.html');
  const out = path.join(ROOT, outFile);
  if (VIDEOS[file]) {
    // Put the video straight after the first section (the product hero).
    const cut = opts.body.indexOf('</section>') + '</section>'.length;
    opts = { ...opts, body: opts.body.slice(0, cut) + '\n' + videoBand(VIDEOS[file]) + opts.body.slice(cut) };
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, layout({ file: outFile, ...opts }));
  PAGES.push(outFile);
  if (!['search.html', 'privacy.html', 'terms.html', 'index.html'].includes(file)) {
    SEARCH.push({ t: opts.title, u: file.replace(/\.html$/, '/'), d: opts.description, k: opts.keywords || '' });
  }
  console.log('wrote', outFile);
}
// Every page, for the on-site search (written to search-index.json at the end of the build).
const SEARCH = [];
// Every page written, for sitemap.xml.
const PAGES = [];

/* ---------- Shared bits ---------- */
const arrowLink = (href, text) => `<a class="ext" href="${href}">${String(text).replace(/\s*→\s*$/, '')}<span class="arr" aria-hidden="true">→</span></a>`;
// The brand shown on cards and tiles is the maker's logo (transparent PNG), not a text pill.
const brandLogo = (brand = 'Mindray') => { const v = brand === 'Vocera'; return `<img class="brand-logo ${v ? 'brand-vocera' : 'brand-mindray'}" src="{{r}}assets/img/logo-${v ? 'vocera' : 'mindray'}.png" alt="${esc(brand)}">`; };
const btn = (href, text, cls = '') => `<a class="btn ${cls}" href="${href}">${text}</a>`;

/* ---------- Cass Medical, our parent company ---------- */
const CASS_URL = 'https://www.cass.co.nz';
const cassLink = (p = '') => `${CASS_URL}/${p}`;
/* Where our product areas overlap with Cass's veterinary and medical ranges. Each note links straight to the matching Cass page.
   [heading, text, path on cass.co.nz, link text] */
const CASS_NOTES = {
  monitoring: ['Looking for animal patient monitoring?', 'Our parent company, Cass Medical, supplies Mindray Animal patient monitors and pulse oximeters for veterinary practices.', 'veterinary-imaging/monitoring-and-life-support/', 'See veterinary patient monitoring'],
  anaesthesia: ['Looking for veterinary anaesthesia?', 'Our parent company, Cass Medical, supplies the Mindray Animal Veta and Wato anaesthesia machines for veterinary practices.', 'veterinary-imaging/monitoring-and-life-support/', 'See veterinary anaesthesia machines'],
  ventilation: ['Looking for a veterinary ventilator?', 'Our parent company, Cass Medical, supplies the Mindray Animal SV300 Vet, a compact ventilator with ICU-level modes.', 'veterinary-imaging/monitoring-and-life-support/', 'See veterinary life support'],
  infusion: ['Looking for veterinary infusion pumps?', 'Our parent company, Cass Medical, supplies the Mindray Animal AniFM syringe and infusion pumps, built for in-cage fluid therapy.', 'veterinary-imaging/monitoring-and-life-support/', 'See veterinary infusion pumps'],
  defibrillators: ['Looking for a veterinary defibrillator?', 'Our parent company, Cass Medical, supplies the Mindray Animal uMED20 Vet, which combines defibrillation, pacing and monitoring.', 'veterinary-imaging/monitoring-and-life-support/', 'See veterinary life support'],
  surgical: ['Looking for veterinary surgical lights?', 'Our parent company, Cass Medical, supplies the Mindray Animal VeLED surgical and examination lights, designed for compact veterinary clinics.', 'veterinary-imaging/mindray-veterinary-solutions/', 'See the VeLED range'],
  'minimally-invasive-surgery': ['Looking for veterinary endoscopy?', 'Our parent company, Cass Medical, supplies the Mindray Animal Vetina endoscope camera systems for veterinary practices.', 'veterinary-imaging/mindray-veterinary-solutions/', 'See veterinary endoscopy'],
  radiology: ['Looking for veterinary X-ray?', 'Our parent company, Cass Medical, supplies veterinary X-ray imaging for practices across New Zealand.', 'veterinary-imaging/x-ray-imaging/', 'See veterinary X-ray imaging']
};
const cassNote = (key) => {
  const n = CASS_NOTES[key];
  if (!n) return '';
  const [title, text, path, link] = n;
  return `<section class="cass-note" aria-labelledby="cass-${key}"><div class="wrap">
  <div><div class="chs-overline">For animals</div><h2 id="cass-${key}">${esc(title)}</h2><p>${esc(text)}</p></div>
  <a class="btn secondary" href="${cassLink(path)}">${esc(link)}</a>
</div></section>`;
};
/* "Looking for something else?" section for the home, solutions and about pages. */
const cassSection = () => `<section class="band sec cass-more" id="cass" aria-labelledby="cass-more-h">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <div class="chs-overline" style="margin-bottom:16px">Our parent company</div>
        <h2 id="cass-more-h">Looking for something else?</h2>
        <p class="lead" style="margin:0">Cass Medical, our parent company, may have the right product for you. They supply medical imaging for hospitals and clinics, and imaging, monitoring and anaesthesia equipment for veterinary practices.</p>
      </div>
    </div>
    <div class="mini-grid">
      <div class="mini"><h3>Veterinary solutions</h3><p>X-ray, ultrasound, dental imaging, monitoring, anaesthesia and endoscopy for veterinary practices.</p>${arrowLink(cassLink('veterinary/'), 'See veterinary solutions')}</div>
      <div class="mini"><h3>Medical imaging</h3><p>Ultrasound, digital radiography and medical imaging IT from Agfa and Mindray.</p>${arrowLink(cassLink('medical/'), 'See medical imaging')}</div>
    </div>
  </div>
</section>`;

/* ---------- Product videos (YouTube, checked as embeddable) ---------- */
// Each page that has a video gets a band after its first section. The player is only loaded
// from YouTube when the visitor presses play. It then plays muted, with a button for sound, while it is in view.
const VID = {
  vseries: { id: 'kPeVdtK1qmw', title: 'BeneVision V Series: see beyond your vision', by: 'Mindray International', poster: 'assets/img/monitors/v-series-range.jpg' },
  monitoring: { id: '46lWdi8tESA', title: 'The BeneVision monitoring solution', by: 'Mindray International', poster: 'assets/img/solution-monitoring.jpg', fit: 'cover' },
  vs: { id: 'sYgVkpVUH6I', title: 'VS Series vital signs monitors: true to life', by: 'Mindray International', poster: 'assets/img/monitors/vs9.jpg' },
  a9: { id: 'XHnWbpG6GKc', title: 'The Mindray A9 anaesthesia system', by: 'Mindray International', poster: 'assets/img/a9-anaesthesia.jpg', fit: 'blend' },
  a9ve: { id: 'G886pvKt1ls', title: 'The volume exchanger of the Mindray A9 anaesthesia system', by: 'Mindray International', poster: 'assets/img/a9-volume-exchanger.jpg', fit: 'cover' },
  a7: { id: 'kLpwjLkG2ic', title: 'The Mindray A7 and A5 anaesthesia systems', by: 'Mindray International', poster: 'assets/img/products/a7-new.jpg' },
  sv: { id: 'uBSCXy5YWJw', start: 78, title: 'The Mindray SV900 and SV700 ventilators', by: 'Mindray North America', poster: 'assets/img/solution-ventilation.jpg', fit: 'blend' },
  aed: { id: 'KkykdQxMnnQ', title: 'Mindray AED: responding to cardiac arrest', by: 'Mindray International', poster: 'assets/img/products/defib-d1.jpg' },
  d60: { id: 'Z5H3slno7gM', title: 'The BeneHeart D30 and D60 defibrillators', by: 'Mindray International', poster: 'assets/img/products/defib-d60b.jpg', fit: 'cover' },
  hybase: { id: 'Ces6jrUUzIQ', title: 'The HyBase V8 operating table', by: 'Mindray International', poster: 'assets/img/hybase-table.jpg' },
  hyled: { id: '41LXI6VYz98', title: 'The HyLED C series surgical lights', by: 'Mindray International', poster: 'assets/img/products/hyled-c.jpg' },
  tm80: { id: 'vaTPv1vXWqI', title: 'The BeneVision TM80 telemetry monitor', by: 'Mindray International', poster: 'assets/img/monitors/tm80.jpg' },
  epm: { id: '8wikNt1wYeQ', title: 'The ePM Series patient monitors', by: 'Mindray International', poster: 'assets/img/monitors/epm.jpg' },
  n1: { id: 'envBKFF_EFs', title: 'The BeneVision N1 transport monitor', by: 'Mindray International', poster: 'assets/img/monitors/n1.png' },
  cseries: { id: 'AT1wHzB4bfI', title: 'The BeneHeart C Series AED', by: 'Mindray International', poster: 'assets/img/products/defib-c2.jpg' },
  hyledx: { id: 'eSn3Mk4O5WA', title: 'The HyLED X series surgical lights', by: 'Mindray International', poster: 'assets/img/products/hyled-x.jpg' },
  ux5: { id: 'QC5F-qWnDSE', title: 'The Mindray UX Series endoscope camera system', by: 'Mindray International', poster: 'assets/img/products/hypixel-ux5.jpg' },
  dor: { id: '9LsbwYsgZqA', title: 'The Mindray endoscopic operating room solution', by: 'Mindray International', poster: 'assets/img/products/mindray-dor.jpg', fit: 'cover' },
  badge: { id: 'ImBsBTT-SgY', title: 'The Vocera Smartbadge in use', by: 'Stryker', poster: 'assets/img/vocera-smart-badge.jpg', fit: 'cover' },
  a3: { id: 'VX0RnKa9m5g', title: 'The Mindray A-Series anaesthesia machines', by: 'Mindray North America', poster: 'assets/img/products/a3b.jpg' },
  hyport: { id: 'Vg-Pu8Lt9ag', title: 'The Mindray HyPort P Series surgical pendants', by: 'Mindray India', poster: 'assets/img/products/hyport-p30-60b.jpg' },
  sync: { id: '0Prtd1fq-U0', title: 'The Vocera Sync Badge', by: 'Stryker', poster: 'assets/img/products/sync-badge.jpg' }
};
const VIDEOS = {
  'monitoring/benevision-v-series.html': VID.vseries,
  'monitoring/benevision-vmax.html': VID.vseries,
  'monitoring/benevision-v700.html': VID.vseries,
  'monitoring/benevision-v500.html': VID.vseries,
  'monitoring/benevision-v200.html': VID.vseries,
  'monitoring/benevision-n1.html': VID.n1,
  'monitoring/tm80.html': VID.tm80,
  'monitoring/epm.html': VID.epm,
  'monitoring/vs9.html': VID.vs,
  'monitoring/vs600.html': VID.vs,
  'anaesthesia/mindray-a9.html': VID.a9,
  'anaesthesia/mindray-a7.html': VID.a7,
  'anaesthesia/mindray-a5.html': VID.a7,
  'ventilation/sv900-sv700.html': VID.sv,
  'defibrillators/beneheart-c-series.html': VID.cseries,
  'defibrillators/beneheart-d1-pro.html': VID.aed,
  'defibrillators/beneheart-d30.html': VID.d60,
  'defibrillators/beneheart-d60.html': VID.d60,
  'surgical/hybase-v.html': VID.hybase,
  'surgical/hyled-c.html': VID.hyled,
  'surgical/hyled-x.html': VID.hyledx,
  'surgical/mindray-dor.html': VID.dor,
  'minimally-invasive-surgery/hypixel-ux5.html': VID.ux5,
  'vocera/smart-badge.html': VID.badge,
  'vocera/sync-badge.html': VID.sync,
  'anaesthesia/mindray-a3.html': VID.a3,
  'pendants/hyport-p30-p60.html': VID.hyport
};
const videoBand = (v, id = 'video') => `<section class="vid-band" id="${id}" aria-label="Video: ${esc(v.title)}">
  <div class="wrap">
    <figure class="vid" data-yt="${v.id}"${v.start ? ` data-start="${v.start}"` : ''} data-title="${esc(v.title)}">
      <div class="vid-frame">
        <div class="vid-host"></div>
        <img class="vid-poster${v.fit === 'cover' ? ' cover' : ''}" src="{{r}}${v.poster}" alt="" aria-hidden="true" loading="lazy">
        <button class="vid-load" type="button" aria-label="Play video: ${esc(v.title)}"><span class="vid-play" aria-hidden="true"></span><span class="vid-label">${esc(v.title)}</span></button>
      </div>
      <div class="vid-ctl" hidden>
        <button type="button" data-act="pause" aria-pressed="false">Pause</button>
        <button type="button" data-act="sound" aria-pressed="false">Turn sound on</button>
      </div>
    </figure>
  </div>
</section>`;

/* Home page: one video that changes as the visitor scrolls through the product areas. */
const REEL = [
  { id: VID.monitoring.id, v: VID.monitoring, kicker: 'Patient monitoring', title: 'BeneVision monitors', text: 'Bedside, transport and central monitoring on one platform.', href: 'monitoring.html' },
  { id: VID.a9.id, v: VID.a9, kicker: 'Anaesthesia', title: 'Mindray A9', text: 'Automatic Controlled Anaesthesia with ICU-level ventilation.', href: 'anaesthesia/mindray-a9.html' },
  { id: VID.sv.id, v: VID.sv, kicker: 'Ventilation', title: 'SV Series ventilators', text: 'High-end critical care ventilators: the SV900 and SV700.', href: 'ventilation/sv900-sv700.html' },
  { id: VID.d60.id, v: VID.d60, kicker: 'Defibrillators', title: 'BeneHeart D30 and D60', text: 'Defibrillator monitors for hospital and emergency care.', href: 'defibrillators.html' },
  { id: VID.hybase.id, v: VID.hybase, kicker: 'Surgical', title: 'HyBase operating tables', text: 'Operating tables built around the surgical team.', href: 'surgical.html' },
  { id: VID.badge.id, v: VID.badge, kicker: 'Vocera', title: 'Vocera Smartbadge', text: 'Hands-free calls and alarm notifications for the care team.', href: 'vocera.html' }
];
const reelSection = () => `<section class="reel" id="reel" aria-label="Product videos">
  <div class="reel-track" style="--n:${REEL.length}">
    <div class="reel-stage">
      <div class="wrap reel-in">
        <div class="reel-copy">
          <div class="chs-overline">Scroll to see the range</div>
          <ol class="reel-list">
${REEL.map((s, i) => `            <li class="reel-item${i === 0 ? ' is-active' : ''}" data-yt="${s.id}"${s.v.start ? ` data-start="${s.v.start}"` : ''}>
              <button class="reel-row" type="button"><span class="reel-k">${esc(s.kicker)}</span><strong>${esc(s.title)}</strong></button>
              <div class="reel-more"><div><p>${esc(s.text)}</p>${arrowLink('{{r}}' + s.href, 'View ' + esc(/^(Vocera)$/.test(s.kicker) ? s.kicker : s.kicker.toLowerCase()) + ' →')}</div></div>
            </li>`).join('\n')}
          </ol>
        </div>
        <figure class="reel-media">
          <div class="vid-frame"><div class="vid-host"></div><div class="reel-poster" aria-hidden="true">
${REEL.map((s, i) => `<img class="${s.v.fit === 'cover' ? 'cover ' : ''}${s.v.fit === 'blend' ? 'blend ' : ''}${i === 0 ? 'is-on' : ''}" src="{{r}}${s.v.poster}" alt="" aria-hidden="true" loading="lazy">`).join('')}</div>
            <button class="vid-load" type="button" aria-label="Play the product videos"><span class="vid-play" aria-hidden="true"></span></button></div>
          <div class="reel-bar" aria-hidden="true"><span></span></div>
          <div class="reel-ctl" hidden><button type="button" data-act="pause" aria-pressed="false">Pause</button><button type="button" data-act="sound" aria-pressed="false">Turn sound on</button></div>        </figure>
      </div>
    </div>
  </div>
</section>`;

const TAGLINES = {
  'benevision-n1': 'Goes with the patient and docks as a module, so monitoring continues at handover.',
  tm80: 'Telemetry monitor worn by the patient, with a bedside-quality waveform.',
  epm: 'Straightforward monitoring for general wards, day-stay and recovery.',
  vs9: 'Spot-check and continuous vitals with EWS scoring at the bedside.'
};

function productCard(p, r = '', dir = 'monitoring') {
  const group = p.group === 'vitals' ? 'green' : p.group === 'mid' ? 'orange' : '';
  const imgCls = `card-img ${p.imageFit || ''}${p.image ? '' : ' noimg'}`;
  const line = p.tagline || TAGLINES[p.slug] || p.short;
  return `<article class="card ${group}">
  <div class="${imgCls}">${p.image ? `<img src="${r}${p.image}" alt="${esc(p.imageAlt)}" loading="lazy" sizes="(max-width: 700px) 92vw, 380px">` : `<span>${esc(p.name)}</span>`}</div>
  <div class="card-body">
    <div>${brandLogo(p.brand)}</div>
    <h3>${esc(p.name)}</h3>
    <p>${esc(line)}</p>
    ${arrowLink(`${r}${p.href || `${dir}/${p.slug}.html`}`, 'View ' + esc(p.name))}
  </div>
</article>`;
}

const tile = ({ href, img, alt, cls = '', badge, title, text }) => `<a class="tile" href="${href}">
  <div class="ph ${cls}${img ? '' : ' noimg'}">${img ? `<img src="{{r}}${img}" alt="${esc(alt)}" loading="lazy" sizes="(max-width: 700px) 92vw, 300px">` : `<span>${title}</span>`}</div>
  <div class="tb">${badge ? brandLogo(badge) : ''}<h3>${title}</h3><p>${text}</p><span class="arr" aria-hidden="true">→</span></div>
</a>`;

/* ---------- Monitor alarms to nurses' badges (shared section) ---------- */
const alarmsSection = ({ band = false, headingTag = 'h2', engage = false } = {}) => `<section class="${band ? 'band ' : ''}sec" id="alarms">
  <div class="wrap">
    <div class="sec-head"><div>
      <div class="chs-overline" style="margin-bottom:16px">Monitoring and Vocera together</div>
      <${headingTag}>Alarm notifications on the nurse’s badge</${headingTag}>
      <p>Vocera Engage can forward secondary alarm notifications from patient monitors to the badge or smartphone of the responsible clinician, based on your facility’s rules. Bedside and central-station alarms remain the primary alarm.</p>
    </div></div>
    <ol class="flow3">
      <li><b>The monitor raises an alarm</b><span>For example, SpO₂ low on Bed 4.</span></li>
      <li><b>Vocera routes it</b><span>Vocera Engage, with Engage Medical Device Alarm Notification (EMDAN), sends a secondary notification to the responsible clinician, according to your facility’s rules.</span></li>
      <li><b>The badge alerts the nurse</b><span>The Sync Badge or Smartbadge the nurse is already wearing shows the bed and the alarm.</span></li>
    </ol>
    <ul class="feat-list" style="max-width:760px;margin-top:32px">
      <li>Notifications go to the responsible clinician, based on your facility’s rules.</li>
      <li>Can help reduce unnecessary alarms and interruptions.</li>
      <li>Runs over your Wi-Fi network, subject to a network readiness check. Notifications can also go to smartphones.</li>${engage ? '\n      <li>Vocera Engage filters, routes and escalates alarm and event notifications to the device each clinician chooses, according to your facility’s configuration.</li>' : ''}
    </ul>
    <div class="btn-row" style="margin-top:32px">${btn('{{r}}contact.html?product=' + encodeURIComponent('monitor alarms to Vocera badges'), 'Ask about alarm integration')}${btn('{{r}}vocera.html', 'About Vocera', 'secondary')}</div>
    <p class="notice">Secondary alarm notifications depend on Vocera Engage (with EMDAN) and on your facility’s configuration. Ask us whether they are available for your monitors and your site.</p>
  </div>
</section>`;

/* ---------- Home ---------- */
const SLIDES = [
  { img: 'assets/img/monitors/v-series-range.jpg', attrs: 'width="1400" height="741" srcset="{{r}}assets/img/monitors/v-series-range-w480.jpg 480w, {{r}}assets/img/monitors/v-series-range-w800.jpg 800w, {{r}}assets/img/monitors/v-series-range.jpg 1400w" sizes="(max-width:900px) 380px, 58vw"', kind: 'cut', alt: 'The Mindray BeneVision V Series range of patient monitors: VMAX, V700, V500 and V200', kicker: 'Patient monitoring', title: 'Monitoring that follows the patient, wherever they are in the hospital', text: 'The Mindray BeneVision V Series monitors the patient at the bedside, and the N1 transport monitor goes with them when they move. We install, integrate and support both in New Zealand.', ctas: [['{{r}}monitoring.html', 'Explore monitoring', 'light'], ['{{r}}contact.html', 'Talk to us', 'ghost']] },
  { img: 'assets/img/a9-anaesthesia.jpg', attrs: 'width="1276" height="1600" srcset="{{r}}assets/img/a9-anaesthesia-w480.jpg 480w, {{r}}assets/img/a9-anaesthesia.jpg 1276w" sizes="(max-width:900px) 160px, 400px"', kind: 'cut', alt: 'The Mindray A9 anaesthesia workstation, front view', kicker: 'Anaesthesia', title: 'The Mindray A9 anaesthesia system', text: 'Low-flow tools, integrated monitoring and a familiar workstation layout. We commission the A9 on site and provide clinical education.', ctas: [['{{r}}anaesthesia/mindray-a9.html', 'Explore the A9', 'light']] },
  { img: 'assets/img/journey-ward.webp', pos: 'center 30%', alt: 'Care team communicating with Vocera devices', kicker: 'Vocera', title: 'Vocera clinical communication', text: 'Call a colleague by name, send secondary monitor alarm notifications to the responsible clinician and help reduce unnecessary interruptions. Runs over your Wi-Fi network, subject to a network readiness check.', ctas: [['{{r}}vocera.html', 'Discover Vocera', 'light']] }
];
const carousel = `<section class="hero-car" aria-roledescription="carousel" aria-label="Featured solutions">
  <div class="slides" id="slides">
${SLIDES.map((s, i) => `    <div class="slide${i === 0 ? ' is-active' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${SLIDES.length}"${i === 0 ? '' : ' aria-hidden="true"'}>
      <div class="slide-copy"><div class="in">
        <div class="chs-overline">${s.kicker}</div>
        <${i === 0 ? 'h1' : 'h2'}>${s.title}</${i === 0 ? 'h1' : 'h2'}>
        <p>${s.text}</p>
        <div class="btn-row">${s.ctas.map(([h, t, c]) => btn(h, t, 'lg ' + c)).join('')}</div>
      </div></div>
      <div class="slide-media${s.kind === 'cut' ? ' cut' : ''}"><img src="{{r}}${s.img}" alt="${esc(s.alt)}"${s.attrs ? ' ' + s.attrs : ''}${i === 0 ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" fetchpriority="low" decoding="async"'}${s.pos ? ` style="object-position:${s.pos}"` : ''}></div>
    </div>`).join('\n')}
  </div>
  <div class="car-ctl"><div class="wrap">
${SLIDES.map((s, i) => `    <button class="car-dot" type="button" aria-label="Show slide ${i + 1}: ${esc(s.kicker)}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('\n')}
    <button class="car-btn" type="button" id="car-prev" aria-label="Previous slide">‹</button>
    <button class="car-btn" type="button" id="car-next" aria-label="Next slide">›</button>
  </div></div>
</section>`;

write('index.html', {
  title: SITE,
  titleFull: 'Connected Healthcare Systems NZ | Mindray and Vocera', // the brand first (people search "connected healthcare"), then the brands they look for
  description: 'New Zealand distributor of Mindray patient monitors, anaesthesia machines, ventilators and defibrillators, and Vocera clinical communication. Call 0800 424 797.',
  current: 'home',
  body: `${carousel}
<section class="sec" id="certifications" aria-labelledby="iso-h">
  <div class="wrap">
    <div class="sec-head"><div>
      <div class="chs-overline" style="margin-bottom:16px">Quality and security</div>
      <h2 id="iso-h">Certified to ISO 9001 and ISO 27001</h2>
      <p>The way we supply, install and support equipment is run to two international standards: one for quality management and one for information security.</p>
    </div></div>
    <div class="iso-grid">
${ISO_STANDARDS.map((x) => `      <div class="iso-card">${isoMark(x, '{{r}}')}<div><h3>${x.name}</h3><p>${x.what}</p></div></div>`).join('\n')}
    </div>
  </div>
</section>
<section class="sec" id="nz-support">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <div class="chs-overline" style="margin-bottom:16px">Service, support and education</div>
        <h2>Support after installation</h2>
        <p>Our engineers and clinical educators are based in New Zealand, so training, servicing and parts are handled locally.</p>
      </div>
    </div>
    <div class="three-up">
      <article class="card"><div class="card-body"><h3>Clinical education</h3><p>On-ward sessions, super-user programmes and on-demand modules for the equipment we supply.</p>${arrowLink('{{r}}education.html', 'Browse education')}</div></article>
      <article class="card green"><div class="card-body"><h3>Technical support</h3><p>A 24/7 line to NZ-based biomedical engineers on ${PHONE}, with remote diagnostics and loan equipment while yours is being repaired.</p>${arrowLink('{{r}}contact.html', 'Log a service request')}</div></article>
      <article class="card orange"><div class="card-body"><h3>Lifecycle support</h3><p>Planned maintenance, calibration and end-of-life advice for your equipment.</p>${arrowLink('{{r}}contact.html', 'Ask about service plans')}</div></article>
    </div>
  </div>
</section>
${SHOW_STATS ? `<section class="stats" aria-label="Key figures"><div class="wrap">
  <div><b>25+</b><span>years serving New Zealand hospitals</span></div>
  <div><b>4,000+</b><span>devices supported nationwide</span></div>
  <div><b>24/7</b><span>technical support line</span></div>
  <div><b>100%</b><span>NZ-based clinical educators</span></div>
</div></section>` : ''}
<section class="sec">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <div class="chs-overline" style="margin-bottom:16px">Products and solutions</div>
        <h2>Equipment we supply and support</h2>
        <p>We supply, install and support Mindray and Vocera equipment for hospitals and aged-care providers across New Zealand.</p>
      </div>
      ${btn('{{r}}solutions.html', 'View all solutions', 'secondary')}
    </div>
    <div class="tile-grid">
${[
    tile({ href: '{{r}}monitoring.html', img: 'assets/img/monitors/v-series-range.jpg', alt: 'The Mindray BeneVision V Series range of patient monitors', badge: 'Mindray', title: 'Patient monitoring', text: 'BeneVision V Series, N1, ePM, VS 9, telemetry, central stations and apps' }),
    tile({ href: '{{r}}anaesthesia.html', img: 'assets/img/a9-anaesthesia.jpg', alt: 'Mindray A9 anaesthesia workstation', badge: 'Mindray', title: 'Anaesthesia', text: 'A9, A7, A5 and A3 anaesthesia systems' }),
    tile({ href: '{{r}}ventilation.html', img: 'assets/img/solution-ventilation.jpg', alt: 'The Mindray SV900 and SV700 ventilators', badge: 'Mindray', title: 'Ventilation', text: 'SV900, SV700 and SV300, TV80 and TV50 transport, NB350 neonatal' }),
    ...(SHOW_INFUSION ? [tile({ href: '{{r}}infusion.html', img: 'assets/img/products/benefusion-n.jpg', alt: 'A stack of Mindray BeneFusion n Series infusion pumps and syringe pumps', badge: 'Mindray', title: 'Infusion', text: 'BeneFusion n Series pumps and the BeneFusion MRI Station' })] : []),
    tile({ href: '{{r}}defibrillators.html', img: 'assets/img/products/defib-d1.jpg', alt: 'Mindray BeneHeart D1 Pro AED showing animated guidance on its screen', badge: 'Mindray', title: 'Defibrillators and AEDs', text: 'C series and D1 Pro AEDs, D30, D60 and DX defibrillators' }),
    tile({ href: '{{r}}vocera.html', img: 'assets/img/products/vocera-badges.jpg', alt: 'The Vocera Smartbadge and Sync Badge', badge: 'Vocera', title: 'Voice communication', text: 'Sync Badge, Smartbadge and alarm notifications' }),
    tile({ href: '{{r}}electrocardiography.html', img: 'assets/img/solution-ecg.jpg', alt: 'Mindray BeneHeart R700 electrocardiograph', badge: 'Mindray', title: 'Electrocardiography', text: 'BeneHeart R300 and R700 ECG systems' }),
    tile({ href: '{{r}}surgical.html', img: 'assets/img/hybase-table.jpg', alt: 'Mindray HyBase operating table', badge: 'Mindray', title: 'Surgical', text: 'HyBase operating tables and HyLED surgical lights, including the HyBase V5 and HyLED Q6, and HyLED Q2 and Q1 examination lights' }),
    tile({ href: '{{r}}minimally-invasive-surgery.html', img: 'assets/img/products/hypixel-ux5.jpg', alt: 'Mindray HyPixel UX5 endoscope camera system', badge: 'Mindray', title: 'Minimally invasive surgery', text: 'HyPixel UX7, UX5, UX3 and UX1 camera systems, insufflator and energy platforms' }),
    tile({ href: '{{r}}pendants.html', img: 'assets/img/products/hyport-p30-60b.jpg', alt: 'Mindray HyPort P30 and P60 surgical pendants', badge: 'Mindray', title: 'Pendants', text: 'HyPort P30/P60 theatre pendants and the R80 for intensive care' }),
    tile({ href: '{{r}}radiology.html', img: 'assets/img/products/digieye-350.jpg', alt: 'The Mindray DigiEye 350 digital radiography system', badge: 'Mindray', title: 'Radiology', text: 'DigiEye U Series, 350 and 330 digital radiography, and MobiEye mobile radiography' })
  ].join('\n')}
    </div>
  </div>
</section>
${reelSection()}
${alarmsSection({ band: true })}
<section class="sec">
  <div class="wrap split">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Patient journey</div>
      <h2 class="h-lg">Follow a patient through the hospital</h2>
      <p class="lead">Scroll from the Emergency Department through theatre to recovery, and see which Mindray and Vocera equipment is used at each step.</p>
      ${btn('{{r}}patient-journey.html', 'Follow the journey')}
    </div>
    <img class="fig" src="{{r}}assets/img/journey-theatre.jpg" alt="An anaesthetist at the anaesthesia station while the surgical team operates" loading="lazy">
  </div>
</section>
${SHOW_NEWS ? `<section class="band sec"><div class="wrap split">
  <div>
    <div class="chs-overline" style="margin-bottom:16px">What’s new</div>
    <h2 class="h-lg">News and events</h2>
    <p class="lead">Product releases, education roadshows and conference dates across Aotearoa.</p>
  </div>
  <ul class="news-list">
    <li><span class="when">News | 14-Jul-2026</span>CHS appointed New Zealand distributor for the Mindray SV-Series ventilator range</li>
    <li><span class="when">Event | 02-Jul-2026</span>A9 anaesthesia education roadshow: Auckland, Wellington and Christchurch</li>
    <li><span class="when">Story | 19-Jun-2026</span>Inside a Vocera rollout: reducing interruptions on a 32-bed surgical ward</li>
    <li><span class="when">News | 28-May-2026</span>New Manukau workshop and parts hub shortens turnaround for South Auckland</li>
  </ul>
</div></section>` : ''}
${cassSection()}
<section class="sec">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <div class="chs-overline" style="margin-bottom:16px">About us</div>
        <h2>Connected Healthcare Systems is a 100% New Zealand owned and operated medical technology company.</h2>
      </div>
      <div class="btn-row">${btn('{{r}}about.html', 'About us')}${btn('{{r}}contact.html', 'Contact us', 'secondary')}</div>
    </div>
    <div class="photo-trio">
      <img src="{{r}}assets/img/hero.webp" alt="Clinicians moving through a hospital corridor" loading="lazy">
      <img src="{{r}}assets/img/about-team.jpg" alt="Support specialists working with a hospital team" loading="lazy">
      <img src="{{r}}assets/img/education-nurse.jpg" alt="A clinical educator on the ward" loading="lazy">
    </div>
  </div>
</section>`
});

/* ---------- Patient journey ---------- */
const scenes = fs.readFileSync(path.join(ROOT, 'tools/partials/journey-scenes.html'), 'utf8').replaceAll('href="assets/', 'href="{{r}}assets/');
write('patient-journey.html', {
  title: 'Patient journey',
  description: 'Follow one patient from the Emergency Department through theatre to the post-anaesthetic ward and see which Mindray and Vocera equipment is used at each step.',
  section: 'solutions',
  body: `<section class="band journey-intro">
  <div class="wrap">
    <div class="chs-overline" style="margin-bottom:16px">Patient journey</div>
    <h1 class="display-2">Follow a patient through the hospital</h1>
    <p class="lead" style="margin:0">Scroll to move from the Emergency Department, through theatre, to recovery. At each step you will see which Mindray and Vocera equipment is used.</p>
  </div>
</section>
<section id="journey" class="band" aria-label="Patient journey">
  <div id="stage">
    <div class="rail">
      <nav aria-label="Journey stages">
        <button class="stp" type="button" style="left:0" aria-current="step" aria-label="Emergency Department"><span class="long">Emergency Department</span><span class="short" aria-hidden="true">ED</span></button>
        <button class="stp" type="button" style="left:50%;transform:translateX(-50%)" aria-label="Theatres">Theatres</button>
        <button class="stp" type="button" style="right:0" aria-label="Post-anaesthetic ward"><span class="long">Post-anaesthetic ward</span><span class="short" aria-hidden="true">Ward</span></button>
      </nav>
      <div aria-hidden="true">
        <div class="track"></div><div class="fill"></div>
        <div class="node" style="left:0"><i style="opacity:var(--o1)"></i></div>
        <div class="node" style="left:50%"><i style="opacity:var(--o2)"></i></div>
        <div class="node" style="left:100%"><i style="opacity:var(--o3)"></i></div>
        <div class="marker"></div>
      </div>
    </div>
    <div class="stage-grid">
      <div class="copy">
        <div class="panel" style="opacity:var(--o1)">
          <div class="chs-overline">Stage 1 of 3</div>
          <h2 style="font:var(--type-h1);margin:0 0 12px">Emergency Department</h2>
          <p>A patient arrives and is connected to a BeneVision V700 at the bedside, so the vital signs and alarms are on one large, clear screen.</p>
          <div class="prow"><b>BeneVision V700</b><span>22-inch full-HD touchscreen, up to 13 waveforms, and alarm lights that can be seen from any angle.</span></div>
          <div class="prow"><b>BeneVision N1</b><span>Palm-sized transport monitor that goes with the patient when they move.</span></div>
        </div>
        <div class="panel" style="opacity:var(--o2)" aria-hidden="true">
          <div class="chs-overline">Stage 2 of 3</div>
          <h2 style="font:var(--type-h1);margin:0 0 12px">Theatres</h2>
          <p>In theatre the N1 docks into the Mindray A9 anaesthesia system, so the patient’s monitoring carries on into the case. The operating table, surgical lights and pendants complete the theatre.</p>
          <div class="prow"><b>Mindray A9</b><span>Automatic Controlled Anaesthesia: set a target end-tidal agent concentration and FiO₂, and the system adjusts fresh gas and vaporiser output.</span></div>
          <div class="prow"><b>BeneVision N1</b><span>Docks into the A9, then travels on with the patient afterwards.</span></div>
          <div class="prow"><b>Mindray HyBase</b><span>Operating tables from the Mindray surgical range.</span></div>
          <div class="prow"><b>Mindray HyLED</b><span>HyLED C, HyLED X and HyLED Q6 surgical lights, and HyLED Q2/Q1 examination lights.</span></div>
          <div class="prow"><b>Mindray HyPort</b><span>P30 and P60 pendants that bring power and gas to the theatre.</span></div>
          <div class="prow"><b>Mindray digital operating room</b><span>Centralised information management for the theatre.</span></div>
        </div>
        <div class="panel" style="opacity:var(--o3)" aria-hidden="true">
          <div class="chs-overline">Stage 3 of 3</div>
          <h2 style="font:var(--type-h1);margin:0 0 12px">Post-anaesthetic ward</h2>
          <p>Monitor alarm notifications can also be sent to the badge the clinician is wearing.</p>
          <div class="prow"><b>Vocera Engage and EMDAN</b><span>Secondary alarm notifications, designed to help reduce alarm fatigue.</span></div>
          <div class="prow"><b>Vocera Sync Badge B7000</b><span>Hands-free badge with a colour display, voice commands and a dedicated panic button.</span></div>
          <div class="prow"><b>Vocera Smartbadge V5000</b><span>2.4-inch touchscreen, a dedicated panic button and secure messages with no character limit.</span></div>
        </div>
      </div>
      <div class="illus">
${scenes}
        <div class="credit">Photography: Mindray and Vocera. Readings and alarms are examples.</div>
      </div>
    </div>
  </div>
</section>
<section class="wrap" style="padding:64px var(--gutter) 96px">
  <h2 style="font:var(--type-h1);margin:0 0 12px">See the equipment</h2>
  <p class="lead">Every monitor in the journey has its own page, and the A9 has a full page of its own.</p>
  <div class="btn-row">${btn('{{r}}monitoring.html', 'Patient monitoring')}${btn('{{r}}anaesthesia/mindray-a9.html', 'Mindray A9', 'secondary')}</div>
</section>
<section class="cta-band"><div class="wrap">
  <div><h2>Talk to us about your ward</h2><p>Tell us where your patients move and which equipment they meet on the way. We will show you how it fits together.</p></div>
  <div class="btn-row">${btn('{{r}}contact.html?product=' + encodeURIComponent('equipment for our wards and theatres'), 'Talk to us', 'light lg')}<a class="btn ghost lg" href="tel:0800424797">Call ${PHONE}</a></div>
</div></section>`
});

/* ---------- Solutions ---------- */
const solCard = ({ id, accent = '', badge = 'Mindray', badgeCls = 'purple', img, imgCls = '', imgAlt, title, text, extra = '', href, linkText }) => `<article class="card ${accent}" id="${id}">
  ${img ? `<div class="card-img ${imgCls}"><img src="{{r}}${img}" alt="${esc(imgAlt)}" loading="lazy" sizes="(max-width: 700px) 92vw, 380px"></div>` : `<div class="card-img noimg"><span>${title}</span></div>`}
  <div class="card-body">
    <div>${brandLogo(badge)}</div>
    <h3>${title}</h3>
    <p>${text}</p>
    ${extra}
    ${arrowLink(href, linkText)}
  </div>
</article>`;
write('solutions.html', {
  title: 'Solutions',
  description: 'Mindray patient monitoring, anaesthesia, ventilation, defibrillation, electrocardiography and surgical equipment, and Vocera, supplied across New Zealand.',
  current: 'solutions',
  body: `<section class="sec">
  <div class="wrap">
    <div class="chs-overline" style="margin-bottom:16px">Solutions</div>
    <h1 class="display-2">Equipment we supply across New Zealand</h1>
    <p class="lead" style="max-width:680px;margin-bottom:48px">We are the New Zealand distributor for Mindray Medical, and the representative for Vocera, now part of Stryker.</p>
    <h2 class="sr">Product areas</h2>
    <div class="card-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))">
${[
    solCard({ id: 'monitoring', img: 'assets/img/monitors/v-series-range.jpg', imgAlt: 'The Mindray BeneVision V Series range of patient monitors, including the portrait VMAX', title: 'Patient monitoring', text: 'High acuity: BeneVision V Series (VMAX, V700, V500 and V200, with the wireless MRV Pod) and the N1 transport monitor. Mid acuity: TM80 telemetry and ePM. Vital signs: VS 9, VS-600 and PM-60. Also the mWear wearable monitor, the BeneVision central monitoring system, eGateway integration and the Mobile Viewer and AlarmGUARD apps.', extra: '<p style="font:var(--type-body-sm)">The V Series is the bedside range. The VS 9 and VS-600 belong to the separate Vital Sign range.</p>', href: '{{r}}monitoring.html', linkText: 'See all monitors' }),
    solCard({ id: 'anaesthesia', img: 'assets/img/a9-anaesthesia.jpg', imgAlt: 'Mindray A9 anaesthesia system', title: 'Anaesthesia', text: 'A9, A7, A5 and A3 anaesthesia systems. The A9 adds Automatic Controlled Anaesthesia, which works towards a target end-tidal agent concentration and FiO₂.', href: '{{r}}anaesthesia.html', linkText: 'See anaesthesia systems' }),
    solCard({ id: 'ventilation', img: 'assets/img/solution-ventilation.jpg', imgAlt: 'The Mindray SV900 and SV700 ventilators', title: 'Ventilation', text: 'SV900 and SV700 ventilators with sequential support from invasive and non-invasive ventilation to high-flow oxygen, and tools for asynchrony analysis, weaning and respiratory muscle pressure monitoring. Also the compact SV300, the TV80 and TV50 transport ventilators, and the NB350 neonatal non-invasive ventilator.', href: '{{r}}ventilation.html', linkText: 'See ventilators' }),
    SHOW_INFUSION && solCard({ id: 'infusion', img: 'assets/img/products/benefusion-n.jpg', imgAlt: 'A stack of Mindray BeneFusion n Series infusion pumps and syringe pumps', title: 'Infusion', text: 'The BeneFusion n Series pumps, with a full-touch screen, flexible docking and a built-in drug library, and the BeneFusion MRI Station for the MRI room.', href: '{{r}}infusion.html', linkText: 'See infusion' }),
    solCard({ id: 'defibrillation', img: 'assets/img/products/defib-d1.jpg', imgAlt: 'Mindray BeneHeart D1 Pro AED showing animated guidance on its screen', title: 'Defibrillators and AEDs', text: 'BeneHeart C series and D1 Pro AEDs, and the BeneHeart D30, D60 and DX defibrillators.', href: '{{r}}defibrillators.html', linkText: 'See defibrillators and AEDs' }),
    solCard({ id: 'ecg', img: 'assets/img/solution-ecg.jpg', imgAlt: 'Mindray BeneHeart R700 electrocardiograph', title: 'Electrocardiography', text: 'BeneHeart R300 and R700 from the R Series electrocardiograph range.', href: '{{r}}electrocardiography.html', linkText: 'See electrocardiographs' }),
    solCard({ id: 'surgical', img: 'assets/img/hybase-table.jpg', imgAlt: 'Mindray HyBase operating table', title: 'Surgical', text: 'HyBase operating tables (including the V5 and V3), HyLED C, HyLED X and HyLED Q6 surgical lights, HyLED Q2/Q1 examination lights, and the Mindray digital operating room.', href: '{{r}}surgical.html', linkText: 'See surgical equipment' }),
    solCard({ id: 'minimally-invasive-surgery', img: 'assets/img/products/hypixel-ux5.jpg', imgAlt: 'Mindray HyPixel UX5 endoscope camera system', title: 'Minimally invasive surgery', text: 'The HyPixel UX7, UX5, UX3 and UX1 endoscope camera systems, with 4K, fluorescence and 3D imaging, the HS-50F insufflator, and the UP700 and EP300 energy platforms.', href: '{{r}}minimally-invasive-surgery.html', linkText: 'See minimally invasive surgery' }),
    solCard({ id: 'pendants', img: 'assets/img/products/hyport-p30-60b.jpg', imgAlt: 'Mindray HyPort P30 and P60 surgical pendants', title: 'Pendants', text: 'HyPort P30/P60 surgical pendants for the operating theatre, and the HyPort R80 for intensive care.', href: '{{r}}pendants.html', linkText: 'See pendants' }),
    solCard({ id: 'radiology', img: 'assets/img/products/digieye-350.jpg', imgAlt: 'The Mindray DigiEye 350 digital radiography system', title: 'Radiology', text: 'DigiEye U Series, DigiEye 350 and DigiEye 330 digital radiography systems, and the MobiEye 700 mobile radiography system.', href: '{{r}}radiology.html', linkText: 'See radiology' }),
    solCard({ id: 'vocera', accent: 'green', badge: 'Vocera', badgeCls: 'green', img: 'assets/img/vocera-smart-badge.jpg', imgCls: 'dark cover', imgAlt: 'A clinician wearing a Vocera Smartbadge', title: 'Vocera', text: 'Hands-free clinical communication for hospitals and residential aged care: the Sync Badge and Smartbadge, alarm notifications, clinical communication software and system integration.', href: '{{r}}vocera.html', linkText: 'See Vocera' })
  ].join('\n')}
    </div>
    <p style="margin:48px 0 0;font:var(--type-body-lg)">Looking for a particular product? <a href="{{r}}search.html">Search the site</a> or <a href="{{r}}search.html#a-to-z">browse every product from A to Z</a>.</p>
    <p style="margin:16px 0 0;font:var(--type-body-lg)">Want to see how the equipment works together? <a href="{{r}}patient-journey.html">Follow a patient’s journey</a> from the Emergency Department to recovery.</p>
  </div>
</section>
${cassSection()}`
});

/* ---------- Monitoring hub ---------- */
const overview = PRODUCTS.find((p) => p.slug === 'benevision-v-series');
write('monitoring.html', {
  title: 'Patient monitoring',
  description: 'The Mindray patient monitoring range from Connected Healthcare Systems: BeneVision V Series bedside monitors, the N1 transport monitor, TM80 telemetry, ePM, VS 9, VS-600 and PM-60.',
  section: 'solutions',
  body: `<section class="page-hero show-all">
  <img src="{{r}}assets/img/solution-monitoring.jpg" alt="" aria-hidden="true">
  <div class="shade"></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}index.html">Home</a><span aria-hidden="true">/</span><a href="{{r}}solutions.html">Solutions</a><span aria-hidden="true">/</span><span aria-current="page">Patient monitoring</span></nav>
    <h1>Patient monitoring</h1>
    <p>Mindray bedside, transport, telemetry and vital signs monitors, from the emergency department to the general ward.</p>
  </div>
</section>
<div class="subnav"><div class="wrap" role="navigation" aria-label="On this page">
  <a href="#overview">Overview</a><a href="#range">Product range</a><a href="#central">Central monitoring</a><a href="{{r}}education.html">Education</a><a href="{{r}}support.html">Support</a>
</div></div>
<section class="sec" id="overview">
  <div class="wrap split" style="align-items:start">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Overview</div>
      <h2 class="h-lg">One record as the patient moves</h2>
      <p class="lead" style="max-width:none">The BeneVision platform keeps one record as the patient moves between departments. Transport monitors go with the patient, and the central station shows every bed on the floor.</p>
      <p class="lead" style="max-width:none;margin:0">We scope, install and integrate the system with your PAS and EMR, then train your staff on the wards.</p>
    </div>
    <div class="mini-grid">
      <div class="mini"><h3>Modular by acuity</h3><p>Configure the same platform for ED, theatre, ICU and the ward.</p></div>
      <div class="mini"><h3>Alarms to badges and phones</h3><p>Through Vocera Engage, secondary alarm notifications can reach Vocera badges and smartphones.</p></div>
      <div class="mini"><h3>Integration</h3><p>Connects through eGateway and HL7, with documented cyber-security.</p></div>
      <div class="mini"><h3>Supported locally</h3><p>NZ-held parts, loan units and a 24/7 engineering line.</p></div>
    </div>
  </div>
</section>
<section class="band" id="range" style="padding:72px 0 80px">
  <div class="wrap">
    <div class="sec-head"><div><h2>The range</h2><p>Bedside, transport, telemetry and vital signs monitors, with the central stations and apps that connect them.</p></div></div>
${GROUPS.map((g) => `    <h3 style="font:var(--type-h1);margin:${g.id === 'high' ? '0' : '56px'} 0 8px">${g.title}</h3>
    <p style="max-width:640px;margin:0 0 24px">${g.blurb}</p>
${g.id === 'high' ? `    <div class="card" style="margin-bottom:24px;border-top-color:var(--chs-purple)"><div class="card-body" style="flex-direction:row;flex-wrap:wrap;gap:28px;align-items:center">
      <img src="{{r}}${overview.image}" alt="${esc(overview.imageAlt)}" style="flex:1 1 320px;max-width:520px;border-radius:8px" loading="lazy">
      <div style="flex:1 1 320px"><h3 style="font:var(--type-h2);margin:0 0 10px">BeneVision V Series</h3><p>${esc(overview.summary)}</p>${btn('{{r}}monitoring/benevision-v-series.html', 'About the V Series', 'secondary stretch')}</div>
    </div></div>
` : ''}    <div class="card-grid">
${PRODUCTS.filter((p) => p.group === g.id && !p.hidden).map((p) => productCard(p, '{{r}}')).join('\n')}
    </div>`).join('\n')}
  </div>
</section>
<section class="sec" id="central">
  <div class="wrap split">
    <img class="fig" src="{{r}}assets/img/monitors/benevision-cms.jpg" alt="A BeneVision central monitoring workstation with two screens showing the live vital signs of many beds" loading="lazy">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Central monitoring</div>
      <h2 class="h-lg">See every bed from one screen</h2>
      <p class="lead" style="max-width:none">BeneVision CMS shows charge nurses every bed live, with full disclosure, remote review and mobile viewers for clinicians away from the desk.</p>
      <ul class="feat-list">
        <li>Full disclosure and retrospective review</li>
        <li>Remote and mobile viewers</li>
        <li>Alarm statistics and reporting</li>
      </ul>
      <p style="margin:24px 0 0">${btn('{{r}}monitoring/benevision-cms.html', 'See BeneVision CMS', 'secondary')}</p>
    </div>
  </div>
</section>
${alarmsSection({ band: true })}
<section class="band" style="padding:48px 0">
  <div class="wrap" style="display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap">
    <div><h2 style="font:var(--type-h2);margin:0 0 6px">See the monitors at work</h2><p style="margin:0;max-width:560px">Follow one patient from the Emergency Department, through theatre, to recovery.</p></div>
    ${btn('{{r}}patient-journey.html', 'Follow a patient’s journey', 'secondary')}
  </div>
</section>
${cassNote('monitoring')}
<section class="cta-band"><div class="wrap">
  <div><h2>Want to see a monitor on your ward?</h2><p>We’ll bring a demo unit, run a session with your team and scope the integration.</p></div>
  <div class="btn-row">${btn('{{r}}contact.html?product=a%20monitor%20demonstration', 'Request a demo', 'light lg')}</div>
</div></section>`
});

/* ---------- Monitor pages ---------- */
const PLATFORM = [
  ['Ultra-HD display', 'VMAX has a 4K UHD capacitive screen (3840 × 2400) with a maximised screen-to-body ratio and only 12 mm bezels.'],
  ['Adjustable tilt angle', 'V700 and V500 offer 10° of screen angle adjustment, for the best view and comfort at the bedside.'],
  ['360° visible alarm lights', 'When a critical alarm is triggered, the alarm light can be seen from any angle.'],
  ['Intuitive interaction', 'Change the waveform layout, move the quick keys and adjust waveform amplitude directly on screen.'],
  ['Smart voice control', 'Frequent monitoring tasks can be completed hands-free with simple voice commands.'],
  ['Bedside wireless ecosystem', 'Bluetooth 5.0, NFC and Wi-Fi 6 for flexible, reliable connectivity, including real-time transmission of high-definition echo images.'],
  ['Wireless secondary screen', 'The V Series is compatible with a wireless extended display, a secondary screen that frees up the field of vision and suits the different ways clinical roles observe the patient.'],
  ['Ultrasound integration', 'Cast TE Air (i3P) handheld ultrasound images to the monitor, review them later through U-View on the central station, and see ultrasound haemodynamic parameters aligned with vital signs in HemoSight.'],
  ['Configuration profiles', 'Save default values, screen layout and system configuration for different clinical scenarios, and load them with a tap.']
];
/* Shared V Series detail, from the BeneVision V Series brochure and the VMAX and V700/V500/V200 datasheets (April–May 2025). */
const PARAMS = [
  ['Circulatory system', 'ECG with arrhythmia, ST and QT analysis (3/5/6/12-lead, with automatic lead recognition), SpO₂ (Mindray, Masimo or Nellcor), NIBP, up to 8 IBP channels, up to 8 temperature channels, cardiac output (C.O.), PiCCO, FloTrac, ICG, ICP, rSO₂ and CPR quality (CQI).'],
  ['Respiratory system', 'Respiratory rate, CO₂ (Microstream, mainstream and sidestream), anaesthetic gases (AG), respiratory mechanics (RM) with VCO₂, and energy expenditure (EE) with respiratory quotient (RQ).'],
  ['Nervous system', 'EEG and aEEG, BIS and BISx4, neuromuscular transmission (NMT) and the Analgesia Nociception Index (ANI).']
];
const CAAS = [
  ['SepsisSight', 'Brings together the signs of sepsis for earlier recognition.'],
  ['HemoSight', 'Aligns ultrasound haemodynamic parameters with the monitor’s vital signs for display, review and storage.'],
  ['NeuroSight', 'Neurological monitoring information in one view.'],
  ['BoA Dashboard', 'A dashboard of the balance of anaesthesia.'],
  ['And more', 'ST Graphic, EWS, GCS, ECG 24h summary, Pace View, InfusionView, AF summary, and a CPR dashboard in Resus mode.']
];
const STORAGE = [
  ['Trends', '168 hours at 1-minute resolution'],
  ['Full disclosure', '72 hours, including 12-channel ECG, 8-channel IBP, 1-channel CO₂ and 2-channel RM waveforms'],
  ['Events', '6,000 events including alarms, 3,000 arrhythmia events and 1,000 NIBP sets'],
  ['Review', 'ST review for 120 hours, EEG waveforms for 48 hours, and OxyCRG for 24 hours']
];

/* One spec table on every monitor. Figures come only from the product data, and a row appears only when there is a figure. */
const SPEC_ROWS = ['Display', 'Waveforms', 'Size', 'Weight', 'Screen angle', 'Battery', 'Wireless', 'Alarm lights'];
const ALIASES = { Battery: ['Battery', 'Power'] };
const FAMILY_DEFAULTS = { Wireless: 'Bluetooth 5.0, NFC and Wi-Fi 6', 'Alarm lights': '360° visible' }; // stated for the whole V Series
const specValue = (p, key) => {
  const names = ALIASES[key] || [key];
  const hit = p.glance.find(([k]) => names.includes(k));
  if (hit) return hit[1];
  return p.platform && FAMILY_DEFAULTS[key] ? FAMILY_DEFAULTS[key] : null;
};
const specTable = (p) => {
  const aliased = Object.values(ALIASES).flat();
  const extra = p.glance.filter(([k]) => !SPEC_ROWS.includes(k) && !aliased.includes(k) && k !== 'Models');
  const rows = [...SPEC_ROWS.filter((k) => specValue(p, k)).map((k) => [k, specValue(p, k)]), ...extra];
  return `<table class="spec-table compact">
          <caption class="sr">${esc(p.name)} specifications</caption>
          <tbody>
${rows.map(([k, v]) => `            <tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('\n')}
          </tbody>
        </table>`;
};
const compareTable = (list) => `<div class="cmp-wrap" tabindex="0" role="region" aria-label="Comparison table"><table class="cmp">
      <caption class="sr">Comparison of the BeneVision V Series monitors and the N1 transport monitor</caption>
      <thead><tr><th scope="col">Feature</th>${list.map((o) => `<th scope="col"><a href="{{r}}monitoring/${o.slug}.html" style="color:#fff;text-decoration:underline">${esc(o.name.replace('BeneVision ', ''))}</a></th>`).join('')}</tr></thead>
      <tbody>
${SPEC_ROWS.map((k) => `        <tr><th scope="row">${k}</th>${list.map((o) => `<td>${specValue(o, k) ? esc(specValue(o, k)) : '–'}</td>`).join('')}</tr>`).join('\n')}
      </tbody>
    </table></div>`;

/* Shown on every product page. There are no downloads: visitors ask us, and the enquiry form starts with the product and the question filled in.
   The support points repeat what the About page says. Have CHS confirm they are current. */
const detailHref = (what) => `{{r}}contact.html?product=${encodeURIComponent(what)}`;
/* The education programme that covers a product, so a visitor who has just read about it can find the training. */
const TRAINING = [
  [/\bA9\b/, 'mindray-a9', 'Mindray A9 Anaesthesia System'],
  [/\bVS[ -]?9\b/, 'mindray-vs9', 'Mindray VS 9'],
  [/\bD30\b|\bD60\b/, 'mindray-d30-d60', 'Mindray D30/D60 Defibrillator'],
  [/BeneHeart (C|D1)|\bAED\b/, 'mindray-aed', 'Mindray AED'],
  [/\bSV\d|\bTV\d|\bNB\d|ventilator/i, 'mindray-ventilator', 'Mindray Ventilator'],
  [/\bR300\b|\bR700\b|ECG/, 'mindray-ecg', 'Mindray ECG'],
  [/Vocera|Badge/i, 'vocera', 'Vocera'],
  [/BeneVision|\bTM80\b|\bePM\b|\bPM-60\b|mWear|eGateway|AlarmGUARD|Mobile Viewer/, 'patient-monitoring', 'Mindray Patient Monitoring']
];
const trainingLink = (name) => {
  const t = TRAINING.find(([re]) => re.test(name));
  return t ? `<p style="margin:12px 0 0">${arrowLink(`{{r}}education/${t[1]}.html`, 'Training for the ' + esc(name) + ': the ' + t[2] + ' education programme →')}</p>` : '';
};
const moreDetail = (name, cls = 'band') => `<section class="${cls}" style="padding:64px 0 72px" id="more-detail">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 24px">Supported in New Zealand</h2>
    <div class="mini-grid">
      <div class="mini"><h3>Local engineers</h3><p>Engineers across both islands, and a 24/7 line to New Zealand-based biomedical engineers.</p></div>
      <div class="mini"><h3>Parts and loan equipment</h3><p>New Zealand parts stock, with remote diagnostics and loan equipment while yours is being repaired.</p></div>
      <div class="mini"><h3>Service agreements</h3><p>Planned maintenance and calibration, with agreements of up to ten years.</p></div>
      <div class="mini"><h3>Certified</h3><p>ISO 9001 and ISO 27001, so quality and information security are audited.</p></div>
    </div>
    <p style="margin:20px 0 0">${arrowLink(detailHref('service plans for the ' + name), 'Ask about service plans for the ' + esc(name) + ' →')}  <a class="tap" href="{{r}}support.html" style="margin-left:20px">Service and support</a></p>${trainingLink(name)}
  </div>
</section>`;


/* Previous and next links at the foot of a product page. */
const prevNext = (list, i, urlOf, label) => {
  const link = (o, cls, dir) => o ? `<a class="pn ${cls}" href="${urlOf(o)}"><span>${dir}</span><b>${esc(o.name)}</b></a>` : '<span></span>';
  if (list.length < 2) return '';
  return `<nav class="prevnext" aria-label="${label}"><div class="wrap">${link(list[i - 1], 'prev', '← Previous')}${link(list[i + 1], 'next', 'Next →')}</div></nav>`;
};

for (const p of PRODUCTS) {
  const group = GROUPS.find((g) => g.id === p.group);
  const related = PRODUCTS.filter((o) => o.group === p.group && o.slug !== p.slug && !o.hidden);
  const isFamily = p.slug === 'benevision-v-series';
  const imgBox = `prod-photo ${p.imageFit || ''}`;
  const models = PRODUCTS.filter((o) => o.replaces);
  const order = PRODUCTS.filter((o) => !o.hidden);
  const enquiryHref = `{{r}}contact.html?product=${encodeURIComponent(p.name)}`;
  write(`monitoring/${p.slug}.html`, {
    sticky: { href: enquiryHref, label: 'Ask about the ' + p.name.replace('BeneVision ', '') },
    schema: { name: p.name, description: p.summary, brand: 'Mindray', image: p.image },
    title: p.slug === 'benevision-mrv-pod' ? `${p.name}: wireless pod for the V Series` : p.group === 'connected' ? (p.slug === 'mwear' ? 'mWear wearable patient monitor' : p.name) : ['pm60', 'bp10', 'vs600', 'vs9'].includes(p.slug) ? ({ pm60: 'PM-60 pulse oximeter', bp10: 'BP10 blood pressure module', vs600: 'VS-600 vital signs monitor', vs9: 'VS 9 vital signs monitor' })[p.slug] : `${p.name} patient monitor`,
    description: `${p.name}: ${p.summary}`,
    image: p.image,
    section: 'solutions',
    body: `<section class="band" style="padding:40px 0 72px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}solutions.html">Solutions</a><span aria-hidden="true">/</span><a href="{{r}}monitoring.html">Patient monitoring</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span></nav>
    <div class="prod-hero">
      <div>
        <div class="chs-overline" style="margin-bottom:14px">Mindray · ${group.title}</div>
        <h1 class="display-2" style="margin-bottom:16px">${esc(p.name)}</h1>
        <p class="lead">${esc(p.summary)}</p>
        ${p.replaces ? `<p style="font:var(--type-body-sm);margin:-12px 0 24px">The V Series is Mindray’s current high-acuity bedside range, building on the BeneVision N Series design. Ask us about upgrade paths from the ${esc(p.replaces)}.</p>` : ''}
        <div class="btn-row">${btn(`{{r}}contact.html?product=${encodeURIComponent(p.name)}`, 'Ask about the ' + esc(p.name.replace('BeneVision ', '')))}</div>
      </div>
      <div><div class="${imgBox}"><img src="{{r}}${p.image}" alt="${esc(p.imageAlt)}"></div></div>
    </div>
  </div>
</section>
${isFamily ? `<section class="sec" style="padding-bottom:48px"><div class="wrap">
  <h2 style="font:var(--type-h1);margin:0 0 8px">Choose your size</h2>
  <p style="max-width:640px;margin:0 0 24px">Four bedside monitors share one interface, one set of alarm lights and one connectivity platform.</p>
  <div class="card-grid">
${models.map((o) => productCard(o, '{{r}}')).join('\n')}
  </div>
</div></section>
<section class="band" id="compare" style="padding:64px 0 72px"><div class="wrap">
  <h2 style="font:var(--type-h1);margin:0 0 8px">Compare the models</h2>
  <p style="max-width:640px;margin:0 0 24px">The same rows for every monitor. A dash means we do not yet list a figure: ask us and we will give you the specification for the configuration supplied in New Zealand.</p>
  ${compareTable([...models, PRODUCTS.find((o) => o.slug === 'benevision-n1')])}
</div></section>` : ''}
<section class="sec" style="padding-bottom:72px">
  <div class="wrap prod-cols">
    <div>
      ${p.features.length ? `<h2 style="font:var(--type-h1);margin:0 0 16px">Key features</h2>
${featureList(p.features)}` : ''}
      <p style="font:var(--type-body-sm);margin-top:20px">${noteText(p)}</p>
      ${p.figures ? `<div class="fig-row">
${p.figures.map(([src, alt, cap]) => `        <figure><img src="{{r}}${src}" alt="${esc(alt)}" loading="lazy" sizes="(max-width: 700px) 92vw, 480px"><figcaption>${cap}</figcaption></figure>`).join('\n')}
      </div>` : ''}
      ${p.journey ? `<p style="margin-top:20px">See it at work: <a href="{{r}}patient-journey.html">follow a patient’s journey</a>.</p>` : ''}
    </div>
    <aside>
      <div class="card" style="margin-bottom:24px"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">Specifications</h2>
        ${specTable(p)}
      </div></div>
      <div class="card green"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">Request the brochure</h2>
        <p style="margin:0">Ask for the brochure and the full specification for the configuration supplied in New Zealand. We will start your message for you.</p>
        ${arrowLink(enquiryHref.replace(encodeURIComponent(p.name), encodeURIComponent('brochure for the ' + p.name)), 'Request the brochure →')}
      </div></div>
    </aside>
  </div>
</section>
${p.platform ? `<section class="band" style="padding:72px 0">
  <div class="wrap">
    <div class="chs-overline" style="margin-bottom:12px">Across the V Series</div>
    <h2 class="h-lg" style="font:var(--type-display-2)">What every V Series monitor has</h2>
    <p class="lead">Every V Series monitor shares these capabilities. Features and availability can vary by model, contact us for more information.</p>
    <div class="mini-grid">
${PLATFORM.map(([t, d]) => `      <div class="mini"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
    </div>
    <div class="fig-row" style="margin-top:32px;grid-template-columns:1fr">
      <figure><img src="{{r}}assets/img/monitors/v-series-ecosystem.jpg" alt="The BeneVision V Series monitors in a row, with their parameter modules, the MRV Pod and the N1 transport monitor" loading="lazy" sizes="(max-width: 700px) 92vw, 1100px"><figcaption>A scalable wireless ecosystem for critical care: the V Series monitors with their modules, the MRV Pod and the N1 transport monitor.</figcaption></figure>
    </div>
  </div>
</section>
<section class="sec" style="padding:64px 0 72px">
  <div class="wrap">
    <div class="chs-overline" style="margin-bottom:12px">Parameters</div>
    <h2 class="h-lg">Comprehensive parameter monitoring</h2>
    <p class="lead">Parameter monitoring across the major physiological systems. The modules and accessories are fully compatible with BeneVision N Series monitors.</p>
    <div class="mini-grid">
${PARAMS.map(([t, d]) => `      <div class="mini"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
    </div>
  </div>
</section>
<section class="band" style="padding:64px 0 72px">
  <div class="wrap split" style="align-items:start">
    <div>
      <div class="chs-overline" style="margin-bottom:12px">iAlarm</div>
      <h2 class="h-lg">Earlier warning with iAlarm</h2>
      <p class="lead" style="max-width:none">Guided by expert consensus, clinical guidelines and quality control standards, the iAlarm system uses distinctive alerts to highlight potential patient deterioration, so clinicians can act early.</p>
      <ul class="feat-list">
        <li>System-specific insights into abnormal conditions.</li>
        <li>Pre-configured with 14 combined alarms across the circulatory, respiratory, ECG, neurological and infectious domains.</li>
        <li>Customisable alarm settings for clinical flexibility, with alarm limit recommendations and the AlarmSight infographic alarm indicator.</li>
      </ul>
    </div>
    <div>
      <div class="chs-overline" style="margin-bottom:12px">Clinical assistive applications</div>
      <p style="margin:0 0 16px">Combining extensive vital signs data with clinical expertise and Mindray’s analytics, each application targets a workflow challenge in a particular department.</p>
      <div class="mini-grid" style="grid-template-columns:1fr">
${CAAS.map(([t, d]) => `        <div class="mini"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
      </div>
    </div>
  </div>
</section>
<section class="sec" style="padding:64px 0 72px">
  <div class="wrap">
    <div class="chs-overline" style="margin-bottom:12px">Data and records</div>
    <h2 class="h-lg">Review the patient’s story at the bedside</h2>
    <p class="lead">Each monitor stores trends, events and full disclosure waveforms for review at the bedside. There is also support for barcode scanners (1D and 2D), keyboard and mouse, a remote control and network printers.</p>
    <div class="mini-grid">
${STORAGE.map(([t, d]) => `      <div class="mini"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
    </div>
  </div>
</section>
<section class="band" style="padding:56px 0">
  <div class="wrap" style="display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap">
    <div style="flex:1 1 420px">
      <div class="chs-overline" style="margin-bottom:12px">MRV Pod</div>
      <h2 class="h-lg" style="margin:0 0 10px">Cable-lite monitoring with the MRV Pod</h2>
      <p style="margin:0;max-width:640px">${isFamily ? 'Every V Series monitor works with' : `The ${esc(p.name.replace('BeneVision ', ''))} works with`} the wireless MRV Pod, a full-parameter pod that cuts bedside cable length by 40% and keeps monitoring going through transport and CT.</p>
    </div>
    ${btn('{{r}}monitoring/benevision-mrv-pod.html', 'About the MRV Pod', 'secondary')}
  </div>
</section>
<section class="sec" style="padding:64px 0 72px">
  <div class="wrap split" style="align-items:start">
    <div>
      <div class="chs-overline" style="margin-bottom:12px">Integration</div>
      <h2 class="h-lg">Connecting to hospital systems</h2>
      <p class="lead" style="max-width:none;margin:0">The monitoring network with the BeneVision central station adapts to your existing hospital systems.</p>
    </div>
    <ul class="feat-list">
      <li>Supports DNS and DHCP, and scales to large networks of up to 3,000 beds.</li>
      <li>Integrates with EMR, CIS and HIS through the eGateway or built-in HL7 protocols.</li>
      <li>Multi-layered data security, from access control to encrypted transmission and data integrity.</li>
    </ul>
  </div>
</section>` : ''}
${p.slug === 'benevision-mrv-pod' ? `<section class="sec" style="padding:64px 0 72px">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 8px">Works with</h2>
    <p style="max-width:640px;margin:0 0 24px">The MRV Pod pairs with the V Series bedside monitors, and with the N1 transport monitor for transport and CT.</p>
    <div class="card-grid">
${[...models, PRODUCTS.find((o) => o.slug === 'benevision-n1')].map((o) => productCard(o, '{{r}}')).join('\n')}
    </div>
  </div>
</section>` : ''}
${moreDetail(p.name, p.platform ? '' : 'band')}
${related.length && p.slug !== 'benevision-mrv-pod' ? `<section class="${p.platform ? 'band' : ''}" style="padding:64px 0 80px">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 24px">Also in ${group.id === 'connected' ? '' : 'the '}${group.title.toLowerCase()}</h2>
    <div class="card-grid">
${related.map((o) => productCard(o, '{{r}}')).join('\n')}
    </div>
  </div>
</section>` : ''}
${isFamily ? prevNext([{ name: 'All monitors', slug: '' }, order[0]], 1, (o) => o.slug ? '{{r}}monitoring/' + o.slug + '.html' : '{{r}}monitoring.html', 'More monitors') : prevNext(order, order.findIndex((o) => o.slug === p.slug), (o) => '{{r}}monitoring/' + o.slug + '.html', 'More monitors')}
<section class="wrap" style="padding:64px var(--gutter) 88px">
  <h2 style="font:var(--type-h1);margin:0 0 12px">Talk to our team</h2>
  <p class="lead">Tell us about your ward or theatre and we will recommend the right monitor, and arrange a demonstration.</p>
  <div class="btn-row">${btn(`{{r}}contact.html?product=${encodeURIComponent(p.name)}`, 'Send an enquiry')}<a class="btn secondary" href="tel:0800424797">Call ${PHONE}</a></div>
</section>`
  });
}

/* ---------- Anaesthesia: Mindray A9 ---------- */
const A9_PRODUCT = 'Mindray A9 anaesthesia system';
write('anaesthesia/mindray-a9.html', {
  title: 'Mindray A9 anaesthesia system',
  image: 'assets/img/a9-anaesthesia.jpg',
  sticky: { href: `{{r}}contact.html?product=${encodeURIComponent(A9_PRODUCT)}`, label: 'Request an A9 demonstration' },
  schema: { name: 'Mindray A9 anaesthesia system', description: 'Classic workstation layout, electronic vaporisers, ICU-level ventilation and Automatic Controlled Anaesthesia.', brand: 'Mindray', image: 'assets/img/a9-anaesthesia.jpg' },
  description: 'The Mindray A9 anaesthesia system: classic workstation layout, electronic vaporisers, ICU-level ventilation, Automatic Controlled Anaesthesia and integrated high flow nasal cannula.',
  section: 'solutions',
  body: `<section class="band" style="padding:40px 0 72px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}index.html">Home</a><span aria-hidden="true">/</span><a href="{{r}}solutions.html">Solutions</a><span aria-hidden="true">/</span><a href="{{r}}anaesthesia.html">Anaesthesia</a><span aria-hidden="true">/</span><span aria-current="page">A9</span></nav>
    <div class="prod-hero">
      <div>
        <div class="chs-overline" style="margin-bottom:14px">Mindray anaesthesia</div>
        <h1 class="display-2" style="margin-bottom:16px">A9 Anaesthesia System</h1>
        <p class="lead">All-round safety. The A9 keeps the traditional anaesthesia workstation layout and adds electronic vaporisers, ICU-level ventilation and automation to reduce routine tasks during a case.</p>
        <div class="btn-row">${btn(`{{r}}contact.html?product=${encodeURIComponent(A9_PRODUCT)}`, 'Request a demonstration')}${btn('#specifications', 'Specifications', 'secondary')}</div>
      </div>
      <div class="prod-photo"><img src="{{r}}assets/img/a9-anaesthesia.jpg" alt="Mindray A9 anaesthesia workstation"></div>
    </div>
  </div>
</section>
<div class="subnav"><div class="wrap" role="navigation" aria-label="On this page">
  <a href="#overview">Overview</a><a href="#ventilation">Ventilation</a><a href="#safety">Safety and automation</a><a href="#sustainability">Sustainability</a><a href="#integration">Integration</a><a href="#specifications">Specifications</a>
</div></div>
<section class="keystrip" aria-label="Key figures"><div class="wrap">
  <div><b>18.5″</b><span>Capacitive touchscreen, rotating for a 360° angle of view</span></div>
  <div><b>3.5 min</b><span>Full automatic system check before the list starts</span></div>
  <div><b>Up to 30 min</b><span>Safe apnoeic oxygenation with HFNC, as cited by Mindray from published studies</span></div>
  <div><b>5 mL</b><span>Lowest tidal volume setting: from adults to neonates</span></div>
</div></section>
<section class="sec" id="overview">
  <div class="wrap split">
    <img class="fig" src="{{r}}assets/img/a9-controls.jpg" alt="The A9’s two screens, the anaesthesia control panel and the vaporisers, from the front" loading="lazy">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Overview</div>
      <h2 class="h-lg">Layout and controls</h2>
      <p class="lead" style="max-width:none">The A9 keeps the controls anaesthetists are used to, with newer technology behind them.</p>
      <ol class="numlist">
        <li>18.5-inch capacitive touchscreen with flexible 360° rotation</li>
        <li>Electronic flowmeter with traditional, easy-to-use knobs and multiple setting methods</li>
        <li>Precise electronic vaporisers, in the familiar position</li>
        <li>System administrator screen for at-a-glance status and fast troubleshooting</li>
        <li>Integrated breathing circuit in a classic panel design</li>
      </ol>
    </div>
  </div>
</section>
<section class="band sec" id="ventilation">
  <div class="wrap">
    <div class="sec-head"><div>
      <div class="chs-overline" style="margin-bottom:16px">Ventilation</div>
      <h2>ICU-level ventilation</h2>
      <p>The volume exchanger (VE) replaces a conventional bellows for ICU-level ventilation, with tidal volumes down to 5 mL for neonatal through to adult patients.</p>
    </div></div>
    <div class="three-up">
      <article class="card"><div class="card-body"><h3>Volume exchanger</h3><p>Tidal volumes down to 5 mL, for neonatal and paediatric cases.</p></div></article>
      <article class="card green"><div class="card-body"><h3>Full mode set</h3><p>VCV, PCV, PCV-VG, SIMV and CPAP/PS as standard, with APRV optional.</p></div></article>
      <article class="card orange"><div class="card-body"><h3>Lung-protection toolkit</h3><p>Integrated tools for protective ventilation, intended to reduce post-operative pulmonary complications.</p></div></article>
    </div>
  </div>
</section>
<section class="sec" id="volume-exchanger">
  <div class="wrap split" style="align-items:start">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Volume exchanger</div>
      <h2 class="h-lg">The volume exchanger and small patients</h2>
      <p class="lead" style="max-width:none">In a neonate or small child the tidal volume is only a few millilitres, and the flows are so low that a conventional bellows barely seems to move. At that scale you cannot judge ventilation by watching the bellows.</p>
      <p class="lead" style="max-width:none;margin:0">The volume exchanger does not depend on a visible bellows movement, so ventilation stays precise down to the smallest tidal volumes.</p>
    </div>
    <div>
    <img class="fig" src="{{r}}assets/img/a9-volume-exchanger.jpg" alt="The Mindray A9 volume exchanger module" style="margin-bottom:20px" loading="lazy">
    <div class="mini-grid" style="grid-template-columns:1fr">
      <div class="mini"><h3>Precise at the smallest volumes</h3><p>Tidal volumes from 5 mL, delivered precisely.</p></div>
      <div class="mini"><h3>No bellows to watch</h3><p>The VE is an alternative to a conventional bellows, so ventilation does not depend on a bellows visibly moving. An intuitive VE indicator shows the breathing instead.</p></div>
      <div class="mini"><h3>Adults to neonates</h3><p>The same machine and breathing system are used from adults to neonates.</p></div>
      <div class="mini"><h3>No moving components</h3><p>Less risk of malfunction and a longer service life.</p></div>
    </div>
    </div>
  </div>
</section>
${videoBand(VID.a9ve, 'video-volume-exchanger')}
<section class="sec">
  <div class="wrap split">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">High flow nasal cannula</div>
      <h2 class="h-lg">Integrated HFNC for induction</h2>
      <p class="lead" style="max-width:none">Published studies cite up to 30 minutes of safe apnoeic oxygenation with HFNC, and the A9 has HFNC built in for induction. This makes intubation easier for patients with poor oxygen saturation, such as bariatric, paediatric and critically ill patients, or those with a known difficult airway.</p>
      <p class="lead" style="max-width:none;margin:0">It is built into the A9, so no separate device is needed.</p>
    </div>
    <img class="fig" src="{{r}}assets/img/a9-hfnc.jpg" alt="The A9 high flow nasal cannula panel, with total flow and O₂ controls, during induction" loading="lazy">
  </div>
</section>
<section class="band sec" id="safety">
  <div class="wrap">
    <div class="sec-head"><div>
      <div class="chs-overline" style="margin-bottom:16px">Safety and automation</div>
      <h2>Automation</h2>
      <p>The A9 automates routine tasks.</p>
    </div></div>
    <div class="mini-grid">
      <div class="mini"><h3>Automatic Controlled Anaesthesia</h3><p>ACA automatically adjusts fresh gas and vaporiser output to reach the preset target end-tidal agent and inspiratory oxygen concentration.</p></div>
      <div class="mini"><h3>3.5-minute system check</h3><p>The system checks every part automatically and shows graphic guidance for correcting errors. Checks can be scheduled in advance.</p></div>
      <div class="mini"><h3>Ten configuration profiles</h3><p>Default values, screen layout and system configuration are saved for each scenario and loaded with a tap.</p></div>
      <div class="mini"><h3>Agent monitoring</h3><p>Electronic vaporisers alert clinicians as agent runs low, and wash out the circuit at a preset high flow rate to speed recovery.</p></div>
    </div>
  </div>
</section>
<section class="sec" id="sustainability">
  <div class="wrap">
    <div class="sec-head"><div>
      <div class="chs-overline" style="margin-bottom:16px">Sustainability</div>
      <h2>Reducing agent use</h2>
      <p>The A9’s gas reduction tools reduce agent use, with benefits for the environment, theatre staff and the budget.</p>
    </div></div>
    <div class="mini-grid">
      <div class="mini"><h3>Optimizer</h3><p>Guides the case toward low-flow anaesthesia without constant manual adjustment.</p></div>
      <div class="mini"><h3>Flow Pause</h3><p>Halts fresh gas flow during interruptions so agent is not vented needlessly.</p></div>
      <div class="mini"><h3>e-AGSS</h3><p>Monitors the scavenging flow rate, indicates abnormalities, and switches off in standby to save energy.</p></div>
      <div class="mini"><h3>Agent Usage</h3><p>Per-case consumption reporting, so the department can see where agent goes.</p></div>
    </div>
  </div>
</section>
<section class="band sec" id="integration">
  <div class="wrap split">
    <img class="fig" src="{{r}}assets/img/journey-theatre.jpg" alt="An anaesthetist at the A9 while the surgical team operates" loading="lazy">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Integration</div>
      <h2 class="h-lg">Connecting the A9 to other systems</h2>
      <p class="lead" style="max-width:none">Flexible integration lets the A9 work alongside patient monitors, infusion pumps and hospital information systems, so anaesthetic data reaches the record without transcription.</p>
      <p class="lead" style="max-width:none;margin:0">We scope the integration with your IT and clinical teams before delivery, commission the A9 on site and support you through go-live.</p>
      <p style="margin:16px 0 0"><a href="{{r}}patient-journey.html">See the A9 in a patient’s journey</a>, from the Emergency Department to recovery.</p>
    </div>
  </div>
</section>
<section class="sec" id="specifications">
  <div class="wrap" style="max-width:900px">
    <h2 class="h-lg" style="font:var(--type-display-2);margin:0 0 24px">Specifications</h2>
    <table class="spec-table">
      <caption class="sr">Mindray A9 specifications</caption>
      <tbody>
        <tr><th scope="row">Display</th><td>18.5″ capacitive touchscreen, 360° rotation</td></tr>
        <tr><th scope="row">Ventilation modes</th><td>VCV, PCV, PCV-VG, SIMV, CPAP/PS (APRV optional)</td></tr>
        <tr><th scope="row">Tidal volume</th><td>From 5 mL</td></tr>
        <tr><th scope="row">Breathing system</th><td>Volume exchanger (VE), integrated circuit</td></tr>
        <tr><th scope="row">Vaporisers</th><td>Electronic, classic position</td></tr>
        <tr><th scope="row">Oxygen therapy</th><td>Integrated high flow nasal cannula</td></tr>
        <tr><th scope="row">Flow control</th><td>Electronic flowmeter with mechanical knobs</td></tr>
        <tr><th scope="row">System check</th><td>Automatic, 3.5 minutes, schedulable</td></tr>
      </tbody>
    </table>
    <p style="margin-top:16px;font:var(--type-body-sm)">Features and availability can vary by model, contact us for more information.</p>
  </div>
</section>
${moreDetail('Mindray A9', 'band')}
<section class="sec">
  <div class="wrap">
    <div class="sec-head"><h2 style="font:var(--type-h1);margin:0">Related products</h2>${btn('{{r}}solutions.html', 'All solutions', 'secondary')}</div>
    <div class="tile-grid">
${[
    tile({ href: '{{r}}monitoring/benevision-n1.html', img: 'assets/img/monitors/n1.png', alt: 'BeneVision N1 patient monitor', badge: 'Mindray', title: 'BeneVision N1', text: 'Docks into the A9, so monitoring carries on into the case.' }),
    tile({ href: '{{r}}ventilation/sv900-sv700.html', img: 'assets/img/solution-ventilation.jpg', alt: 'The Mindray SV900 and SV700 ventilators', badge: 'Mindray', title: 'SV900 ventilator', text: 'Critical care ventilation for the patient after theatre.' }),
    tile({ href: '{{r}}surgical/hybase-v.html', img: 'assets/img/hybase-table.jpg', alt: 'Mindray HyBase operating table', badge: 'Mindray', title: 'HyBase tables', text: 'Operating tables built for the same theatre workflow.' })
  ].join('\n')}
    </div>
  </div>
</section>
<section class="cta-band"><div class="wrap">
  <div><h2>See the A9 in your theatre</h2><p>We will arrange a hands-on session with your anaesthetic team and scope installation and integration with your IT group.</p></div>
  <div class="btn-row">${btn(`{{r}}contact.html?product=${encodeURIComponent(A9_PRODUCT)}`, 'Request a demonstration', 'light lg')}${btn('{{r}}contact.html', 'Talk to our team', 'ghost lg')}</div>
</div></section>`
});

/* ---------- Education ---------- */
write('education.html', {
  title: 'Education',
  description: 'Eight education programmes covering the Mindray and Vocera range, from anaesthesia and monitoring to defibrillation and clinical communication.',
  current: 'education',
  body: `<section class="band sec" style="padding:88px 0">
  <div class="wrap">
    <div class="chs-overline" style="margin-bottom:16px">Education</div>
    <h1 class="display-2">Education for the equipment we supply</h1>
    <img class="banner-img" src="{{r}}assets/img/education-nurse.jpg" alt="A smiling nurse wearing a Vocera badge">
    <p class="lead" style="margin-bottom:44px">Eight programmes cover the Mindray and Vocera range, from anaesthesia and monitoring to defibrillation and clinical communication. Sessions run on your ward, with super-user programmes and on-demand modules.</p>
    <h2 class="sr">Programmes</h2>
    <div class="edu-grid">
${EDUCATION.map((e) => `      <article class="card green"><div class="card-body"><h3>${e.title}</h3>${arrowLink('{{r}}education/' + e.slug + '.html', 'Open programme')}</div></article>`).join('\n')}
    </div>
  </div>
</section>
<section class="band" style="padding:64px 0 72px" id="booking">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 24px">How booking works</h2>
    <div class="mini-grid">
      <div class="mini"><h3>1. Tell us what you need</h3><p>Which equipment, which staff and which shifts. Choose “Education booking” when you contact us, or call ${PHONE}.</p></div>
      <div class="mini"><h3>2. We plan around your roster</h3><p>Our New Zealand clinical educators plan the sessions around your shifts, with on-ward sessions, super-user programmes and on-demand modules to choose from.</p></div>
      <div class="mini"><h3>3. Training on your ward</h3><p>Sessions run where the equipment is used, delivered by people who have used this technology on a live shift.</p></div>
    </div>
    <p style="margin:24px 0 0">${btn('{{r}}contact.html?topic=Education%20booking', 'Book a session')}</p>
  </div>
</section>`
});

/* ---------- About ---------- */
write('about.html', {
  title: 'About us',
  description: 'Connected Healthcare Systems NZ is a 100% New Zealand owned and operated medical technology company. We supply, install, commission, integrate, maintain and support clinical technology for hospitals throughout the country.',
  current: 'about',
  body: `<section class="band" style="padding:56px 0 72px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">About us</span></nav>
    <div class="chs-overline" style="margin-bottom:16px">About us</div>
    <h1 class="display-2">About Connected Healthcare Systems</h1>
    <p class="lead" style="margin:0">Connected Healthcare Systems NZ (CHSNZ) is a 100% New Zealand owned and operated medical technology company. We supply, install, commission, integrate, maintain and support clinical technology for hospitals throughout the country.</p>
  </div>
</section>
<section class="sec">
  <div class="wrap split">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Our people</div>
      <h2 class="h-lg">Our people are all in New Zealand</h2>
      <p class="lead" style="max-width:none">New Zealand is our only market. All 36 of our people live and work here, and every decision about how a customer is supported is made here. Our team has been supplying and supporting medical technology in New Zealand hospitals since 1994, and includes registered nurses, anaesthetic technicians, biomedical and IT engineers, clinical educators and project managers.</p>
      <p class="lead" style="max-width:none;margin:0">Service, training, integration and project delivery are all carried out by our own staff.</p>
    </div>
    <div style="display:flex;flex-direction:column;gap:20px">
      <img class="photo" src="{{r}}assets/img/about-team.jpg" alt="The Connected Healthcare Systems team" loading="lazy">
      <div class="stat-card">
        <div><div class="n">36</div><div class="l">staff, all based in New Zealand</div></div>
        <div><div class="n g"><span class="since">Since</span> 1994</div><div class="l">our team supplying New Zealand hospitals</div></div>
      </div>
    </div>
  </div>
</section>
<section class="band sec">
  <div class="wrap">
    <div class="sec-head"><div><div class="chs-overline" style="margin-bottom:16px">Our pillars</div><h2>What we build our work around</h2></div></div>
    <div class="pillars">
      <article class="card"><div class="card-body"><h3>Connecting Patients</h3><p>Technology at the bedside that clinicians can trust under pressure, specified around the way the department works.</p></div></article>
      <article class="card green"><div class="card-body"><h3>Connecting Lives</h3><p>Our specialists have worked in the clinical environments they support, and we stay on site through training, go-live and the years that follow.</p></div></article>
      <article class="card orange"><div class="card-body"><h3>Connected Health</h3><p>HL7 and ADT integration, enterprise imaging and clinical communication, built and maintained here in New Zealand.</p></div></article>
    </div>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="sec-head"><div><div class="chs-overline" style="margin-bottom:16px">Our values</div><h2>How we work</h2></div></div>
    <div class="mini-grid five">
      <div class="mini"><h3>Local and accountable</h3><p>Escalation runs from the engineer on site to the Managing Director in one step.</p></div>
      <div class="mini"><h3>Clinical credibility</h3><p>We employ clinicians, and our training is delivered by people who have used this technology on a live shift.</p></div>
      <div class="mini"><h3>Keep it working</h3><p>New Zealand parts stock, engineers across both islands, and service agreements of up to ten years.</p></div>
      <div class="mini"><h3>Long-term support</h3><p>We choose equipment that can be upgraded, and we support it for its working life.</p></div>
      <div class="mini"><h3>Do it properly</h3><p>Certified to ISO 9001 and ISO 27001, with ethical procurement and sustainability built into how we work.</p></div>
    </div>
  </div>
</section>
${cassSection()}
<section class="cta-band"><div class="wrap">
  <div><h2>Contact us</h2><p>Call us for sales enquiries, demonstrations, education bookings and service requests.</p></div>
  <div class="btn-row">${btn('{{r}}contact.html', 'Contact us', 'light lg')}<a class="btn ghost lg" href="tel:0800424797">Call ${PHONE}</a></div>
</div></section>`
});

/* ---------- Contact ---------- */
write('contact.html', {
  title: 'Contact us',
  description: 'Contact Connected Healthcare Systems: 6C Jack Conway Avenue, Manukau, Auckland 2104. Phone 0800 424 797.',
  current: 'contact',
  body: `<section class="band" style="padding:88px 0 96px">
  <div class="wrap contact-grid">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Contact us</div>
      <h1 class="display-2" style="margin-bottom:24px">Contact us</h1>
      <p class="lead" style="max-width:460px;margin-bottom:32px">Call or send a message for sales enquiries, demonstrations, education bookings and service requests.</p>
      <dl class="contact-list">
        <div><dt>Phone</dt><dd><a href="tel:0800424797">${PHONE}</a><br>24/7 for urgent technical faults</dd></div>
        <div><dt>Office and postal address</dt><dd>6C Jack Conway Avenue<br>Manukau, Auckland 2104<br><a href="https://www.google.com/maps/search/?api=1&amp;query=6C+Jack+Conway+Avenue+Manukau+Auckland+2104" target="_blank" rel="noopener" style="font:var(--type-body-strong);font-size:16px">View on a map<span class="sr"> (opens in a new tab)</span></a></dd></div>
      </dl>
    </div>
    <form class="form-card" id="enquiry" method="post" enctype="multipart/form-data" data-endpoint="${FORM_ENDPOINT}" novalidate>
      <h2 style="font:var(--type-h2);margin:0">Send us a message</h2>
      <div class="field"><label for="f-name">Name <span class="req" aria-hidden="true">*</span></label><input id="f-name" name="name" type="text" autocomplete="name" required></div>
      <div class="field"><label for="f-org">Organisation</label><input id="f-org" name="organisation" type="text" autocomplete="organization"></div>
      <div class="field"><label for="f-email">Email <span class="req" aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="f-email-hint"><span class="hint" id="f-email-hint">We reply within one working day.</span></div>
      <div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div>
      <div class="field"><label for="f-topic">What is your enquiry about? <span class="req" aria-hidden="true">*</span></label>
        <select id="f-topic" name="topic" required aria-describedby="f-topic-hint">
          <option value="">Choose one</option>
          <option>Sales enquiry</option>
          <option>Product enquiry</option>
          <option>Demonstration</option>
          <option>Education booking</option>
          <option>Service request</option>
          <option>Something else</option>
        </select>
        <span class="hint" id="f-topic-hint">For an urgent fault, please call us on ${PHONE}.</span></div>
      <fieldset class="device-fields" id="device-fields" hidden>
        <legend>About the device</legend>
        <p class="hint">The more we know, the faster the right engineer can help. Please do not include patient information.</p>
        <div class="field"><label for="f-model">Product and model <span class="req" aria-hidden="true">*</span></label><input id="f-model" name="device_model" type="text" autocomplete="off"></div>
        <div class="field"><label for="f-serial">Serial number</label><input id="f-serial" name="device_serial" type="text" autocomplete="off" aria-describedby="f-serial-hint"><span class="hint" id="f-serial-hint">Usually on the label on the back or underneath the device.</span></div>
        <div class="field"><label for="f-site">Hospital or site <span class="req" aria-hidden="true">*</span></label><input id="f-site" name="device_site" type="text" autocomplete="off"></div>
        <div class="field"><label for="f-dept">Department or ward</label><input id="f-dept" name="device_dept" type="text" autocomplete="off"></div>
        <div class="field"><label for="f-state">Is the device in clinical use?</label>
          <select id="f-state" name="device_state"><option value="">Choose one</option><option>Out of service</option><option>In use, with a fault</option><option>Working, and this is not urgent</option></select></div>
      </fieldset>
      <div id="enq-summary" class="enq-summary" hidden></div>
      <div class="field"><label for="f-message" id="f-message-label">How can we help?</label><textarea id="f-message" name="message" rows="5"></textarea></div>
      <details class="attach">
        <summary>Add attachments</summary>
        <div class="field">
          <label for="f-files">Attachments (optional)</label>
          <input id="f-files" name="attachments" type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.png,.jpg,.jpeg" aria-describedby="f-files-hint">
          <span class="hint" id="f-files-hint">Up to 5 files, 5 MB each and 10 MB in total. PDF, Word, Excel, text or image files. Please do not attach patient information.</span>
          <ul class="file-list" id="file-list" aria-live="polite"></ul>
        </div>
      </details>
      <p class="hint" style="margin:0">We use these details to reply to your enquiry. See our <a href="{{r}}privacy.html">privacy statement</a>. Please do not include patient information in your message or attachments.</p>
      <div class="hp" aria-hidden="true"><label>Leave this field empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
      <div><button class="btn lg" type="submit">Send enquiry</button></div>
      <p class="form-status" id="form-status" role="status" hidden></p>
      <noscript><p class="form-status">Please call us on ${PHONE}.</p></noscript>
    </form>
  </div>
</section>`
});

/* ---------- Generic product pages (everything outside patient monitoring) ---------- */
function productPage(p, { file, crumbs, kicker, related = [], relatedDir = '', relatedTitle = '', all = [], extra = '' }) {
  const brand = p.brand || 'Mindray';
  const imgBox = `prod-photo ${p.imageFit || ''}${p.image ? '' : ' noimg'}`;
  const crumbHtml = crumbs.map(([label, href], i) => i === crumbs.length - 1
    ? `<span aria-current="page">${esc(label)}</span>`
    : `<a href="{{r}}${href}">${esc(label)}</a>`).join('<span aria-hidden="true">/</span>');
  const enquiry = `{{r}}contact.html?product=${encodeURIComponent(p.name)}`;
  write(file, {
    title: p.name,
    description: `${p.name}: ${p.summary}`,
    image: p.image,
    sticky: { href: enquiry, label: 'Ask about the ' + p.name },
    schema: { name: p.name, description: p.summary, brand, image: p.image },
    section: 'solutions',
    body: `<section class="band" style="padding:40px 0 72px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb">${crumbHtml}</nav>
    <div class="prod-hero">
      <div>
        <div class="chs-overline" style="margin-bottom:14px">${brand} · ${esc(kicker)}</div>
        <h1 class="display-2" style="margin-bottom:16px">${esc(p.name)}</h1>
        <p class="lead">${esc(p.summary)}</p>
        <div class="btn-row">${btn(enquiry, 'Ask about the ' + esc(p.name))}</div>
      </div>
      <div class="${imgBox}">${p.image ? `<img src="{{r}}${p.image}" alt="${esc(p.imageAlt)}">` : `<span>${esc(p.name)}</span>`}</div>
    </div>
  </div>
</section>
${p.tools ? `<section class="sec" style="padding-bottom:24px"><div class="wrap">
  <h2 style="font:var(--type-h1);margin:0 0 8px">Intelligent tools for the clinician</h2>
  <p style="max-width:640px;margin:0 0 24px">Four tools from the SV900 and SV700.</p>
  <div class="mini-grid">
${p.tools.map(([t, d]) => `    <div class="mini"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
  </div>
${p.figures ? `  <div class="fig-row">
${p.figures.map(([src, alt, cap]) => `    <figure><img src="{{r}}${src}" alt="${esc(alt)}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join('\n')}
  </div>
` : ''}</div></section>` : ''}
<section class="sec" style="padding-bottom:72px">
  <div class="wrap prod-cols">
    <div>
      <h2 style="font:var(--type-h1);margin:0 0 16px">Key features</h2>
${featureList(p.features)}
      <p style="font:var(--type-body-sm);margin-top:20px">${noteText(p)}</p>
    </div>
    <aside>
      <div class="card" style="margin-bottom:24px"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">At a glance</h2>
        <dl class="glance">
${p.glance.map(([k, v]) => `          <div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n')}
        </dl>
      </div></div>
      <div class="card green"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">Request the brochure</h2>
        <p style="margin:0">Ask for the brochure and the full specification for the configuration supplied in New Zealand. We will start your message for you.</p>
        ${arrowLink(`{{r}}contact.html?product=${encodeURIComponent('brochure for the ' + p.name)}`, 'Request the brochure →')}
      </div></div>
    </aside>
  </div>
</section>
${p.figures && !p.tools ? `<section style="padding:0 0 72px" id="photos"><div class="wrap">
  <h2 style="font:var(--type-h1);margin:0">A closer look</h2>
  <div class="fig-row">
${p.figures.map(([src, alt, cap]) => `    <figure><img src="{{r}}${src}" alt="${esc(alt)}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join('\n')}
  </div>
</div></section>` : ''}
${(p.sections || []).map((sec) => `<section class="band" style="padding:72px 0" id="${sec.id}">
  <div class="wrap">
    <div class="chs-overline" style="margin-bottom:12px">${esc(sec.kicker)}</div>
    <h2 class="h-lg" style="font:var(--type-display-2)">${esc(sec.title)}</h2>
    <p class="lead">${esc(sec.intro)}</p>
    <div class="mini-grid">
${sec.items.map(([t, d]) => `      <div class="mini"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('\n')}
    </div>
${sec.figures ? `    <div class="fig-row">
${sec.figures.map(([src, alt, cap, wide]) => `      <figure${wide ? ' style="grid-column:1/-1"' : ''}><img src="{{r}}${src}" alt="${esc(alt)}" loading="lazy" sizes="${wide ? '(max-width: 900px) 92vw, 1100px' : '(max-width: 700px) 92vw, 400px'}"${wide ? ' style="max-width:100%"' : ''}><figcaption>${cap}</figcaption></figure>`).join('\n')}
    </div>
` : ''}  </div>
</section>`).join('\n')}
${moreDetail(p.name, (p.sections || []).length ? '' : 'band')}
${related.length ? `<section class="${(p.sections || []).length ? 'band' : ''}" style="padding:64px 0 80px">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 24px">${esc(relatedTitle)}</h2>
    <div class="card-grid">
${related.map((o) => productCard(o, '{{r}}', relatedDir)).join('\n')}
    </div>
  </div>
</section>` : ''}
${all.length ? prevNext(all, all.findIndex((o) => o.slug === p.slug), (o) => `{{r}}${relatedDir}/${o.slug}.html`, `More in ${kicker}`) : ''}
${extra}<section class="cta-band"><div class="wrap">
  <div><h2>Talk to our team</h2><p>Tell us about your department and we will recommend the right equipment, and arrange a demonstration.</p></div>
  <div class="btn-row">${btn(enquiry, 'Send an enquiry', 'light lg')}<a class="btn ghost lg" href="tel:0800424797">Call ${PHONE}</a></div>
</div></section>`
  });
}

/* Side-by-side table for a category hub. cols: [[name, href]...]; rows: [[label, [value per column]]...]. "Ask us" marks figures we have not confirmed. */
const hubCompare = ({ title, intro, caption, cols, rows }) => `<section class="band" style="padding:64px 0 72px" id="compare">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 8px">${esc(title)}</h2>
    <p style="max-width:680px;margin:0 0 24px">${esc(intro)}</p>
    <div class="cmp-wrap" tabindex="0" role="region" aria-label="Comparison table"><table class="cmp">
      <caption class="sr">${esc(caption)}</caption>
      <thead><tr><th scope="col">Feature</th>${cols.map(([n, h]) => `<th scope="col"><a href="${h}" style="color:#fff;text-decoration:underline">${esc(n)}</a></th>`).join('')}</tr></thead>
      <tbody>
${rows.map(([k, vals]) => `        <tr><th scope="row">${esc(k)}</th>${vals.map((v) => v ? `<td>${esc(v)}</td>` : `<td class="ask"><a href="{{r}}contact.html">Ask us</a></td>`).join('')}</tr>`).join('\n')}
      </tbody>
    </table></div>
  </div>
</section>`;

function categoryHub(cat, extraCards = [], compare = null) {
  const subs = cat.subcategories || [];
  const grouped = new Set(subs.flatMap((s) => s.slugs));
  const bySlug = (slug) => cat.products.find((p) => p.slug === slug);
  write(cat.hubFile, {
    title: cat.title,
    description: cat.description,
    section: 'solutions',
    body: `<section class="band" style="padding:48px 0 56px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}solutions.html">Solutions</a><span aria-hidden="true">/</span><span aria-current="page">${esc(cat.title)}</span></nav>
    <div class="chs-overline" style="margin-bottom:16px">${cat.brand}</div>
    <h1 class="display-2">${esc(cat.title)}</h1>
    <p class="lead" style="margin:0">${esc(cat.intro)}</p>
  </div>
</section>
<section class="sec" style="padding:64px 0 88px">
  <div class="wrap">
    <h2 class="sr">Products in this range</h2>
    <div class="card-grid">
${extraCards.join('\n')}
${cat.products.filter((p) => !grouped.has(p.slug)).map((p) => productCard(p, '{{r}}', cat.dir)).join('\n')}
    </div>
  </div>
</section>
${subs.map((s) => `<section class="band" style="padding:64px 0 72px" id="${s.id}">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 8px">${esc(s.title)}</h2>
    <p style="max-width:680px;margin:0 0 24px">${esc(s.intro)}</p>
    <div class="card-grid">
${s.slugs.map((slug) => productCard(bySlug(slug), '{{r}}', cat.dir)).join('\n')}
    </div>
  </div>
</section>
`).join('')}${compare ? hubCompare(compare) : ''}${cassNote(cat.id)}<section class="cta-band"><div class="wrap">
  <div><h2>Talk to our team</h2><p>Tell us about your department and we will recommend the right equipment, and arrange a demonstration.</p></div>
  <div class="btn-row">${btn('{{r}}contact.html', 'Send an enquiry', 'light lg')}<a class="btn ghost lg" href="tel:0800424797">Call ${PHONE}</a></div>
</div></section>`
  });
}

if (!SHOW_INFUSION) {
  CATEGORIES.splice(CATEGORIES.findIndex((c) => c.id === 'infusion'), 1);
  fs.rmSync(path.join(ROOT, 'infusion'), { recursive: true, force: true }); // pages from an earlier build; all of this folder is generated
}

for (const cat of CATEGORIES) {
  // The A9 has a custom page; show it first on the anaesthesia hub.
  const a9Card = cat.id === 'anaesthesia' ? [`<article class="card">
  <div class="card-img"><img src="{{r}}assets/img/a9-anaesthesia.jpg" alt="Mindray A9 anaesthesia workstation" loading="lazy"></div>
  <div class="card-body">
    <div>${brandLogo('Mindray')}</div>
    <h3>Mindray A9</h3>
    <p>Automatic Controlled Anaesthesia, ICU-level ventilation and an 18.5-inch rotating touchscreen.</p>
    ${arrowLink('{{r}}anaesthesia/mindray-a9.html', 'View Mindray A9')}
  </div>
</article>`] : [];
  // Side-by-side tables, using only figures already on the product pages. "Ask us" marks what is not confirmed.
  const COMPARE = {
    anaesthesia: {
      title: 'Compare the anaesthesia systems',
      intro: 'The A9, A7, A5 and A3 side by side. Ask us to confirm the configuration supplied in New Zealand.',
      caption: 'Comparison of the Mindray A9, A7, A5 and A3 anaesthesia systems',
      cols: [['A9', '{{r}}anaesthesia/mindray-a9.html'], ['A7', '{{r}}anaesthesia/mindray-a7.html'], ['A5', '{{r}}anaesthesia/mindray-a5.html'], ['A3', '{{r}}anaesthesia/mindray-a3.html']],
      rows: [
        ['Screen', ['18.5-inch capacitive touchscreen, rotates 360°', '18.5-inch capacitive, 1920 × 1080, turns 60° each way and tilts from −15° to +45°', '15.6-inch capacitive, 1920 × 1080', '12.1-inch capacitive HD touchscreen']],
        ['Flow control', ['Electronic flowmeter with mechanical knobs', 'Electronic flow control (digital mixer)', 'Mechanical flowmeter with digital display', 'Electronic flow measurement, virtual flowmeter on screen']],
        ['Vaporisers', ['Electronic, classic position', 'Mechanical V60 and V80 (desflurane)', 'Mechanical V60 and V80', 'Mindray V60 and V80']],
        ['Tubeless anaesthesia', ['Integrated high flow nasal cannula', 'HFNC (2–100 L/min) and jet ventilation', 'HFNC up to 100 L/min and jet ventilation (HFJV)', 'HFNC (oxygen) up to 60 L/min']],
        ['Gas monitoring', ['AG (with CO₂), BIS and NMT modules', 'CO₂, AG, BIS and NMT modules', 'CO₂, AG, BIS and NMT modules', 'Plug-and-play multi-gas module with automatic detection of five anaesthetic agents']]
      ]
    },
    defibrillators: {
      title: 'Compare the defibrillators and AEDs',
      intro: 'The BeneHeart range side by side. Ask us to confirm the configuration supplied in New Zealand.',
      caption: 'Comparison of the BeneHeart C Series, D1 Pro, D30, D60 and DX',
      cols: [['C Series', '{{r}}defibrillators/beneheart-c-series.html'], ['D1 Pro', '{{r}}defibrillators/beneheart-d1-pro.html'], ['D30', '{{r}}defibrillators/beneheart-d30.html'], ['D60', '{{r}}defibrillators/beneheart-d60.html'], ['DX', '{{r}}defibrillators/beneheart-dx.html']],
      rows: [
        ['Type', ['AED for public access', 'AED with a manual mode, for BLS and ALS teams', 'Defibrillator/monitor', 'High-end defibrillator/monitor', 'Modular defibrillator and monitor for emergency and pre-hospital care']],
        ['Time to shock', ['First shock in under 8 seconds, once the pads are on', 'Under 8 seconds to analyse and charge, from the end of the “Stop CPR” prompt', 'Under 5 seconds from power on', 'Under 5 seconds from power on', 'Powers on in under 2 seconds, and charges to 200 J in under 3 seconds']],
        ['Screen', ['7-inch (C2 only)', '7-inch, 800 × 480', '8-inch, 1024 × 768, auto-brightness', '9-inch, 1200 × 1020, auto-brightness', '9-inch touchscreen with gesture control']],
        ['Patients', ['Adult and paediatric, with a switch', 'Adult and paediatric, switched with one button', 'Adult and paediatric; monitoring also for neonates', 'Adult and paediatric; monitoring also for neonates', 'Adult and paediatric; monitoring also for neonates']],
        ['Durability', ['1.5 m drop tested, IP55', '1.5 m drop tested, IP55', '0.75 m drop tested, IP55', 'IP55; 1.5 m drop without carry case, 3 m with it', '1.5 m drop tested, IP55']]
      ]
    }
  };
  categoryHub(cat, a9Card, COMPARE[cat.id] || null);
  for (const p of cat.products) {
    const sub = (cat.subcategories || []).find((s) => s.slugs.includes(p.slug));
    productPage(p, {
      file: `${cat.dir}/${p.slug}.html`,
      crumbs: [['Solutions', 'solutions.html'], [cat.title, cat.hubFile], ...(sub ? [[sub.title, `${cat.hubFile}#${sub.id}`]] : []), [p.name, '']],
      kicker: cat.title,
      related: cat.products.filter((o) => o.slug !== p.slug),
      relatedDir: cat.dir,
      all: cat.products,
      relatedTitle: `Also in ${cat.title.toLowerCase().replace('aeds', 'AEDs')}`
    });
  }
}

/* ---------- Ventilation: a landing page for every model, then one page each ---------- */
const SV = { ...VENTILATION, href: 'ventilation/sv900-sv700.html', tagline: 'SV900 and SV700 critical care ventilators.' };
const VENT_ALL = [SV, VENT_MORE[0], TV80, VENT_MORE[1], VENT_MORE[2]];
categoryHub({
  id: 'ventilation',
  dir: 'ventilation',
  hubFile: 'ventilation.html',
  title: 'Ventilation',
  brand: 'Mindray',
  description: 'Mindray SV900, SV700 and SV300 ventilators, TV80 and TV50 transport ventilators and the NB350 neonatal ventilator, from Connected Healthcare Systems.',
  intro: 'Mindray ventilators for critical care, for patients on the move and for newborns, supplied and supported by our New Zealand team.',
  products: VENT_ALL
}, [], {
  title: 'Compare the ventilators',
  intro: 'The Mindray ventilator range side by side. Ask us to confirm the configuration supplied in New Zealand.',
  caption: 'Comparison of the Mindray SV900 and SV700, SV300, TV80, TV50 and NB350 ventilators',
  cols: [['SV900 / SV700', '{{r}}ventilation/sv900-sv700.html'], ['SV300', '{{r}}ventilation/sv300.html'], ['TV80', '{{r}}ventilation/tv80.html'], ['TV50', '{{r}}ventilation/tv50.html'], ['NB350', '{{r}}ventilation/nb350.html']],
  rows: [
    ['Use', ['Critical care', 'ICU and intermediate care', 'Transport', 'Transport', 'Non-invasive ventilation of newborns']],
    ['Patients', ['SV900: neonates through adults', 'Neonatal, paediatric and adult', 'Adult, paediatric and neonatal', '', 'Neonatal']],
    ['Air supply', ['SV900: integrated backup turbine', 'Built-in turbine', 'Built-in turbine', 'Built-in turbine', '']],
    ['Non-invasive and high flow', ['Invasive, non-invasive and HFNC', 'O₂ therapy', 'NIV, CPAP, nCPAP and oxygen therapy', 'Non-invasive ventilation', 'HFNC, NCPAP, NIPPV and SNIPPV']],
    ['Weight', ['', 'Under 10 kg', 'About 6.5 kg, without trolley', '', '']]
  ]
});
const ventPage = (p, file, label, kicker = 'Ventilation', extra = '') => productPage({ ...p, brand: 'Mindray' }, {
  file,
  crumbs: [['Solutions', 'solutions.html'], ['Ventilation', 'ventilation.html'], [label, '']],
  kicker,
  extra,
  related: VENT_ALL.filter((o) => o.slug !== p.slug),
  relatedDir: 'ventilation',
  relatedTitle: 'Also in ventilation'
});
ventPage(VENTILATION, 'ventilation/sv900-sv700.html', 'SV900 and SV700');
for (const p of VENT_MORE) ventPage(p, `ventilation/${p.slug}.html`, p.name);
ventPage(TV80, 'ventilation/tv80.html', 'TV80', 'Ventilation · Transport');

/* ---------- Vocera ---------- */
for (const p of VOCERA.products) {
  productPage({ ...p, brand: 'Vocera' }, {
    file: `vocera/${p.slug}.html`,
    crumbs: [['Solutions', 'solutions.html'], ['Vocera', 'vocera.html'], [p.name, '']],
    kicker: 'Vocera',
    related: VOCERA.products.filter((o) => o.slug !== p.slug).map((o) => ({ ...o, brand: 'Vocera' })),
    relatedDir: 'vocera',
    all: VOCERA.products,
    relatedTitle: 'Also from Vocera'
  });
}
/* The animated systems diagram is generated from the Vocera PowerPoint: node tools/vocera-diagram.mjs <deck.pptx> */
const vocSystemsSvg = fs.readFileSync(path.join(ROOT, 'tools/partials/vocera-systems.svg.html'), 'utf8');
const yesNo = (v) => (v === true ? '<span class="yes"><span aria-hidden="true">✓</span><span class="sr">Yes</span></span>' : esc(v));
const [syncBadge, smartBadge] = VOCERA.products;
// The old B3000N address is kept as a redirect so existing links and bookmarks still land somewhere useful.
fs.mkdirSync(path.join(ROOT, 'vocera/b3000n-badge'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'vocera/b3000n-badge/index.html'), `<!doctype html>
<html lang="en-NZ"><head><meta charset="utf-8"><title>Vocera | ${SITE}</title>
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=../"><link rel="canonical" href="../"></head>
<body><p>This page has moved. <a href="../">Go to Vocera</a>.</p></body></html>
`);
write('vocera.html', {
  title: 'Vocera',
  description: 'Vocera clinical communication from Connected Healthcare Systems: the Sync Badge B7000 and Smartbadge V5000, alarm management, clinical communication software and system integration.',
  section: 'solutions',
  body: `<section class="band" style="padding:48px 0 56px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}solutions.html">Solutions</a><span aria-hidden="true">/</span><span aria-current="page">Vocera</span></nav>
    <div class="chs-overline" style="margin-bottom:16px">Vocera</div>
    <h1 class="display-2">Vocera</h1>
    <p class="lead" style="margin:0">${esc(VOCERA.tagline)}</p>
  </div>
</section>
<div class="subnav"><div class="wrap" role="navigation" aria-label="On this page">
  <a href="#platform">Platform</a><a href="#connect">Integrations</a><a href="#included">What’s included</a><a href="#teams">Care teams</a><a href="#alarms">Alarms</a><a href="#badges">Devices</a><a href="#everyday">Everyday use</a>
  ${btn('{{r}}contact.html?product=Vocera%20demonstration', '<span>Book <span class="wide">a Vocera </span>demo</span>', 'sm')}
</div></div>
<section class="sec" id="platform">
  <div class="wrap split">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">The Vocera platform</div>
      <h2 class="h-lg">Real-time awareness of patients and care teams</h2>
      <p class="lead" style="max-width:none;margin:0">${esc(VOCERA.intro)}</p>
    </div>
    <img class="fig" src="{{r}}assets/img/products/vocera-platform.png" alt="The Vocera platform: clinical communication, integration, alarm management, care experience and customer success" loading="lazy">
  </div>
</section>
<section class="band sec" id="connect">
  <div class="wrap">
    <div class="sec-head"><div>
      <div class="chs-overline" style="margin-bottom:16px">Event-driven care</div>
      <h2>How Vocera brings your systems together</h2>
      <p>${esc(VOCERA.connect.intro)}</p>
    </div></div>
    <figure class="vd" id="vd">
      <div class="vd-scroll" tabindex="0" role="region" aria-label="Diagram of how Vocera connects hospital systems"><div class="vd-stage">
${vocSystemsSvg}
      </div></div>
      <figcaption class="vd-bar"><span>Clinical systems send events in on the left. Vocera sends the right message to the right person on the right.</span><button type="button" class="btn secondary vd-replay" hidden>Replay animation</button></figcaption>
    </figure>
    <ol class="flow3" style="margin-top:32px">
${VOCERA.connect.steps.map(([t, d]) => `      <li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('\n')}
    </ol>
    <div class="mini-grid" style="margin-top:32px">
${VOCERA.connect.groups.map(([t, items]) => `      <div class="mini"><h3>${esc(t)}</h3><ul class="vd-chips">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('\n')}
    </div>
    <p class="notice">Vocera lists more than 150 integrations. Availability of some integrations may be limited in your country, so ask us about your systems. ${VOCERA_MARKS}</p>
  </div>
</section>
<section class="sec" id="included">
  <div class="wrap">
    <div class="sec-head"><div><h2>What the platform includes</h2></div></div>
    <div class="mini-grid">
${VOCERA.capabilities.map(([t, d]) => `      <div class="mini"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
    </div>
  </div>
</section>
<section class="band sec" id="teams">
  <div class="wrap">
    <div class="sec-head"><div>
      <h2>Built around your care team</h2>
      <p>One directory and one set of workflows connect the people who care for a patient, and the systems that hold the information they need.</p>
    </div></div>
    <div class="mini-grid">
${VOCERA.connect.people.map(([t, d]) => `      <div class="mini"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('\n')}
    </div>
    <div class="prod-cols" style="margin-top:40px;gap:40px">
      <div>
        <h3 style="font:var(--type-h2);margin:0 0 12px">Inside the platform</h3>
        <ul class="feat-list">
${VOCERA.connect.functions.map((f) => `          <li>${esc(f)}</li>`).join('\n')}
        </ul>
      </div>
      <div>
        <h3 style="font:var(--type-h2);margin:0 0 12px">Connected systems</h3>
        <ul class="feat-list">
${VOCERA.connect.systems.map((f) => `          <li>${esc(f)}</li>`).join('\n')}
        </ul>
      </div>
    </div>
  </div>
</section>
${alarmsSection({ engage: true })}
<section class="band sec" id="badges">
  <div class="wrap">
    <div class="sec-head"><div>
      <h2>Smartphones and wearable badges</h2>
      <p>${esc(VOCERA.badgeIntro)}</p>
    </div></div>
    <div class="card-grid">
${VOCERA.products.map((p) => productCard({ ...p, brand: 'Vocera' }, '{{r}}', 'vocera')).join('\n')}
    </div>
    <h3 style="font:var(--type-h1);margin:56px 0 16px">Compare the badges</h3>
    <div class="cmp-wrap" tabindex="0" role="region" aria-label="Comparison table"><table class="cmp">
      <caption class="sr">${esc(syncBadge.name)} compared with ${esc(smartBadge.name)}</caption>
      <thead><tr><th scope="col">Feature</th><th scope="col">Sync Badge B7000</th><th scope="col">Smartbadge V5000</th></tr></thead>
      <tbody>
${VOCERA.compare.map(([k, a, b]) => `        <tr><th scope="row">${esc(k)}</th><td>${yesNo(a)}</td><td>${yesNo(b)}</td></tr>`).join('\n')}
      </tbody>
    </table></div>
    <p style="font:var(--type-body-sm);margin-top:16px;max-width:760px">Specifications can vary with your Vocera system version. Ask us to confirm them for your site.</p>
  </div>
</section>
<section class="sec" id="everyday">
  <div class="wrap">
    <div class="split" style="margin-bottom:48px">
      <div>
        <div class="chs-overline" style="margin-bottom:16px">Everyday use</div>
        <h2 class="h-lg">Using a Vocera badge</h2>
        <p class="lead" style="max-width:none;margin:0">${esc(VOCERA.use.intro)}</p>
      </div>
      <figure style="margin:0"><img class="fig" src="{{r}}assets/img/vocera-speech-zone.jpg" alt="Front and side drawings of a person wearing a badge on a lanyard, with a cone showing the speech zone in front of the badge" loading="lazy"><figcaption style="font:var(--type-caption);margin-top:8px">Wear the badge so that your mouth sits inside the speech zone.</figcaption></figure>
    </div>
    <div class="mini-grid">
${VOCERA.use.items.map(([t, d]) => `      <div class="mini"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('\n')}
    </div>
    <div class="btn-row" style="margin-top:32px">${btn('{{r}}education/vocera.html', 'Vocera education and training')}${btn('{{r}}contact.html?product=Vocera%20Voice', 'Ask about Vocera', 'secondary')}</div>
  </div>
</section>
<section class="cta-band"><div class="wrap">
  <div><h2>See Vocera on your ward</h2><p>We’ll run a session with your team and scope the integration with your monitoring and nurse call systems.</p></div>
  <div class="btn-row">${btn('{{r}}contact.html?product=Vocera%20Voice', 'Send an enquiry', 'light lg')}${btn('{{r}}education/vocera.html', 'Vocera education', 'ghost lg')}</div>
</div></section>`
});

/* ---------- Education programmes ---------- */
// Training videos (tools/training-videos.mjs). Each is a poster and play button served from this site; the Vimeo or YouTube
// player is only added by js/site.js when the visitor presses play, so the page makes no request to either until then.
const trainingCard = (it, who) => {
  const full = `${who}, ${it.title}`; // what a screen reader announces: the product or series, then the part
  const vimeo = it.host === 'vimeo';
  const page = vimeo ? `https://vimeo.com/${it.id}${it.hash ? '/' + it.hash : ''}` : `https://www.youtube.com/watch?v=${it.id}`;
  return `<li class="tv-card">
          <a class="tv-play" href="${page}" target="_blank" rel="noopener" data-host="${it.host}" data-id="${it.id}"${it.hash ? ` data-h="${it.hash}"` : ''} data-title="${esc(full)}" aria-label="Play video: ${esc(full)}">
            <img src="{{r}}assets/img/training/${vimeo ? 'v' : 'y'}-${it.id}.jpg" alt="" aria-hidden="true" width="${vimeo ? 640 : 480}" height="360" loading="lazy" decoding="async"${vimeo ? '' : ' class="tv-crop"'}>
            <span class="tv-btn" aria-hidden="true"></span>
          </a>
          <p class="tv-title">${esc(it.title)}</p>
        </li>`;
};
const trainingSection = (e) => !TRAINING_VIDEOS[e.slug] ? '' : `<section class="sec" id="videos" style="padding-bottom:24px">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 8px">Training videos</h2>
    <p class="tv-note">Short on-demand videos for your team. Press play to watch one large, then Full screen for the whole display.</p>
${TRAINING_VIDEOS[e.slug].map((g) => `    <div class="tv-group">
${g.heading ? `      <h3 class="tv-h">${esc(g.heading)}</h3>\n` : ''}${g.note ? `      <p class="tv-note">${esc(g.note)}</p>\n` : ''}      <ul class="tv-grid">
        ${g.items.map((it) => trainingCard(it, g.heading || e.title)).join('\n        ')}
      </ul>
    </div>`).join('\n')}
  </div>
</section>
`;
for (const e of EDUCATION) {
  write(`education/${e.slug}.html`, {
    title: `${e.title} education`,
    description: `Education for the ${e.title} from Connected Healthcare Systems: on-ward sessions, super-user programmes and on-demand modules from our New Zealand clinical educators.`,
    section: 'education',
    body: `<section class="band" style="padding:48px 0 64px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}education.html">Education</a><span aria-hidden="true">/</span><span aria-current="page">${esc(e.title)}</span></nav>
    <div class="chs-overline" style="margin-bottom:16px">Education</div>
    <h1 class="display-2">${esc(e.title)} education</h1>
    <p class="lead" style="margin-bottom:28px">On-ward sessions, super-user programmes and on-demand modules, delivered by our New Zealand clinical educators.</p>
    <div class="btn-row">${btn(`{{r}}contact.html?product=${encodeURIComponent('education for the ' + e.title)}`, 'Book a session')}<a class="btn secondary" href="tel:0800424797">Call ${PHONE}</a></div>
  </div>
</section>
${trainingSection(e)}<section class="sec" style="padding-bottom:56px">
  <div class="wrap prod-cols">
    <div>
      <h2 style="font:var(--type-h1);margin:0 0 16px">Equipment covered</h2>
      <ul class="feat-list">
${e.covers.map(([name, href]) => `        <li><a href="{{r}}${href}">${esc(name)}</a></li>`).join('\n')}
      </ul>

    </div>
    <aside>
      <div class="card green"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">Training materials</h2>
        <p style="margin:0">Contact us for training materials and to plan sessions for your team.</p>
        ${arrowLink(`{{r}}contact.html?product=${encodeURIComponent('education for the ' + e.title)}`, 'Contact us →')}
      </div></div>
    </aside>
  </div>
</section>
<section class="cta-band"><div class="wrap">
  <div><h2>Book a session</h2><p>Tell us which staff and shifts to cover and we will plan sessions around your roster.</p></div>
  <div class="btn-row">${btn('{{r}}education.html', 'All education programmes', 'light lg')}</div>
</div></section>`
  });
}

/* ---------- Privacy ---------- */
const statsText = ANALYTICS.provider === 'hub'
  ? 'We count visits to this site ourselves, on our own systems, with a small script that sends a count to our enquiries service. It records the pages viewed and for how long each was on screen, the site that sent you, whether you are on a phone, tablet or computer, and clicks on our phone number and “Ask about” links. We do not record your name, email address or IP address. The count is sent to a Google service (Google Apps Script), so Google’s servers receive your IP address as part of that request, as with any web request; it is not passed on to us. It keeps a random code in your browser so that we can tell a returning visitor from a new one; that code is not sent to us. If you send us an enquiry, we keep the list of pages you looked at during that visit with it, so that we know what you were interested in. We do not count visitors whose browser asks not to be tracked (Do Not Track). The counts are totals with no personal information, and they are stored in our internal staff system, which runs on Google’s cloud and may be outside New Zealand.'
  : ANALYTICS.provider === 'ga4'
  ? 'We use Google Analytics to count visits. It records pages viewed, the site that sent you, your country or city, and your device and browser. It uses cookies, and the data is stored by Google, which may be outside New Zealand.'
  : 'We count visits with a privacy-focused analytics service. It records pages viewed, the site that sent you, your country, and your device and browser. It does not use cookies to follow you around the web, and it does not identify you personally.';
write('privacy.html', {
  title: 'Privacy',
  description: 'How Connected Healthcare Systems handles the information you send us through this website.',
  body: `<section class="sec">
  <div class="wrap" style="max-width:820px">
    <div class="chs-overline" style="margin-bottom:16px">Privacy</div>
    <h1 class="display-2">Privacy statement</h1>
    <p class="lead">This explains what ${LEGAL_NAME} (NZBN ${NZBN}) does with information collected through this website. We follow the Privacy Act 2020.</p>
    <h2 style="font:var(--type-h2);margin:40px 0 12px">Enquiries</h2>
    <p>If you use the contact form we collect your name, organisation, email address, phone number, your message and any files you attach. We use them to reply to you, and to arrange quotes, demonstrations, education or service. The form sends them straight to our internal staff system, where our sales and management teams read them, and by email to our team.</p>
    <p>Please do not send patient information in a message or attachment. We do not need it to answer an enquiry.</p>
    <h2 style="font:var(--type-h2);margin:40px 0 12px">Enquiry list</h2>
    <p>If you use “Add to enquiry list” on a product page, the products you add are kept in your browser, on your device. They are sent to us only inside an enquiry that you submit, and you can clear the list at any time.</p>
    <h2 style="font:var(--type-h2);margin:40px 0 12px">Website statistics</h2>
    <p>${statsText}</p>
    <h2 style="font:var(--type-h2);margin:40px 0 12px">Videos</h2>
    <p>Some pages show product videos from YouTube. Nothing is requested from YouTube until you press play on a video. The picture and play button you see before that are served from this site. When you press play, the video player loads from youtube.com, youtube-nocookie.com and other Google addresses. YouTube then receives your IP address and browser details, and may set cookies in your browser. On the home page, once you press play the video changes as you scroll. If you do not want that, do not press play.</p>
    <p>The training videos on our education pages are hosted by Vimeo, and a few by YouTube. Nothing is requested from either until you press play on a video. The picture and play button you see before that are served from this site. When you press play, the video loads from player.vimeo.com (with Vimeo’s do-not-track setting switched on) or from youtube-nocookie.com, and that service receives your IP address and browser details as it would for any embedded video. If you do not want that, do not press play, or block embedded content from those two addresses in your browser.</p>
    <h2 style="font:var(--type-h2);margin:40px 0 12px">Who handles your information</h2>
    <p>The contact form sends your enquiry to our internal staff system, which runs on Google’s cloud (Google Firebase and Google Apps Script). Google’s mail service sends a copy to our team and an automatic reply to you to confirm we have your message. These services may process information outside New Zealand.</p>
    <h2 style="font:var(--type-h2);margin:40px 0 12px">Keeping it</h2>
    <p>We keep enquiries for as long as we need them to deal with your request and for our business records.</p>
    <h2 style="font:var(--type-h2);margin:40px 0 12px">Your rights and our Privacy Officer</h2>
    <p>You can ask to see the information we hold about you, or ask us to correct it. Write to the Privacy Officer, ${LEGAL_NAME}, 6C Jack Conway Avenue, Manukau, Auckland 2104, or call ${PHONE} and ask for the Privacy Officer. If you are not happy with how we have handled your information, you can complain to the Office of the Privacy Commissioner at privacy.org.nz.</p>
    <p style="color:var(--chs-black-80);font:var(--type-body-sm);margin-top:32px">Last updated 24-Dec-2026.</p>
  </div>
</section>`
});

/* ---------- Terms and conditions ---------- */
const termsH = (n, t) => `    <h2 style="font:var(--type-h2);margin:40px 0 12px">${n}. ${t}</h2>`;
write('terms.html', {
  title: 'Terms and conditions',
  description: 'The terms that apply when you use the Connected Healthcare Systems website, including its product information and enquiry form.',
  body: `<section class="sec">
  <div class="wrap" style="max-width:820px">
    <div class="chs-overline" style="margin-bottom:16px">Terms</div>
    <h1 class="display-2">Website terms and conditions</h1>
    <p class="lead">These terms apply to your use of this website, run by ${LEGAL_NAME} (NZBN ${NZBN}). Buying equipment or services from us is done under a written quotation or agreement, not these terms.</p>
${termsH(1, 'Accepting these terms')}
    <p>By using this website you agree to these terms. If you do not agree with them, please do not use the site.</p>
${termsH(2, 'Intellectual property')}
    <p>The text, graphics, logos, images and layout on this site belong to Connected Healthcare Systems, or are used with the permission of their owners, and are protected by New Zealand and international copyright law. You may view the site and share its pages by link. Please ask us before you copy or reuse anything from it. Mindray and its product names, including BeneVision, BeneHeart, ${SHOW_INFUSION ? 'BeneFusion, ' : ''}HyLED, HyBase, HyPort, HyPixel, DigiEye and MobiEye, are trade marks of Shenzhen Mindray Bio-Medical Electronics Co., Ltd. Vocera and its product names, including Smartbadge, Sync Badge and Vocera Engage, are trade marks of Vocera Communications, Inc. or Stryker Corporation. Other product and company names are trade marks of their owners.</p>
${termsH(3, 'Using the site')}
    <p>Please use the site only for lawful purposes, and in a way that does not interfere with anyone else’s use of it. That means not harassing or upsetting others, not sending offensive or abusive content through the site, and not trying to disrupt or break into the site or its services. Please do not send patient information in a message or attachment.</p>
${termsH(4, 'Product information')}
    <p>The site gives general information about the equipment and services we supply. It comes from the manufacturers and from us, and we take care with it, but we cannot guarantee that it is complete, accurate or current. What we supply in New Zealand can differ from what is shown, and photos and videos are for illustration. Nothing on the site is an offer to sell or clinical advice. Contact us to confirm the details, the registration status and the configuration for your needs, and use equipment as the manufacturer’s instructions for use describe.</p>
${termsH(5, 'Limits on our responsibility')}
    <p>As far as the law allows, ${LEGAL_NAME} is not liable for any indirect or consequential loss, or any loss of profit or business, that comes from using this site or relying on what it says. Nothing in these terms limits any rights you have under New Zealand law.</p>
${termsH(6, 'Links to other websites')}
    <p>The site links to other websites and shows videos from YouTube and Vimeo. We provide these for your convenience. We do not control those sites, we are not responsible for their content or whether they are available, and a link does not mean we endorse the site.</p>
${termsH(7, 'Privacy')}
    <p>How we handle the information you give us through the site is explained in our <a href="{{r}}privacy.html">privacy statement</a>. Please read it alongside these terms.</p>
${termsH(8, 'Changes to these terms')}
    <p>We may update these terms from time to time. A change takes effect when we post it on this page, and if you keep using the site after that, you accept the updated terms.</p>
${termsH(9, 'Governing law')}
    <p>These terms are governed by the law of New Zealand, and any dispute about them is for the New Zealand courts.</p>
${termsH(10, 'Contact us')}
    <p>If you have a question about these terms, call us on ${PHONE}, write to 6C Jack Conway Avenue, Manukau, Auckland 2104, or use the <a href="{{r}}contact.html">contact form</a>.</p>
    <p style="color:var(--chs-black-80);font:var(--type-body-sm);margin-top:32px">Last updated 24-Dec-2026.</p>
  </div>
</section>`
});

/* ---------- Search and A to Z ---------- */
// A to Z of every product page. The A9 has its own page; the SV Series is one page.
const AZ = [
  ...VISIBLE.map((p) => ({ name: p.name, href: `monitoring/${p.slug}.html`, area: 'Patient monitoring' })),
  { name: 'Mindray A9', href: 'anaesthesia/mindray-a9.html', area: 'Anaesthesia' },
  { name: VENTILATION.name, href: 'ventilation/sv900-sv700.html', area: 'Ventilation' },
  { name: TV80.name, href: 'ventilation/tv80.html', area: 'Ventilation' },
  ...VENT_MORE.map((p) => ({ name: p.name, href: `ventilation/${p.slug}.html`, area: 'Ventilation' })),
  ...CATEGORIES.flatMap((c) => c.products.map((p) => ({ name: p.name, href: `${c.dir}/${p.slug}.html`, area: c.title }))),
  ...VOCERA.products.map((p) => ({ name: p.name, href: `vocera/${p.slug}.html`, area: 'Vocera' }))
].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
const azLetters = [...new Set(AZ.map((p) => p.name[0].toUpperCase()))];
/* ---------- Service and support ---------- */
write('support.html', {
  title: 'Service and support',
  description: 'How to get help with Mindray and Vocera equipment in New Zealand: engineers across both islands, parts, loan equipment, planned maintenance and service agreements.',
  keywords: 'service repair fault breakdown maintenance loan equipment parts calibration engineer biomedical',
  current: 'support',
  body: `<section class="band" style="padding:56px 0 72px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Service and support</span></nav>
    <div class="chs-overline" style="margin-bottom:16px">Support</div>
    <h1 class="display-2">Service and support in New Zealand</h1>
    <p class="lead" style="max-width:720px">Our own engineers, based in New Zealand, install, maintain and repair the equipment we supply. Service, training, integration and project delivery are carried out by our own staff.</p>
  </div>
</section>
<section class="sec" style="padding:64px 0 24px" id="get-help">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 24px">Get help</h2>
    <div class="card-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))">
      <article class="card orange"><div class="card-body">
        <h3>Urgent fault</h3>
        <p>If a device is not working and you need help now, call us. Our support includes a 24/7 line to New Zealand-based biomedical engineers.</p>
        <p style="margin:0"><a class="btn" href="tel:0800424797">Call ${PHONE}</a></p>
      </div></article>
      <article class="card"><div class="card-body">
        <h3>Service request or question</h3>
        <p>For something that is not urgent, such as a planned service, a part or a question about a device, send a request. We reply within one working day.</p>
        <p style="margin:0">${btn('{{r}}contact.html?topic=Service%20request', 'Send a service request', 'secondary')}</p>
      </div></article>
    </div>
  </div>
</section>
<section class="sec" style="padding:40px 0 64px" id="ready">
  <div class="wrap" style="max-width:820px">
    <h2 style="font:var(--type-h2);margin:0 0 12px">What to have ready</h2>
    <p style="margin:0 0 12px">The service request form asks for these details. The more we know, the faster the right engineer can help:</p>
    <ul class="ticks">
      <li>The product name and model, and its serial number (usually on the device label).</li>
      <li>Your hospital and department, and a name and number we can reach you on.</li>
      <li>What happened, any message on the screen, and whether the device is in clinical use or has been taken out of service.</li>
      <li>A photo of the label or screen, or a log file, if you have one. You can attach files to the enquiry form.</li>
    </ul>
    <p style="margin:16px 0 0"><strong>Please remove patient information first.</strong> Photos, screens and log files can show names, NHI numbers or dates of birth. Do not send patient information to us in a message or attachment.</p>
  </div>
</section>
<section class="sec" style="padding:8px 0 56px" id="coverage">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 12px">Where we support you</h2>
    <p style="max-width:720px;margin:0 0 24px">We support hospitals and clinics throughout New Zealand, from our base in Auckland.</p>
    <div class="mini-grid">
      <div class="mini"><h3>Auckland</h3><p>Our office and warehouse are at 6C Jack Conway Avenue, Manukau. See the <a href="{{r}}contact.html">contact page</a> for directions.</p></div>
      <div class="mini"><h3>North Island and South Island</h3><p>Our engineers work across both islands. Tell us your hospital and region when you call or send a request, and we will arrange the right engineer.</p></div>
      <div class="mini"><h3>Any time, for urgent faults</h3><p>A 24/7 line to New Zealand-based biomedical engineers: call ${PHONE}.</p></div>
    </div>
  </div>
</section>
<section class="band" style="padding:64px 0 72px" id="how-we-support">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 24px">How we support you</h2>
    <div class="mini-grid">
      <div class="mini"><h3>Local engineers</h3><p>Engineers across both islands, and a 24/7 line to New Zealand-based biomedical engineers.</p></div>
      <div class="mini"><h3>Parts and loan equipment</h3><p>New Zealand parts stock, with remote diagnostics and loan equipment while yours is being repaired.</p></div>
      <div class="mini"><h3>Planned maintenance</h3><p>Scheduled maintenance and calibration, so equipment stays in working order and records are kept.</p></div>
      <div class="mini"><h3>Service agreements</h3><p>Agreements of up to ten years, so the cost of keeping a system running is known in advance.</p></div>
      <div class="mini"><h3>Training that follows the equipment</h3><p>Our clinical educators run on-ward sessions, super-user programmes and on-demand modules. <a href="{{r}}education.html">See the education programmes</a>.</p></div>
      <div class="mini"><h3>Direct escalation</h3><p>Escalation runs from the engineer on site to the Managing Director in one step.</p></div>
    </div>
  </div>
</section>
<section class="sec" style="padding:64px 0 0" id="older-models">
  <div class="wrap" style="max-width:820px">
    <h2 style="font:var(--type-h1);margin:0 0 12px">Have an older model?</h2>
    <p style="margin:0 0 16px">Ask us about service and parts for the equipment you already have. These are the current ranges.</p>
    <ul class="feat-list">
      <li>WATO 35 and WATO 65: see <a href="{{r}}anaesthesia.html">anaesthesia systems</a></li>
      <li>uMEC: see <a href="{{r}}monitoring.html">patient monitors</a></li>
      <li>BeneVision N17 and N22: see the <a href="{{r}}monitoring/benevision-v-series.html">BeneVision V Series</a></li>
      <li>VS-900: see the <a href="{{r}}monitoring/vs9.html">VS 9</a></li>
    </ul>
  </div>
</section>
<section class="sec" style="padding:64px 0">
  <div class="wrap" style="max-width:820px">
    <h2 style="font:var(--type-h1);margin:0 0 16px">Quality and security</h2>
    <p>We are certified to ISO 9001 (quality) and ISO 27001 (information security), so how we work is audited. See <a href="{{r}}about.html">About us</a> for more on how we run support.</p>
  </div>
</section>
<section class="cta-band"><div class="wrap">
  <div><h2>Need help with a device?</h2><p>Call us for an urgent fault, or send a request and we will reply within one working day.</p></div>
  <div class="btn-row">${btn('{{r}}contact.html?topic=Service%20request', 'Send a service request', 'light lg')}<a class="btn ghost lg" href="tel:0800424797">Call ${PHONE}</a></div>
</div></section>`
});

/* ---------- Regulatory information ---------- */
write('regulatory.html', {
  title: 'Regulatory information',
  description: 'How medical devices are regulated in New Zealand by Medsafe, and what Connected Healthcare Systems can provide for the equipment it supplies.',
  keywords: 'medsafe wand regulatory regulation approval conformity declaration compliance sponsor',
  current: 'about',
  body: `<section class="band" style="padding:56px 0 48px">
  <div class="wrap" style="max-width:820px">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Regulatory information</span></nav>
    <div class="chs-overline" style="margin-bottom:16px">Regulatory</div>
    <h1 class="display-2">Regulatory information</h1>
    <p class="lead">Medical devices supplied in New Zealand are regulated by Medsafe, part of the Ministry of Health. This page explains how that works and what we can give you for the equipment we supply.</p>
  </div>
</section>
<section class="sec" style="padding:48px 0 24px">
  <div class="wrap" style="max-width:820px">
    <h2 style="font:var(--type-h1);margin:0 0 16px">How medical devices are regulated in New Zealand</h2>
    <ul class="ticks">
      <li>Medsafe does not approve medical devices before they are supplied. Instead, the <strong>sponsor</strong>, the New Zealand organisation legally responsible for a device, must notify each device on Medsafe’s WAND database (Web Assisted Notification of Devices) within the time the regulations set.</li>
      <li>Notification on WAND is not an approval or endorsement of the device by the Ministry of Health.</li>
      <li>The sponsor stays responsible for the device in New Zealand and must keep its WAND details up to date.</li>
    </ul>
    <p style="margin-top:16px">You can read more, and search the WAND database, on <a href="https://www.medsafe.govt.nz/regulatory/DevicesNew/3WAND.asp" target="_blank" rel="noopener">Medsafe’s website</a>.</p>
  </div>
</section>
<section class="band" style="padding:56px 0">
  <div class="wrap" style="max-width:820px">
    <h2 style="font:var(--type-h1);margin:0 0 16px">What you can ask us for</h2>
    <p style="margin:0 0 12px">For the model and configuration supplied in New Zealand, ask us for:</p>
    <ul class="ticks">
      <li>the WAND notification details;</li>
      <li>the manufacturer’s declaration of conformity;</li>
      <li>the approvals and standards the manufacturer holds for the model; and</li>
      <li>the intended use, warnings and instructions for use that come with the device.</li>
    </ul>
    <p style="margin-top:16px">${btn('{{r}}contact.html?topic=Product%20enquiry', 'Ask about regulatory status')}</p>
  </div>
</section>
<section class="sec" style="padding:56px 0 72px">
  <div class="wrap" style="max-width:820px">
    <h2 style="font:var(--type-h1);margin:0 0 16px">Configurations differ between countries</h2>
    <p>The same product name can be supplied with different software, accessories and approvals in different countries. A manufacturer’s own website may describe a configuration that is not supplied in New Zealand, so please ask us to confirm the configuration for your site.</p>
    <h2 style="font:var(--type-h1);margin:40px 0 16px">Reporting a problem with a device</h2>
    <p>If a device has failed, or you believe it has caused or could cause harm, call us straight away on <a href="tel:0800424797">${PHONE}</a>. Please also follow your own organisation’s incident reporting process. For other service questions, see <a href="{{r}}support.html">service and support</a>.</p>
  </div>
</section>`
});

/* ---------- Accessibility statement ---------- */
write('accessibility.html', {
  title: 'Accessibility',
  description: 'We want everyone to be able to use the Connected Healthcare Systems website. If you have trouble, tell us.',
  keywords: 'accessibility screen reader keyboard captions disability',
  current: 'about',
  body: `<section class="band" style="padding:56px 0 48px">
  <div class="wrap" style="max-width:820px">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Accessibility</span></nav>
    <div class="chs-overline" style="margin-bottom:16px">Accessibility</div>
    <h1 class="display-2">Accessibility</h1>
    <p class="lead">We want everyone to be able to use this website, including people who use a screen reader, a keyboard or other assistive technology.</p>
  </div>
</section>
<section class="sec" style="padding:48px 0 24px">
  <div class="wrap" style="max-width:820px">
    <h2 style="font:var(--type-h1);margin:0 0 16px">Videos</h2>
    <p>Product videos are made by the manufacturers and played from YouTube. Training videos on the education pages are played from Vimeo or YouTube. Captions and transcripts depend on the video, and not all of them have them. If you need the content of a video in another form, ask us.</p>
  </div>
</section>
<section class="band" style="padding:56px 0 72px">
  <div class="wrap" style="max-width:820px">
    <h2 style="font:var(--type-h1);margin:0 0 16px">Tell us about a problem</h2>
    <p>If you cannot use part of this website, or you need information in another format, call us on <a href="tel:0800424797">${PHONE}</a> or <a href="{{r}}contact.html">send us a message</a>. Tell us the page and what went wrong.</p>
  </div>
</section>`
});

/* ---------- Questions we are asked ---------- */
const FAQ = [
  ['Which brands do you supply?', 'We are the New Zealand distributor for Mindray Medical, and the representative for Vocera, now part of Stryker. See <a href="{{r}}solutions.html">all the equipment we supply</a>.'],
  ['Do you only sell equipment?', 'No. We supply, install, commission, integrate, maintain and support clinical technology for hospitals. Service, training, integration and project delivery are carried out by our own staff in New Zealand.'],
  ['Can we see a product working before we decide?', 'Yes. Choose “Demonstration” when you <a href="{{r}}contact.html?topic=Demonstration">contact us</a>, or call ' + PHONE + ', and we will arrange one.'],
  ['Can I get a brochure or the full specification?', 'Yes. Each product page has a “Request the brochure” link that starts your message for you. We reply with the brochure and the full specification for the configuration supplied in New Zealand.'],
  ['Will the monitors connect to our EMR and hospital systems?', 'The BeneVision platform connects through eGateway and HL7, and we scope, install and integrate it with your PAS and EMR. Tell us which systems you use and we will confirm what is possible. See <a href="{{r}}monitoring/egateway.html">eGateway</a>.'],
  ['Can monitor alarms reach staff on phones or badges?', 'Yes. Through Vocera Engage, secondary alarm notifications can reach Vocera badges and smartphones. Ask us how it would be set up for your wards. See <a href="{{r}}vocera.html">Vocera</a>.'],
  ['What network does Vocera need?', 'Vocera runs over your Wi-Fi network, subject to a network readiness check. Ask us about the check before you plan a rollout.'],
  ['We have BeneVision N Series monitors. Can we move to the V Series?', 'Ask us about upgrade paths from the N17 to the V Series. We will look at what you have today and what you want to keep. See the <a href="{{r}}monitoring/benevision-v-series.html">V Series</a>.'],
  ['How do I book education?', 'Choose “Education booking” when you <a href="{{r}}contact.html?topic=Education%20booking">contact us</a>, or call. Tell us which staff and shifts to cover and we will plan sessions around your roster. Programmes include on-ward sessions, super-user programmes and on-demand modules, delivered by our New Zealand clinical educators. See the <a href="{{r}}education.html">programmes</a>.'],
  ['Do you offer service agreements?', 'Yes. We offer planned maintenance and calibration, with agreements of up to ten years.'],
  ['How quickly will you reply?', 'We reply to enquiries within one working day. For an urgent fault, please call ' + PHONE + '.'],
  ['Can I send you a photo or log file of a fault?', 'Yes. The enquiry form accepts up to five files (PDF, Word, Excel, text or image files, 5 MB each and 10 MB in total). Please remove patient information first, because screens and log files can show names, NHI numbers or dates of birth.'],
  ['What is the regulatory status of a product?', 'Medical devices in New Zealand are notified to Medsafe by the sponsor. Features and availability can vary by model, contact us for more information. Read <a href="{{r}}regulatory.html">our regulatory information</a>, then ask us for the status of the configuration supplied in New Zealand.'],
  ['Can I ask about several products in one enquiry?', 'Yes. On a product page choose “Add to enquiry list”, add the others you are comparing, then open your list and send one enquiry that covers them all.'],
  ['Where are you based?', '6C Jack Conway Avenue, Manukau, Auckland 2104. All 36 of our people live and work in New Zealand. <a href="https://www.google.com/maps/search/?api=1&amp;query=6C+Jack+Conway+Avenue+Manukau+Auckland" target="_blank" rel="noopener">View on a map (opens in a new tab)</a>.']
];
write('faq.html', {
  title: 'Questions we are asked',
  description: 'Answers to common questions about Mindray and Vocera equipment in New Zealand: demonstrations, brochures, integration, service agreements and education.',
  keywords: 'faq frequently asked questions help how do I',
  faq: FAQ,
  body: `<section class="band" style="padding:56px 0 64px">
  <div class="wrap" style="max-width:820px">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Questions we are asked</span></nav>
    <div class="chs-overline" style="margin-bottom:16px">Help</div>
    <h1 class="display-2">Questions we are asked</h1>
    <p class="lead" style="margin:0">Short answers to what buyers, clinicians and IT teams ask us most. If yours is not here, call <a href="tel:0800424797">${PHONE}</a> or <a href="{{r}}contact.html">send us a message</a>.</p>
  </div>
</section>
<section class="sec" style="padding:48px 0 88px">
  <div class="wrap" style="max-width:820px">
    <h2 class="sr">Questions and answers</h2>
${FAQ.map(([q, a]) => `    <details class="faq"><summary>${esc(q)}</summary><div class="faq-a"><p>${a}</p></div></details>`).join('\n')}
  </div>
</section>
<section class="cta-band"><div class="wrap">
  <div><h2>Still have a question?</h2><p>Tell us what you need and we will reply within one working day.</p></div>
  <div class="btn-row">${btn('{{r}}contact.html', 'Send an enquiry', 'light lg')}<a class="btn ghost lg" href="tel:0800424797">Call ${PHONE}</a></div>
</div></section>`
});

write('search.html', {
  title: 'Search',
  description: 'Search the Connected Healthcare Systems website, or browse every product from A to Z.',
  current: 'search',
  body: `<section class="band" style="padding:56px 0 64px">
  <div class="wrap" style="max-width:820px">
    <div class="chs-overline" style="margin-bottom:16px">Search</div>
    <h1 class="display-2">Find a product or page</h1>
    <form class="search-form" role="search" action="{{r}}search.html" method="get" data-index="{{r}}search-index.json">
      <label class="sr" for="q">Search the website</label>
      <input id="q" name="q" type="search" placeholder="For example: V700, ventilator, badge" autocomplete="off">
      <button class="btn lg" type="submit">Search</button>
    </form>
    <noscript><p class="search-status">Search needs JavaScript. You can still find every product in the A to Z list below.</p></noscript>
    <p id="search-status" role="status" class="search-status"></p>
    <ul id="search-results" class="results"></ul>
  </div>
</section>
<section class="sec" id="a-to-z">
  <div class="wrap" style="max-width:820px">
    <h2 class="h-lg" style="font:var(--type-display-2);margin:0 0 16px">Products from A to Z</h2>
    <p class="az-jump" aria-label="Jump to letter">${azLetters.map((l) => `<a href="#az-${l}">${l}</a>`).join('')}</p>
${azLetters.map((l) => `    <h3 id="az-${l}" class="az-h">${l}</h3>
    <ul class="az-list">
${AZ.filter((p) => p.name[0].toUpperCase() === l).map((p) => `      <li><a href="{{r}}${p.href}">${esc(p.name)}</a><span>${esc(p.area)}</span></li>`).join('\n')}
    </ul>`).join('\n')}
  </div>
</section>`
});
/* Words people type that the pages do not use (US spellings, clinical terms, device types). Each rule is tested against the page title,
   summary and keywords; `body` rules are tested against the whole page text. Matches add the words to the page's search keywords. */
const SYNONYMS = [
  [/anaesth/i, 'anesthesia anesthetic anesthesiology anaesthetic anaesthesia machine workstation theatre theater'],
  [/radiolog|digieye|mobieye/i, 'x-ray xray x ray radiography radiograph dicom digital radiography imaging detector'],
  [/minimally invasive|insufflat|laparosc|hypixel|\bux[0-9]\b|\bhd3\b|\bhs-50/i, 'laparoscopy laparoscopic endoscopy endoscope camera keyhole surgery insufflation'],
  [/monitor|oximet|\bvs[ -]?[0-9]|\bpm-60|mwear/i, 'spo2 oxygen saturation pulse nibp blood pressure vital signs', 'title'],
  [/vocera|badge/i, 'nurse call clinical communication smartphone handset hands-free alarm notification', 'title'],
  ...(SHOW_INFUSION ? [[/infusion|benefusion/i, 'syringe pump infusion pump volumetric iv drug delivery']] : []),
  [/electrocardio|ecg|r300|r700/i, 'ecg ekg electrocardiogram 12-lead 12 lead resting'],
  [/hyled|surgical light|operating light/i, 'theatre light theater light operating light surgical lamp'],
  [/ventilat/i, 'ventilator ventilation breathing icu respiratory neonatal'],
  [/defibrillat|\baeds?\b|beneheart (c|d)/i, 'defib defibrillator aed shock cardiac arrest resuscitation'],
  [/pendant|hyport/i, 'ceiling pendant medical supply unit gas outlets'],
  [/telemetry|tm80/i, 'wireless wearable ambulatory'],
  [/^(support|service|faq)/i, 'maintenance repair fault loan equipment service agreement spare parts', 'title'],
  [/^education/i, 'training course learning super-user on-site education booking', 'title']
];
const BODY_SYNONYMS = [[/ultrasound/i, 'ultrasound']];
// Everyday words for what a device does, for visitors who don't know model names. Matched on the page's address, so a word only
// lands on the pages listed. Add a word only where the page's own content supports it.
const TASK_SYNONYMS = [
  [/^anaesthesia\//, 'intubation intubate airway sleep gas vaporiser high flow hfnc'],
  [/^anaesthesia\/(mindray-a[57]\/)?$/, 'jet ventilation'],
  [/^ventilation\//, 'intubation intubated airway life support'],
  [/^ventilation\/(tv80\/|nb350\/)$/, 'cpap'],
  [/^ventilation\/((nb350|sv900-sv700)\/)?$/, 'high flow hfnc'],
  [/^ventilation\/nb350\//, 'premature prem baby infant neonate newborn nicu'],
  [/^defibrillators\//, 'heart attack'],
  [/^electrocardiography\//, 'heart attack heart trace tracing rhythm cardiac'],
  [/^monitoring\/(benevision-(v|n1|mri)|epm|mwear|tm80|$)/, 'heart rate rhythm heart monitor cardiac'],
  [/^monitoring\/benevision-(v-series|vmax|v700|v500|v200)\//, 'sepsis brain neuro'],
  [/^infusion\//, 'drip iv fluids medication'],
  [/^minimally-invasive-surgery\/(ep300|up700)\//, 'cautery diathermy cutting coagulation electrosurgery'],
  [/^minimally-invasive-surgery\/hs-50f\//, 'smoke co2 gas inflation'],
  [/^surgical\/mindray-dor\//, 'recording video streaming integration'],
  [/^about\//, 'veterinary vet animal']
];
const searchKeywords = (e) => {
  const hay = `${e.t} ${e.d} ${e.k || ''}`;
  const extra = SYNONYMS.filter(([re, , only]) => re.test(only ? e.t : hay)).map(([, w]) => w);
  extra.push(...TASK_SYNONYMS.filter(([re]) => re.test(e.u)).map(([, w]) => w));
  try {
    const text = fs.readFileSync(path.join(ROOT, e.u === '' ? 'index.html' : path.join(e.u, 'index.html')), 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ');
    for (const [re, w] of BODY_SYNONYMS) if (re.test(text)) extra.push(w);
  } catch { /* no page for this entry */ }
  return [...new Set(`${e.k || ''} ${extra.join(' ')}`.split(/\s+/).filter(Boolean))].join(' ');
};
// The index the search page loads. Titles, summaries and keywords only; no personal data.
fs.writeFileSync(path.join(ROOT, 'search-index.json'), JSON.stringify(
  [...SEARCH, ...AZ.map((p) => ({ t: p.name, u: p.href.replace(/\.html$/, '/'), d: p.area, k: '' }))]
    .filter((e, i, all) => all.findIndex((o) => o.u === e.u) === i)
    .map((e) => ({ ...e, k: searchKeywords(e) }))
));
console.log('wrote search-index.json');

/* ---------- Files search engines and browsers expect ---------- */
const urlOf = (f) => `${SITE_URL}/${f === 'index.html' ? '' : f.replace(/index\.html$/, '')}`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...new Set(PAGES)].sort().map((f) => `  <url><loc>${urlOf(f)}</loc></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log('wrote sitemap.xml and robots.txt');

// /.well-known/security.txt (RFC 9116): where to tell us about a security problem. The date is the end of next year, so it stays the same all year.
fs.mkdirSync(path.join(ROOT, '.well-known'), { recursive: true });
fs.writeFileSync(path.join(ROOT, '.well-known', 'security.txt'), `Contact: ${SITE_URL}/contact/\nExpires: ${new Date().getUTCFullYear() + 1}-12-31T00:00:00.000Z\nPreferred-Languages: en\nCanonical: ${SITE_URL}/.well-known/security.txt\n`);
console.log('wrote .well-known/security.txt');

/* ---------- Launch files: only when SITE_URL is the final address ---------- */
// welcome/ is written by hand, so the build adds its staging noindex and takes it off again at go-live.
const welcomeFile = path.join(ROOT, 'welcome', 'index.html');
const welcomeHtml = fs.readFileSync(welcomeFile, 'utf8');
const welcomeBare = welcomeHtml.replace(/<meta name="robots"[^>]*>\r?\n/g, '');
const welcomeOut = IS_LIVE ? welcomeBare : welcomeBare.replace(/<meta name="viewport"[^>]*>(\r?\n)/, (tag, nl) => tag + '<meta name="robots" content="noindex, nofollow">' + nl);
if (welcomeOut !== welcomeHtml) fs.writeFileSync(welcomeFile, welcomeOut);

// CNAME tells GitHub Pages which custom domain to serve. Redirect pages keep the old Wix addresses working (GitHub Pages cannot send a 301).
// Redirect pages carry a marker, so switching back to staging removes exactly the files this step wrote.
const MARK = '<!-- chs-redirect -->';
const isMarked = (d) => { try { return fs.readFileSync(path.join(d, 'index.html'), 'utf8').includes(MARK); } catch { return false; } };
const cnameFile = path.join(ROOT, 'CNAME');
if (IS_LIVE) fs.writeFileSync(cnameFile, new URL(SITE_URL).host + '\n');
else if (fs.existsSync(cnameFile)) fs.unlinkSync(cnameFile);
const pageSet = new Set(PAGES);
let redirected = 0;
for (const [oldPath, target] of Object.entries(REDIRECTS)) {
  const dir = path.join(ROOT, oldPath);
  if (!IS_LIVE) { if (isMarked(dir)) fs.rmSync(dir, { recursive: true }); continue; }
  if (target && !pageSet.has(target + 'index.html')) throw new Error(`redirects.mjs: "${oldPath}" points at "${target}", which is not a page`);
  if (fs.existsSync(dir) && !isMarked(dir)) throw new Error(`redirects.mjs: "${oldPath}" is already a real page or folder; remove it from the list`);
  const to = `${SITE_URL}/${target}`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), `<!DOCTYPE html>
${MARK}
<html lang="en-NZ"><head><meta charset="utf-8"><title>This page has moved | ${SITE}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="canonical" href="${to}">
<meta http-equiv="refresh" content="0; url=${to}">
</head><body><p>This page has moved to <a href="${to}">${to}</a>.</p></body></html>
`);
  redirected++;
}
console.log(IS_LIVE ? `wrote CNAME and ${redirected} redirect pages` : 'staging address: no CNAME or redirect pages');

// 404.html: GitHub Pages and most hosts show it for an address that does not exist. It can appear at any depth, so every link is absolute.
fs.writeFileSync(path.join(ROOT, '404.html'), layout({
  file: '404.html', rootUrl: `${SITE_URL}/`, noindex: true,
  title: 'Page not found',
  description: 'That page could not be found. Search the site, browse the product areas or call us.',
  body: `<section class="band" style="padding:72px 0 80px">
  <div class="wrap" style="max-width:820px">
    <div class="chs-overline" style="margin-bottom:16px">Page not found</div>
    <h1 class="display-2">We could not find that page</h1>
    <p class="lead" style="margin:20px 0 28px">The address may have changed or been typed slightly differently. Try one of these, or call us on <a href="tel:0800424797">${PHONE}</a> and we will point you to the right place.</p>
    <p style="display:flex;flex-wrap:wrap;gap:12px;margin:0 0 40px">${btn('{{r}}search.html', 'Search the site')}${btn('{{r}}solutions.html', 'Browse solutions', 'secondary')}${btn('{{r}}contact.html', 'Contact us', 'secondary')}</p>
    <h2 style="font:var(--type-h3);margin:0 0 12px">Product areas</h2>
    <ul class="az-list">
${AREAS.map(([h, t]) => `      <li><a href="{{r}}${h}">${t}</a></li>`).join('\n')}
    </ul>
  </div>
</section>`
}));
console.log('wrote 404.html');
