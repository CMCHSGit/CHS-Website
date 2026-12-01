// Generates the static pages. Run from the project root: node tools/build.mjs
// Output is plain HTML/CSS/JS, so the site can be hosted anywhere. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GROUPS, PRODUCTS } from './products.mjs';
import { CATEGORIES, VENTILATION, VOCERA, EDUCATION } from './catalog.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'Connected Healthcare Systems';
const PHONE = '0800 424 797';

// Marketing draft items that need confirming before they are published. Set to true to show them.
const SHOW_STATS = false; // "25+ years", "4,000+ devices", "24/7", "100%" strip on the home page
const SHOW_NEWS = false;  // the four dated news items on the home page

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const NAV = [
  ['index.html', 'Home', 'home'],
  ['solutions.html', 'Solutions', 'solutions'],
  ['education.html', 'Education', 'education'],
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

function layout({ file, title, description, section, current, body }) {
  const depth = file.split('/').length - 1;
  const r = '../'.repeat(depth);
  const fullTitle = title === SITE ? SITE : `${title} | ${SITE}`;
  const nav = NAV.map(([href, label, id]) => {
    const attr = current === id ? ' aria-current="page"' : '';
    const cls = section === id && current !== id ? ' is-section' : '';
    return `<a class="navlink${cls}" href="${r}${href}"${attr}>${label}</a>`;
  }).join('\n      ');
  const html = `<!doctype html>
<html lang="en-NZ" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="icon" type="image/png" href="${r}assets/logo/logo-mark.png">
<link rel="stylesheet" href="${r}css/styles.css">
<script>document.documentElement.classList.remove('no-js')</script>
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>
<header class="site-header">
  <div class="hdr-in">
    <a class="logo-link" href="${r}index.html" aria-label="${SITE}, home"><img src="${r}assets/logo/logo-full-colour.png" alt="${SITE}" width="176" height="84"></a>
    <nav class="hdr-nav" aria-label="Main">
      ${nav}
    </nav>
  </div>
  <div class="stripe-rule t4" aria-hidden="true"><span></span><span></span><span></span></div>
</header>
<main id="main">
${body.replaceAll('{{r}}', r)}
</main>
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
      <a href="${r}monitoring.html">Patient monitoring</a>
      <a href="${r}anaesthesia.html">Anaesthesia</a>
      <a href="${r}ventilation.html">Ventilation</a>
      <a href="${r}defibrillators.html">Defibrillators and AEDs</a>
      <a href="${r}electrocardiography.html">Electrocardiography</a>
      <a href="${r}surgical.html">Surgical</a>
      <a href="${r}pendants.html">Pendants</a>
      <a href="${r}vocera.html">Vocera Voice</a>
    </div>
    <div class="ft-col">
      <div class="chs-overline">Connected Healthcare</div>
      <a href="${r}patient-journey.html">Patient journey</a>
      <a href="${r}education.html">Education</a>
      <a href="${r}about.html">About us</a>
      <a href="${r}contact.html">Contact us</a>
    </div>
  </div>
  <div class="ft-base"><div>
    <span>© ${SITE}. New Zealand owned and operated.</span>
    <span class="social">${SOCIAL.map(([n, u]) => `<a href="${u}" rel="noopener">${n}</a>`).join('')}</span>
  </div></div>
</footer>
<script src="${r}js/site.js" defer></script>
</body>
</html>
`;
  // Clean URLs: internal links to page.html become page/ (index.html becomes the folder above)
  return html.replace(/href="((?:\.\.\/)*)([A-Za-z0-9_\/-]+)\.html([#?][^"]*)?"/g, (m, pre, p, tail) => {
    tail = tail || '';
    if (p === 'index') return `href="${pre || './'}${tail}"`;
    return `href="${pre}${p}/${tail}"`;
  });
}

function write(file, opts) {
  // page.html is written as page/index.html so addresses have no extension
  const outFile = file === 'index.html' ? file : file.replace(/\.html$/, '/index.html');
  const out = path.join(ROOT, outFile);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, layout({ file: outFile, ...opts }));
  console.log('wrote', outFile);
}

const sizeOf = (f) => {
  const b = fs.statSync(path.join(ROOT, 'assets/docs', f)).size;
  return b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.round(b / 1024)} KB`;
};

/* ---------- Shared bits ---------- */
const arrowLink = (href, text) => `<a class="ext" href="${href}">${text}</a>`;
const btn = (href, text, cls = '') => `<a class="btn ${cls}" href="${href}">${text}</a>`;

const TAGLINES = {
  'benevision-n1': 'Travels with the patient and docks as a module, so there is no data gap on handover.',
  tm80: 'Wearable telemetry with a bedside-quality waveform on the move.',
  epm: 'Straightforward monitoring for general wards, day-stay and recovery.',
  vs9: 'Spot-check and continuous vitals with EWS scoring at the bedside.'
};

function productCard(p, r = '', dir = 'monitoring') {
  const group = p.group === 'vitals' ? 'green' : p.group === 'mid' ? 'orange' : '';
  const imgCls = `card-img ${p.imageFit || ''}`;
  const line = p.tagline || TAGLINES[p.slug] || p.short;
  return `<article class="card ${group}">
  <div class="${imgCls}"><img src="${r}${p.image}" alt="${esc(p.imageAlt)}" loading="lazy"></div>
  <div class="card-body">
    <div><span class="badge ${p.brand === 'Vocera' ? 'green' : 'purple'}">${p.brand || 'Mindray'}</span></div>
    <h3>${esc(p.name)}</h3>
    <p>${esc(line)}</p>
    ${arrowLink(`${r}${dir}/${p.slug}.html`, 'View ' + esc(p.name))}
  </div>
</article>`;
}

const tile = ({ href, img, alt, cls = '', badge, title, text }) => `<a class="tile" href="${href}">
  <div class="ph ${cls}"><img src="{{r}}${img}" alt="${esc(alt)}" loading="lazy"></div>
  <div class="tb">${badge ? `<span class="badge ${badge === 'Vocera' ? 'green' : 'purple'}">${badge}</span>` : ''}<h3>${title}</h3><p>${text}</p></div>
</a>`;

/* ---------- Monitor alarms to nurses' badges (shared section) ---------- */
const alarmsSection = ({ band = false, headingTag = 'h2' } = {}) => `<section class="${band ? 'band ' : ''}sec" id="alarms">
  <div class="wrap">
    <div class="sec-head"><div>
      <div class="chs-overline" style="margin-bottom:16px">Monitoring and Vocera together</div>
      <${headingTag}>Alarms that go straight to the nurse’s badge</${headingTag}>
      <p>At New Zealand sites today, alarms from Mindray patient monitors go straight to the badge worn by the nurse looking after that patient. Nobody has to be at the bedside or the central station to hear them.</p>
    </div></div>
    <ol class="flow3">
      <li><b>The monitor raises an alarm</b><span>A BeneVision monitor detects a clinically important change, for example SpO₂ low on Bed 4.</span></li>
      <li><b>Vocera routes it</b><span>Vocera alarm management, an event-driven solution designed to reduce interruption fatigue, sends it to the right clinician.</span></li>
      <li><b>The badge alerts the nurse</b><span>The B3000N or Smart Badge the nurse is already wearing shows the bed and the alarm, so they can respond straight away.</span></li>
    </ol>
    <ul class="feat-list" style="max-width:760px;margin-top:32px">
      <li>The right clinician is alerted, rather than every nurse in earshot.</li>
      <li>Fewer interruptions on the ward, because routine alarms are not sounded for everyone.</li>
      <li>Works over the Wi-Fi you already have, and alarms can also go to smartphones.</li>
    </ul>
    <div class="btn-row" style="margin-top:32px">${btn('{{r}}contact.html?product=' + encodeURIComponent('monitor alarms to Vocera badges'), 'Ask about alarm integration')}${btn('{{r}}vocera.html', 'About Vocera Voice', 'secondary')}</div>
  </div>
</section>`;

/* ---------- Home ---------- */
const SLIDES = [
  { img: 'assets/img/monitors/v-series-range.jpg', kind: 'cut', alt: 'The Mindray BeneVision V Series range of patient monitors: VMAX, V700, V500 and V200', kicker: 'Patient monitoring', title: 'Monitoring that follows the patient, wherever they are in the hospital', text: 'The Mindray BeneVision V Series puts a large, clear view of the patient at every high-acuity bedside, with the N1 to travel with them. Installed, integrated and supported by our New Zealand team.', ctas: [['{{r}}monitoring.html', 'Explore monitoring', 'light'], ['{{r}}contact.html', 'Talk to us', 'ghost']] },
  { img: 'assets/img/a9-theatre.jpg', pos: '72% 45%', alt: 'Anaesthetist at a Mindray A9 workstation', kicker: 'Anaesthesia', title: 'The A9 workstation, ready for your theatre list', text: 'Low-flow tools, integrated monitoring and a workflow anaesthetists trust, with commissioning and clinical education included as standard.', ctas: [['{{r}}anaesthesia/mindray-a9.html', 'Explore the A9', 'light']] },
  { img: 'assets/img/journey-ward.webp', pos: 'center 30%', alt: 'Care team communicating with Vocera devices', kicker: 'Vocera voice', title: 'Hands-free communication for busy wards', text: 'Call a colleague by name, route monitor alarms to the right clinician and cut interruption noise, over the Wi-Fi you already have.', ctas: [['{{r}}vocera.html', 'Discover Vocera', 'light']] }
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
      <div class="slide-media${s.kind === 'cut' ? ' cut' : ''}"><img src="{{r}}${s.img}" alt="${esc(s.alt)}"${i === 0 ? '' : ' loading="lazy"'}${s.pos ? ` style="object-position:${s.pos}"` : ''}></div>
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
  description: 'Connected Healthcare Systems is the New Zealand distributor of Mindray patient monitoring, anaesthesia, ventilation and resuscitation equipment, and Vocera clinical communication.',
  current: 'home',
  body: `${carousel}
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
        <h2>Technology that connects patients, clinicians and care</h2>
        <p>From the emergency department to the operating theatre, we supply, install and support the equipment New Zealand clinicians rely on every day.</p>
      </div>
      ${btn('{{r}}solutions.html', 'View all solutions', 'secondary')}
    </div>
    <div class="tile-grid">
${[
    tile({ href: '{{r}}monitoring.html', img: 'assets/img/solution-monitoring.jpg', alt: 'The Mindray BeneVision V Series range of patient monitors', cls: 'tint', badge: 'Mindray', title: 'Patient monitoring', text: 'BeneVision V Series, N1, ePM, VS 9 and telemetry' }),
    tile({ href: '{{r}}anaesthesia.html', img: 'assets/img/a9-anaesthesia.jpg', alt: 'Mindray A9 anaesthesia workstation', badge: 'Mindray', title: 'Anaesthesia', text: 'A9, A7, A5 and A3 anaesthesia systems' }),
    tile({ href: '{{r}}ventilation.html', img: 'assets/img/solution-ventilation.jpg', alt: 'Mindray SV900 ventilator', badge: 'Mindray', title: 'Ventilation', text: 'SV600, SV800 and SV900 critical care ventilators' }),
    tile({ href: '{{r}}defibrillators.html', img: 'assets/img/products/defib-d1.jpg', alt: 'Mindray BeneHeart D1 Pro AED showing animated guidance on its screen', badge: 'Mindray', title: 'Defibrillators and AEDs', text: 'C series and D1 Pro AEDs, D30 and D60 defibrillators' }),
    tile({ href: '{{r}}vocera.html', img: 'assets/img/vocera-smart-badge.jpg', alt: 'Clinician wearing a Vocera Smart Badge', cls: 'cover', badge: 'Vocera', title: 'Voice communication', text: 'Smart Badge, B3000N and alarm routing' }),
    tile({ href: '{{r}}electrocardiography.html', img: 'assets/img/solution-ecg.jpg', alt: 'Mindray BeneHeart R700 electrocardiograph', badge: 'Mindray', title: 'Electrocardiography', text: 'BeneHeart R300 and R700 ECG systems' }),
    tile({ href: '{{r}}surgical.html', img: 'assets/img/hybase-table.jpg', alt: 'Mindray HyBase operating table', badge: 'Mindray', title: 'Surgical', text: 'HyBase operating tables and HyLED surgical lights' }),
    tile({ href: '{{r}}pendants.html', img: 'assets/img/products/hyport-r80b.jpg', alt: 'Mindray HyPort R80 ICU medical supply unit', badge: 'Mindray', title: 'Pendants', text: 'HyPort P30/P60 surgical and R80 ICU pendants' })
  ].join('\n')}
    </div>
  </div>
</section>
${alarmsSection({ band: true })}
<section class="sec">
  <div class="wrap split">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">One patient, three rooms</div>
      <h2 class="h-lg">Follow a patient through the hospital</h2>
      <p class="lead">Scroll from the Emergency Department, through theatre, to recovery, and see which Mindray and Vocera equipment is doing the work at each step.</p>
      ${btn('{{r}}patient-journey.html', 'Follow the journey')}
    </div>
    <img class="fig" src="{{r}}assets/img/journey-theatre.jpg" alt="An anaesthetist at the anaesthesia station while the surgical team operates" loading="lazy">
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <div class="chs-overline" style="margin-bottom:16px">Service, support and education</div>
        <h2>The equipment is only half of it</h2>
        <p>Our engineers and clinical educators are based here, so training, servicing and parts don’t wait on an offshore queue.</p>
      </div>
    </div>
    <div class="three-up">
      <article class="card"><div class="card-body"><h3>Clinical education</h3><p>On-ward sessions, super-user programmes and on-demand modules for every device we supply, from the V Series monitors to the A9.</p>${arrowLink('{{r}}education.html', 'Browse education →')}</div></article>
      <article class="card green"><div class="card-body"><h3>Technical support</h3><p>A 24/7 line to NZ-based biomedical engineers, remote diagnostics and loan equipment while yours is in the workshop.</p>${arrowLink('{{r}}contact.html', 'Log a service request →')}</div></article>
      <article class="card orange"><div class="card-body"><h3>Lifecycle and warranty</h3><p>Planned maintenance, calibration and end-of-life advice so your fleet stays compliant and budget-predictable.</p>${arrowLink('{{r}}contact.html', 'Ask about service plans →')}</div></article>
    </div>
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
<section class="sec">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <div class="chs-overline" style="margin-bottom:16px">About us</div>
        <h2>We connect patients, lives and health, bringing world-class medical technology to New Zealand clinicians, and staying beside them long after installation.</h2>
      </div>
      <div class="btn-row">${btn('{{r}}about.html', 'Our story')}${btn('{{r}}contact.html', 'Meet the team', 'secondary')}</div>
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
  description: 'Follow one patient from the Emergency Department through theatre to the post-anaesthetic ward and see which Mindray and Vocera equipment does the work at each step.',
  section: 'solutions',
  body: `<section class="band journey-intro">
  <div class="wrap">
    <div class="chs-overline" style="margin-bottom:16px">One patient, three rooms</div>
    <h1 class="display-2">Follow a patient through the hospital</h1>
    <p class="lead" style="margin:0">Scroll to move from the Emergency Department, through theatre, to recovery. At each step you will see which Mindray and Vocera equipment is doing the work.</p>
  </div>
</section>
<section id="journey" class="band" aria-label="Patient journey">
  <div id="stage">
    <div class="rail" aria-hidden="true">
      <div class="chs-overline" style="left:-10px">Emergency Department</div>
      <div class="chs-overline" style="left:50%;transform:translateX(-50%)">Theatres</div>
      <div class="chs-overline" style="right:-10px">Post-anaesthetic ward</div>
      <div class="track"></div><div class="fill"></div>
      <div class="node" style="left:0"><i style="opacity:var(--o1)"></i></div>
      <div class="node" style="left:50%"><i style="opacity:var(--o2)"></i></div>
      <div class="node" style="left:100%"><i style="opacity:var(--o3)"></i></div>
      <div class="marker"></div>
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
          <p>In theatre the N1 docks into the Mindray A9 anaesthesia system, so the patient’s monitoring carries on into the case. The patient is positioned on the operating table.</p>
          <div class="prow"><b>Mindray A9</b><span>Automatic Controlled Anaesthesia: set a target end-tidal agent concentration and FiO₂, and the system adjusts fresh gas and vaporiser output.</span></div>
          <div class="prow"><b>BeneVision N1</b><span>Docks into the A9, then travels on with the patient afterwards.</span></div>
          <div class="prow"><b>Mindray HyBase</b><span>Operating tables from the Mindray surgical range, alongside HyLED lights and HyPort supply units.</span></div>
        </div>
        <div class="panel" style="opacity:var(--o3)" aria-hidden="true">
          <div class="chs-overline">Stage 3 of 3</div>
          <h2 style="font:var(--type-h1);margin:0 0 12px">Post-anaesthetic ward</h2>
          <p>In recovery, an alarm should not depend on someone walking past the bed. Monitor alarms can be routed through Vocera to the badge the clinician is already wearing.</p>
          <div class="prow"><b>Vocera alarm management</b><span>An event-driven alarm solution designed to reduce interruption fatigue.</span></div>
          <div class="prow"><b>Vocera B3000N badge</b><span>Wearable badge with a call button, voice calls and secure messages of up to 256 characters.</span></div>
          <div class="prow"><b>Vocera Smart Badge</b><span>2.4-inch touchscreen, a dedicated panic button and secure messages with no character limit.</span></div>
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
</section>`
});

/* ---------- Solutions ---------- */
const solCard = ({ id, accent = '', badge = 'Mindray', badgeCls = 'purple', img, imgCls = '', imgAlt, title, text, extra = '', href, linkText }) => `<article class="card ${accent}" id="${id}">
  ${img ? `<div class="card-img ${imgCls}"><img src="{{r}}${img}" alt="${esc(imgAlt)}" loading="lazy"></div>` : ''}
  <div class="card-body">
    <div><span class="badge ${badgeCls}">${badge}</span></div>
    <h3>${title}</h3>
    <p>${text}</p>
    ${extra}
    ${arrowLink(href, linkText)}
  </div>
</article>`;
write('solutions.html', {
  title: 'Solutions',
  description: 'Mindray patient monitoring, anaesthesia, ventilation, defibrillation, electrocardiography and surgical equipment, and Vocera Voice, supplied across New Zealand.',
  current: 'solutions',
  body: `<section class="sec">
  <div class="wrap">
    <div class="chs-overline" style="margin-bottom:16px">Solutions</div>
    <h1 class="display-2">Equipment we supply across New Zealand</h1>
    <p class="lead" style="max-width:680px;margin-bottom:48px">We are the New Zealand distributor for Mindray Medical, and the representative for Vocera Communication Systems.</p>
    <div class="card-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))">
${[
    solCard({ id: 'monitoring', img: 'assets/img/solution-monitoring.jpg', imgCls: 'tint', imgAlt: 'The Mindray BeneVision V Series range of patient monitors, including the portrait VMAX', title: 'Patient monitoring', text: 'High acuity: BeneVision V Series (VMAX, V700, V500 and V200, with the wireless MRV Pod) and the N1 transport monitor. Mid acuity: TM80 telemetry and ePM. Vital signs: VS 9, VS-600 and PM-60.', extra: '<p style="font:var(--type-body-sm)">The V Series is the bedside range. The VS 9 and VS-600 belong to the separate Vital Sign range.</p>', href: '{{r}}monitoring.html', linkText: 'See all monitors' }),
    solCard({ id: 'anaesthesia', img: 'assets/img/a9-anaesthesia.jpg', imgAlt: 'Mindray A9 anaesthesia system', title: 'Anaesthesia', text: 'A9, A7, A5 and A3 anaesthesia systems. The A9 adds Automatic Controlled Anaesthesia, which works towards a target end-tidal agent concentration and FiO₂.', href: '{{r}}anaesthesia.html', linkText: 'See anaesthesia systems' }),
    solCard({ id: 'ventilation', img: 'assets/img/solution-ventilation.jpg', imgAlt: 'Mindray SV900 ventilator', title: 'Ventilation', text: 'SV600, SV800 and SV900 ventilators with modes for neonatal, paediatric and adult patients, and tools including Adaptive Minute Ventilation, IntelliCycle, CPRV and PulmoSight.', href: '{{r}}ventilation.html', linkText: 'See ventilators' }),
    solCard({ id: 'defibrillation', img: 'assets/img/products/defib-d1.jpg', imgAlt: 'Mindray BeneHeart D1 Pro AED showing animated guidance on its screen', title: 'Defibrillators and AEDs', text: 'BeneHeart C series and D1 Pro AEDs, and the BeneHeart D30 and D60 defibrillators.', href: '{{r}}defibrillators.html', linkText: 'See defibrillators and AEDs' }),
    solCard({ id: 'ecg', img: 'assets/img/solution-ecg.jpg', imgAlt: 'Mindray BeneHeart R700 electrocardiograph', title: 'Electrocardiography', text: 'BeneHeart R300 and R700 from the R Series electrocardiograph range.', href: '{{r}}electrocardiography.html', linkText: 'See electrocardiographs' }),
    solCard({ id: 'surgical', img: 'assets/img/hybase-table.jpg', imgAlt: 'Mindray HyBase operating table', title: 'Surgical', text: 'HyBase operating tables and HyLED C and HyLED X surgical lights.', href: '{{r}}surgical.html', linkText: 'See surgical equipment' }),
    solCard({ id: 'pendants', img: 'assets/img/products/hyport-r80b.jpg', imgAlt: 'Mindray HyPort R80 ICU medical supply unit', title: 'Pendants', text: 'HyPort P30/P60 surgical pendants and the HyPort R80 ICU medical supply unit.', href: '{{r}}pendants.html', linkText: 'See pendants' }),
    solCard({ id: 'vocera', accent: 'green', badge: 'Vocera', badgeCls: 'green', img: 'assets/img/vocera-smart-badge.jpg', imgCls: 'dark cover', imgAlt: 'A clinician wearing a Vocera Smart Badge', title: 'Vocera Voice', text: 'Hands-free clinical communication for hospitals and residential aged care: the B3000N and Smart Badge, alarm management, clinical communication software and system integration.', href: '{{r}}vocera.html', linkText: 'See Vocera Voice' })
  ].join('\n')}
    </div>
    <p style="margin:48px 0 0;font:var(--type-body-lg)">Want to see how the equipment works together? <a href="{{r}}patient-journey.html">Follow a patient’s journey</a> from the Emergency Department to recovery.</p>
  </div>
</section>`
});

/* ---------- Monitoring hub ---------- */
const overview = PRODUCTS.find((p) => p.slug === 'benevision-v-series');
write('monitoring.html', {
  title: 'Patient monitoring',
  description: 'The Mindray patient monitoring range from Connected Healthcare Systems: BeneVision V Series bedside monitors, the N1 transport monitor, TM80 telemetry, ePM, VS 9, VS-600 and PM-60.',
  section: 'solutions',
  body: `<section class="page-hero">
  <img src="{{r}}assets/img/solution-monitoring.jpg" alt="">
  <div class="shade"></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}index.html">Home</a><span aria-hidden="true">/</span><a href="{{r}}solutions.html">Solutions</a><span aria-hidden="true">/</span><span aria-current="page">Patient monitoring</span></nav>
    <h1>Patient monitoring</h1>
    <p>One monitoring platform that follows the patient, from ambulance handover through theatre, ICU and the general ward.</p>
  </div>
</section>
<div class="subnav"><div class="wrap" role="navigation" aria-label="On this page">
  <a href="#overview">Overview</a><a href="#range">Product range</a><a href="#central">Central monitoring</a><a href="{{r}}education.html">Education</a><a href="{{r}}contact.html">Support</a>
</div></div>
<section class="sec" id="overview">
  <div class="wrap split" style="align-items:start">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Overview</div>
      <h2 class="h-lg">Continuity of data, wherever the patient goes</h2>
      <p class="lead" style="max-width:none">Mindray’s BeneVision platform keeps one continuous record as the patient moves between departments. Transport modules travel with the patient, parameters follow the module, and the central station keeps the whole floor in view.</p>
      <p class="lead" style="max-width:none;margin:0">CHS scopes, installs and integrates the system with your PAS and EMR, then trains your staff on the wards where they’ll use it.</p>
    </div>
    <div class="mini-grid">
      <div class="mini"><h3>Modular by acuity</h3><p>Configure the same platform for ED, theatre, ICU and the ward.</p></div>
      <div class="mini"><h3>Alarms that reach a person</h3><p>Route clinically actionable alarms to Vocera badges and smartphones.</p></div>
      <div class="mini"><h3>Integrated and secure</h3><p>eGateway and BeneLink connectivity, with a documented cyber-security posture.</p></div>
      <div class="mini"><h3>Supported locally</h3><p>NZ-held parts, loan units and a 24/7 engineering line.</p></div>
    </div>
  </div>
</section>
<section class="band" id="range" style="padding:72px 0 80px">
  <div class="wrap">
    <div class="sec-head"><div><h2>The range</h2><p>${VISIBLE.length} monitors across three ranges, one ecosystem.</p></div></div>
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
    <img class="fig" src="{{r}}assets/img/central-station.png" alt="BeneVision central monitoring station" loading="lazy">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Central monitoring</div>
      <h2 class="h-lg">The whole floor, on one screen</h2>
      <p class="lead" style="max-width:none">BeneVision DMS gives charge nurses a live view of every bed, with full disclosure, remote review and mobile viewers for clinicians away from the desk.</p>
      <ul class="feat-list">
        <li>Full disclosure and retrospective review</li>
        <li>Remote and mobile viewers</li>
        <li>Alarm data server and reporting</li>
      </ul>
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
<section class="cta-band"><div class="wrap">
  <div><h2>Want to see a monitor on your ward?</h2><p>We’ll bring a demo unit, run a session with your team and scope the integration.</p></div>
  <div class="btn-row">${btn('{{r}}contact.html?product=a%20monitor%20demonstration', 'Request a demo', 'light lg')}</div>
</div></section>`
});

/* ---------- Monitor pages ---------- */
const PLATFORM = [
  ['Ultra-HD display', 'VMAX has a 4K UHD capacitive screen (3840 × 2400) with a maximised screen-to-body ratio and only 12 mm bezels.'],
  ['Adjustable tilt angle', 'V700 and V500 offer 10° of screen angle adjustment for the best view and comfort.'],
  ['360° visible alarm lights', 'When a critical alarm is triggered, the alarm light can be seen from any angle.'],
  ['Intuitive interaction', 'Change the waveform layout, move the quick keys and adjust waveform amplitude directly on screen.'],
  ['Smart voice control', 'Frequent monitoring tasks can be completed hands-free with simple voice commands.'],
  ['Bedside wireless ecosystem', 'Bluetooth, NFC and Wi-Fi 6 for flexible, reliable connectivity, plus a wireless extended display.'],
  ['Ultrasound integration', 'Cast TE Air (i3P) handheld ultrasound images to the monitor, review them later through U-View on the central station, and see ultrasound haemodynamic parameters aligned with vital signs in HemoSight.'],
  ['Configuration profiles', 'Save default values, screen layout and system configuration for different clinical scenarios, and load them with a tap.']
];
const MRV = [
  ['3/5/12-lead ECG, RESP', 'Full-parameter monitoring in a wireless pod.'],
  ['SpO₂, NIBP, 2-ch IBP, 2-ch Temp', 'Mindray, Nellcor or Masimo SpO₂.'],
  ['1.5 m drop test', 'Approved for the knocks of the ward and transport.']
];

for (const p of PRODUCTS) {
  const group = GROUPS.find((g) => g.id === p.group);
  const related = PRODUCTS.filter((o) => o.group === p.group && o.slug !== p.slug && !o.hidden);
  const isFamily = p.slug === 'benevision-v-series';
  const imgBox = `prod-photo ${p.imageFit || ''}`;
  const models = PRODUCTS.filter((o) => o.replaces);
  write(`monitoring/${p.slug}.html`, {
    title: `${p.name} patient monitor`,
    description: `${p.name}: ${p.summary}`,
    section: 'solutions',
    body: `<section class="band" style="padding:40px 0 72px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}solutions.html">Solutions</a><span aria-hidden="true">/</span><a href="{{r}}monitoring.html">Patient monitoring</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span></nav>
    <div class="prod-hero">
      <div>
        <div class="chs-overline" style="margin-bottom:14px">Mindray · ${group.title}</div>
        <h1 class="display-2" style="margin-bottom:16px">${esc(p.name)}</h1>
        <p class="lead">${esc(p.summary)}</p>
        ${p.replaces ? `<p style="font:var(--type-body-sm);margin:-12px 0 24px">Succeeds the BeneVision ${esc(p.replaces)}, which is now end of life.</p>` : ''}
        <div class="btn-row">${btn(`{{r}}contact.html?product=${encodeURIComponent(p.name)}`, 'Ask about the ' + esc(p.name.replace('BeneVision ', '')))}${p.downloads.length ? btn('#downloads', 'Brochures and specifications', 'secondary') : ''}</div>
      </div>
      <div class="${imgBox}"><img src="{{r}}${p.image}" alt="${esc(p.imageAlt)}"></div>
    </div>
  </div>
</section>
${isFamily ? `<section class="sec" style="padding-bottom:48px"><div class="wrap">
  <h2 style="font:var(--type-h1);margin:0 0 8px">Choose your size</h2>
  <p style="max-width:640px;margin:0 0 24px">Four bedside monitors share one interface, one set of alarm lights and one connectivity platform.</p>
  <div class="card-grid">
${models.map((o) => productCard(o, '{{r}}')).join('\n')}
  </div>
</div></section>` : ''}
<section class="sec" style="padding-bottom:72px">
  <div class="wrap prod-cols">
    <div>
      ${p.features.length ? `<h2 style="font:var(--type-h1);margin:0 0 16px">Key features</h2>
      <ul class="feat-list">
${p.features.map((f) => `        <li>${esc(f)}</li>`).join('\n')}
      </ul>` : ''}
      ${p.notes ? `<p style="font:var(--type-body-sm);margin-top:20px">${esc(p.notes)}</p>` : ''}
      ${p.journey ? `<p style="margin-top:20px">See it at work: <a href="{{r}}patient-journey.html">follow a patient’s journey</a>.</p>` : ''}
    </div>
    <aside>
      <div class="card" style="margin-bottom:24px"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">At a glance</h2>
        <dl class="glance">
${p.glance.map(([k, v]) => `          <div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n')}
        </dl>
      </div></div>
${p.downloads.length ? `      <div class="card green" id="downloads"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">Downloads</h2>
        <ul class="dl-list">
${p.downloads.map(([label, file]) => `          <li><a href="{{r}}assets/docs/${file}" download>${esc(label)}</a><span>PDF, ${sizeOf(file)}</span></li>`).join('\n')}
        </ul>
      </div></div>` : `      <div class="card green"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">Brochure and specifications</h2>
        <p style="margin:0">Ask us for the brochure and the specification approved for New Zealand.</p>
        ${arrowLink(`{{r}}contact.html?product=${encodeURIComponent(p.name)}`, 'Request them →')}
      </div></div>`}
    </aside>
  </div>
</section>
${p.platform ? `<section class="band" style="padding:72px 0">
  <div class="wrap">
    <div class="chs-overline" style="margin-bottom:12px">Across the V Series</div>
    <h2 class="h-lg" style="font:var(--type-display-2)">See beyond your vision</h2>
    <p class="lead">Every V Series monitor shares these capabilities. Features and availability can vary by model and region, so ask us for the configuration supplied in New Zealand.</p>
    <div class="mini-grid">
${PLATFORM.map(([t, d]) => `      <div class="mini"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
    </div>
  </div>
</section>
<section class="sec">
  <div class="wrap split" style="align-items:start">
    <div>
      <div class="chs-overline" style="margin-bottom:12px">MRV Pod</div>
      <h2 class="h-lg">Care for every individual in critical care</h2>
      <p class="lead" style="max-width:none">The MRV Pod is a full-parameter, wireless, cable-lite solution for the vital signs monitoring needs of critical care patients.</p>
      <ul class="feat-list">
        <li>Frees patients from bedside cables, so they can begin early mobilisation under continuous vital signs monitoring.</li>
        <li>Pairs with the N1 transport monitor, so monitoring continues during transport with less accessory management.</li>
        <li>During CT exams, wireless communication with the N1 lets clinicians watch vital signs from outside the room and start an NIBP measurement if needed.</li>
      </ul>
    </div>
    <div class="mini-grid" style="grid-template-columns:1fr">
${MRV.map(([t, d]) => `      <div class="mini"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
    </div>
  </div>
</section>
<section class="band" style="padding:64px 0 72px">
  <div class="wrap split" style="align-items:start">
    <div>
      <div class="chs-overline" style="margin-bottom:12px">Integration</div>
      <h2 class="h-lg">Seamless integration, secure IT adaptation</h2>
      <p class="lead" style="max-width:none;margin:0">The monitoring network with the BeneVision central station adapts to your existing hospital systems.</p>
    </div>
    <ul class="feat-list">
      <li>Supports DNS and DHCP, and scales to a network of up to 3,000 beds.</li>
      <li>Integrates with EMR, CIS and HIS through the eGateway or built-in HL7 protocols.</li>
      <li>Multi-layered data security, from access control to encrypted transmission and data integrity.</li>
    </ul>
  </div>
</section>` : ''}
${related.length ? `<section class="${p.platform ? '' : 'band'}" style="padding:64px 0 80px">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 24px">Also in the ${group.title.toLowerCase()}</h2>
    <div class="card-grid">
${related.map((o) => productCard(o, '{{r}}')).join('\n')}
    </div>
  </div>
</section>` : ''}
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
  description: 'The Mindray A9 anaesthesia system: classic workstation layout, electronic V90 vaporisers, ICU-level ventilation, Automatic Controlled Anaesthesia and integrated high flow nasal cannula.',
  section: 'solutions',
  body: `<section class="band" style="padding:40px 0 72px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}index.html">Home</a><span aria-hidden="true">/</span><a href="{{r}}solutions.html">Solutions</a><span aria-hidden="true">/</span><a href="{{r}}anaesthesia.html">Anaesthesia</a><span aria-hidden="true">/</span><span aria-current="page">A9</span></nav>
    <div class="prod-hero">
      <div>
        <div class="chs-overline" style="margin-bottom:14px">Mindray anaesthesia</div>
        <h1 class="display-2" style="margin-bottom:16px">A9 Anaesthesia System</h1>
        <p class="lead">All-round safety. The A9 retains the traditional workstation layout anaesthetists already trust, and adds electronic vaporisers, ICU-grade ventilation and automation that quietly removes work from the case.</p>
        <div class="btn-row">${btn(`{{r}}contact.html?product=${encodeURIComponent(A9_PRODUCT)}`, 'Request a demonstration')}${btn('#specifications', 'Specifications', 'secondary')}${btn('{{r}}assets/docs/a9-brochure.pdf', 'Brochure (PDF)', 'secondary')}</div>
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
  <div><b>30 min</b><span>Safe apnoeic oxygenation time extended by HFNC at induction</span></div>
  <div><b>5 mL</b><span>Lowest tidal volume setting: neonate to bariatric on one platform</span></div>
</div></section>
<section class="sec" id="overview">
  <div class="wrap split">
    <img class="fig" src="{{r}}assets/img/a9-theatre.jpg" alt="A9 workstation in an operating theatre" loading="lazy">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Overview</div>
      <h2 class="h-lg">Classic meets high-tech</h2>
      <p class="lead" style="max-width:none">With appreciation for established ways of working, the A9 keeps the controls anaesthetists reach for without looking, and puts cutting-edge technology behind them.</p>
      <ol class="numlist">
        <li>18.5-inch capacitive touchscreen with flexible 360° rotation</li>
        <li>Electronic flowmeter with traditional, easy-to-use knobs and multiple setting methods</li>
        <li>Precise V90 electronic vaporisers, in the familiar position</li>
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
      <h2>ICU-level ventilation, in theatre</h2>
      <p>The volume exchanger (VE) is an innovative breathing system that delivers extremely precise and reliable ventilation: accurate enough for the smallest patients and robust enough for the sickest.</p>
    </div></div>
    <div class="three-up">
      <article class="card"><div class="card-body"><h3>Volume exchanger</h3><p>A breathing system built for accuracy across the whole range, with tidal volumes down to 5 mL for neonatal and paediatric cases.</p></div></article>
      <article class="card green"><div class="card-body"><h3>Full mode set</h3><p>VCV, PCV, PCV-VG, SIMV and CPAP/PS as standard, with APRV optional: control, assist and spontaneous modes on one machine.</p></div></article>
      <article class="card orange"><div class="card-body"><h3>Lung-protection toolkit</h3><p>Integrated tools support confident decisions on protective ventilation, aimed at reducing post-operative pulmonary complications.</p></div></article>
    </div>
  </div>
</section>
<section class="sec" id="volume-exchanger">
  <div class="wrap split" style="align-items:start">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Volume exchanger</div>
      <h2 class="h-lg">Accurate when the flows are too small to see</h2>
      <p class="lead" style="max-width:none">In a neonate or a small child the tidal volume is only a few millilitres, and the flows are so low that a conventional bellows barely seems to move. At those volumes you can no longer judge ventilation by watching the bellows.</p>
      <p class="lead" style="max-width:none;margin:0">The volume exchanger does not depend on a bellows visibly rising and falling, so ventilation stays precise right down to the smallest tidal volumes.</p>
    </div>
    <div>
    <img class="fig" src="{{r}}assets/img/a9-volume-exchanger.jpg" alt="The Mindray A9 volume exchanger module" style="margin-bottom:20px" loading="lazy">
    <div class="mini-grid" style="grid-template-columns:1fr">
      <div class="mini"><h3>Precise at the smallest volumes</h3><p>Tidal volumes from 5 mL, delivered precisely.</p></div>
      <div class="mini"><h3>Not dependent on what you can see</h3><p>Delivery does not rely on watching a bellows move, which is hard to judge at very low flows.</p></div>
      <div class="mini"><h3>One platform, neonate to bariatric</h3><p>Small patients get the same accuracy and reliability as adults, on the same machine.</p></div>
    </div>
    </div>
  </div>
</section>
<section class="sec">
  <div class="wrap split">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">High flow nasal cannula</div>
      <h2 class="h-lg">Thirty minutes of headroom at induction</h2>
      <p class="lead" style="max-width:none">Integrated HFNC extends safe apnoeic oxygenation time to 30 minutes during induction, making intubation easier for patients with poor oxygen saturation: bariatric, paediatric, critically ill or a known difficult airway.</p>
      <p class="lead" style="max-width:none;margin:0">No separate trolley, no extra device to find: it is part of the workstation your team already has in the room.</p>
    </div>
    <img class="fig" src="{{r}}assets/img/a9-hfnc.jpg" alt="The A9 high flow nasal cannula panel, with total flow and O₂ controls, during induction" loading="lazy">
  </div>
</section>
<section class="band sec" id="safety">
  <div class="wrap">
    <div class="sec-head"><div>
      <div class="chs-overline" style="margin-bottom:16px">Safety and automation</div>
      <h2>Less to remember, less to set</h2>
      <p>Automation on the A9 is aimed squarely at the routine work that steals attention from the patient.</p>
    </div></div>
    <div class="mini-grid">
      <div class="mini"><h3>Automatic Controlled Anaesthesia</h3><p>ACA automatically adjusts fresh gas and vaporiser output to reach the preset target end-tidal agent and inspired oxygen concentration.</p></div>
      <div class="mini"><h3>3.5-minute system check</h3><p>Every part checked automatically, with graphic guidance for error correction, and scheduled checks so the machine is ready before you are.</p></div>
      <div class="mini"><h3>Ten configuration profiles</h3><p>Default values, screen layout and system configuration saved per scenario, loaded in a tap between cases.</p></div>
      <div class="mini"><h3>Agent monitoring</h3><p>V90 vaporisers alert clinicians as agent runs low, and wash out the circuit at a preset high flow rate to speed recovery.</p></div>
    </div>
  </div>
</section>
<section class="sec" id="sustainability">
  <div class="wrap">
    <div class="sec-head"><div>
      <div class="chs-overline" style="margin-bottom:16px">Sustainability</div>
      <h2>Use less agent, clear more of it</h2>
      <p>Gas reduction strategies on the A9 deliver both an environmental and an economic return: a better working environment for theatre staff, and lower agent spend.</p>
    </div></div>
    <div class="mini-grid">
      <div class="mini"><h3>Optimizer</h3><p>Guides the case toward low-flow anaesthesia without constant manual adjustment.</p></div>
      <div class="mini"><h3>Flow Pause</h3><p>Halts fresh gas flow during interruptions so agent is not vented needlessly.</p></div>
      <div class="mini"><h3>e-AGSS</h3><p>Electronic scavenging that matches suction to what the circuit actually needs.</p></div>
      <div class="mini"><h3>Agent Usage</h3><p>Per-case consumption reporting, so the department can see where agent goes.</p></div>
    </div>
  </div>
</section>
<section class="band sec" id="integration">
  <div class="wrap split">
    <img class="fig" src="{{r}}assets/img/journey-theatre.jpg" alt="An anaesthetist at the A9 while the surgical team operates" loading="lazy">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Integration</div>
      <h2 class="h-lg">Part of the theatre, not an island</h2>
      <p class="lead" style="max-width:none">Flexible integration lets the A9 work alongside patient monitors, infusion pumps and hospital information systems, so anaesthetic data reaches the record without transcription.</p>
      <p class="lead" style="max-width:none;margin:0">CHS scopes that integration with your IT and clinical teams before delivery, commissions on site and stays involved through go-live.</p>
      <p style="margin:16px 0 0"><a href="{{r}}patient-journey.html">See the A9 in a patient’s journey</a>, from the Emergency Department to recovery.</p>
    </div>
  </div>
</section>
<section class="sec" id="specifications">
  <div class="wrap" style="max-width:900px">
    <h2 class="h-lg" style="font:var(--type-display-2);margin:0 0 24px">Specifications</h2>
    <table class="spec-table">
      <tbody>
        <tr><th scope="row">Display</th><td>18.5″ capacitive touchscreen, 360° rotation</td></tr>
        <tr><th scope="row">Ventilation modes</th><td>VCV, PCV, PCV-VG, SIMV, CPAP/PS (APRV optional)</td></tr>
        <tr><th scope="row">Tidal volume</th><td>From 5 mL</td></tr>
        <tr><th scope="row">Breathing system</th><td>Volume exchanger (VE), integrated circuit</td></tr>
        <tr><th scope="row">Vaporisers</th><td>V90 electronic, classic position</td></tr>
        <tr><th scope="row">Oxygen therapy</th><td>Integrated high flow nasal cannula</td></tr>
        <tr><th scope="row">Flow control</th><td>Electronic flowmeter with mechanical knobs</td></tr>
        <tr><th scope="row">System check</th><td>Automatic, 3.5 minutes, schedulable</td></tr>
      </tbody>
    </table>
    <p style="margin-top:16px;font:var(--type-body-sm)">Configuration varies by order. Talk to CHS for the specification approved for New Zealand.</p>
  </div>
</section>
<section class="band sec">
  <div class="wrap">
    <div class="sec-head"><h2 style="font:var(--type-h1);margin:0">Related products</h2>${btn('{{r}}solutions.html', 'All solutions', 'secondary')}</div>
    <div class="tile-grid">
${[
    tile({ href: '{{r}}monitoring/benevision-n1.html', img: 'assets/img/monitors/n1.png', alt: 'BeneVision N1 patient monitor', badge: 'Mindray', title: 'BeneVision N1', text: 'Docks into the A9, so monitoring carries on into the case.' }),
    tile({ href: '{{r}}ventilation.html', img: 'assets/img/solution-ventilation.jpg', alt: 'Mindray SV900 ventilator', badge: 'Mindray', title: 'SV900 ventilator', text: 'Critical care ventilation for the patient after theatre.' }),
    tile({ href: '{{r}}surgical/hybase-v.html', img: 'assets/img/hybase-table.jpg', alt: 'Mindray HyBase operating table', badge: 'Mindray', title: 'HyBase tables', text: 'Operating tables built for the same theatre workflow.' })
  ].join('\n')}
    </div>
  </div>
</section>
<section class="cta-band"><div class="wrap">
  <div><h2>See the A9 in your theatre</h2><p>We’ll arrange a hands-on session with your anaesthetic team, and scope install and integration with your IT group.</p></div>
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
    <div class="edu-grid">
${EDUCATION.map((e) => `      <article class="card green"><div class="card-body"><h3>${e.title}</h3>${arrowLink('{{r}}education/' + e.slug + '.html', 'Open programme')}</div></article>`).join('\n')}
    </div>
  </div>
</section>`
});

/* ---------- About ---------- */
write('about.html', {
  title: 'About us',
  description: 'Connected Healthcare Systems is New Zealand owned and operated: the New Zealand distributor for Mindray Medical and the representative for Vocera Communication Systems.',
  current: 'about',
  body: `<section class="band" style="padding:56px 0 72px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">About us</span></nav>
    <div class="chs-overline" style="margin-bottom:16px">About us</div>
    <h1 class="display-2">A New Zealand team behind every device</h1>
    <p class="lead" style="margin:0">Connected Healthcare Systems has supplied and supported medical technology for New Zealand hospitals, day-stay units and aged residential care for more than two decades.</p>
  </div>
</section>
<section class="sec">
  <div class="wrap split">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">Our story</div>
      <h2 class="h-lg">Chosen for the technology. Kept for the service.</h2>
      <p class="lead" style="max-width:none">We represent Mindray and Vocera in New Zealand because both make technology that earns its place at the bedside. What we add is proximity: engineers in Manukau, clinical educators who have worked the wards, and parts held locally.</p>
      <p class="lead" style="max-width:none;margin:0">Our name is our brief: connecting patients, clinicians and the systems around them so care keeps moving.</p>
    </div>
    <div style="display:flex;flex-direction:column;gap:20px">
      <img class="photo" src="{{r}}assets/img/about-team.jpg" alt="The Connected Healthcare Systems team" loading="lazy">
      <div class="stat-card">
        <div><div class="n">8</div><div class="l">solution areas</div></div>
        <div><div class="n g">8</div><div class="l">education programmes</div></div>
      </div>
    </div>
  </div>
</section>
<section class="band sec">
  <div class="wrap">
    <div class="pillars">
      <article class="card"><div class="card-body"><h3>Connect patients</h3><p>Equipment that follows the patient rather than the department, so the clinical picture is never interrupted.</p></div></article>
      <article class="card green"><div class="card-body"><h3>Connect lives</h3><p>Communication tools that put the right clinician in reach the moment they’re needed.</p></div></article>
      <article class="card orange"><div class="card-body"><h3>Connect health</h3><p>Integration and education that let hospital systems work as one, from install day onward.</p></div></article>
    </div>
  </div>
</section>
<section class="cta-band"><div class="wrap">
  <div><h2>Talk to the team</h2><p>Sales enquiries, demonstrations, education bookings and service requests: one number, answered here.</p></div>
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
      <h1 class="display-2" style="margin-bottom:24px">Talk to the team</h1>
      <p class="lead" style="max-width:460px;margin-bottom:32px">Sales enquiries, demonstrations, education bookings and service requests: one number, answered here.</p>
      <dl class="contact-list">
        <div><dt>Phone</dt><dd><a href="tel:0800424797">${PHONE}</a></dd></div>
        <div><dt>Office</dt><dd>6C Jack Conway Avenue<br>Manukau, Auckland 2104</dd></div>
      </dl>
    </div>
    <form class="form-card" id="enquiry" method="post" data-endpoint="">
      <h2 style="font:var(--type-h2);margin:0">Send us a message</h2>
      <div class="field"><label for="f-name">Name <span class="req" aria-hidden="true">*</span></label><input id="f-name" name="name" type="text" autocomplete="name" required></div>
      <div class="field"><label for="f-org">Organisation</label><input id="f-org" name="organisation" type="text" autocomplete="organization"></div>
      <div class="field"><label for="f-email">Work email <span class="req" aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="f-email-hint"><span class="hint" id="f-email-hint">We reply within one working day.</span></div>
      <div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div>
      <div class="field"><label for="f-message">How can we help?</label><textarea id="f-message" name="message" rows="5"></textarea></div>
      <div><button class="btn lg" type="submit">Send enquiry</button></div>
      <p class="form-status" id="form-status" role="status" hidden></p>
      <noscript><p class="form-status">Please call us on ${PHONE}.</p></noscript>
    </form>
  </div>
</section>`
});

/* ---------- Generic product pages (everything outside patient monitoring) ---------- */
function productPage(p, { file, crumbs, kicker, related = [], relatedDir = '', relatedTitle = '' }) {
  const brand = p.brand || 'Mindray';
  const imgBox = `prod-photo ${p.imageFit || ''}`;
  const crumbHtml = crumbs.map(([label, href], i) => i === crumbs.length - 1
    ? `<span aria-current="page">${esc(label)}</span>`
    : `<a href="{{r}}${href}">${esc(label)}</a>`).join('<span aria-hidden="true">/</span>');
  const enquiry = `{{r}}contact.html?product=${encodeURIComponent(p.name)}`;
  write(file, {
    title: p.name,
    description: `${p.name}: ${p.summary}`,
    section: 'solutions',
    body: `<section class="band" style="padding:40px 0 72px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb">${crumbHtml}</nav>
    <div class="prod-hero">
      <div>
        <div class="chs-overline" style="margin-bottom:14px">${brand} · ${esc(kicker)}</div>
        <h1 class="display-2" style="margin-bottom:16px">${esc(p.name)}</h1>
        <p class="lead">${esc(p.summary)}</p>
        <div class="btn-row">${btn(enquiry, 'Ask about the ' + esc(p.name))}${p.downloads.length ? btn('#downloads', 'Brochures and specifications', 'secondary') : ''}</div>
      </div>
      <div class="${imgBox}"><img src="{{r}}${p.image}" alt="${esc(p.imageAlt)}"></div>
    </div>
  </div>
</section>
${p.tools ? `<section class="sec" style="padding-bottom:24px"><div class="wrap">
  <h2 style="font:var(--type-h1);margin:0 0 8px">Intelligent tools for the clinician</h2>
  <p style="max-width:640px;margin:0 0 24px">Four tools built into the SV Series.</p>
  <div class="mini-grid">
${p.tools.map(([t, d]) => `    <div class="mini"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
  </div>
</div></section>` : ''}
<section class="sec" style="padding-bottom:72px">
  <div class="wrap prod-cols">
    <div>
      <h2 style="font:var(--type-h1);margin:0 0 16px">Key features</h2>
      <ul class="feat-list">
${p.features.map((f) => `        <li>${esc(f)}</li>`).join('\n')}
      </ul>
      ${p.notes ? `<p style="font:var(--type-body-sm);margin-top:20px">${esc(p.notes)}</p>` : ''}
    </div>
    <aside>
      <div class="card" style="margin-bottom:24px"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">At a glance</h2>
        <dl class="glance">
${p.glance.map(([k, v]) => `          <div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n')}
        </dl>
      </div></div>
${p.downloads.length ? `      <div class="card green" id="downloads"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">Downloads</h2>
        <ul class="dl-list">
${p.downloads.map(([label, f]) => `          <li><a href="{{r}}assets/docs/${f}" download>${esc(label)}</a><span>PDF, ${sizeOf(f)}</span></li>`).join('\n')}
        </ul>
      </div></div>` : `      <div class="card green"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">Brochure and specifications</h2>
        <p style="margin:0">Ask us for the brochure and the specification approved for New Zealand.</p>
        ${arrowLink(enquiry, 'Request them →')}
      </div></div>`}
    </aside>
  </div>
</section>
${(p.sections || []).map((sec) => `<section class="band" style="padding:72px 0" id="${sec.id}">
  <div class="wrap">
    <div class="chs-overline" style="margin-bottom:12px">${esc(sec.kicker)}</div>
    <h2 class="h-lg" style="font:var(--type-display-2)">${esc(sec.title)}</h2>
    <p class="lead">${esc(sec.intro)}</p>
    <div class="mini-grid">
${sec.items.map(([t, d]) => `      <div class="mini"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('\n')}
    </div>
  </div>
</section>`).join('\n')}
${related.length ? `<section class="${(p.sections || []).length ? '' : 'band'}" style="padding:64px 0 80px">
  <div class="wrap">
    <h2 style="font:var(--type-h1);margin:0 0 24px">${esc(relatedTitle)}</h2>
    <div class="card-grid">
${related.map((o) => productCard(o, '{{r}}', relatedDir)).join('\n')}
    </div>
  </div>
</section>` : ''}
<section class="cta-band"><div class="wrap">
  <div><h2>Talk to our team</h2><p>Tell us about your department and we will recommend the right equipment, and arrange a demonstration.</p></div>
  <div class="btn-row">${btn(enquiry, 'Send an enquiry', 'light lg')}<a class="btn ghost lg" href="tel:0800424797">Call ${PHONE}</a></div>
</div></section>`
  });
}

function categoryHub(cat, extraCards = []) {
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
    <div class="card-grid">
${extraCards.join('\n')}
${cat.products.map((p) => productCard(p, '{{r}}', cat.dir)).join('\n')}
    </div>
  </div>
</section>
<section class="cta-band"><div class="wrap">
  <div><h2>Talk to our team</h2><p>Tell us about your department and we will recommend the right equipment, and arrange a demonstration.</p></div>
  <div class="btn-row">${btn('{{r}}contact.html', 'Send an enquiry', 'light lg')}<a class="btn ghost lg" href="tel:0800424797">Call ${PHONE}</a></div>
</div></section>`
  });
}

for (const cat of CATEGORIES) {
  // The A9 has a custom page; show it first on the anaesthesia hub.
  const a9Card = cat.id === 'anaesthesia' ? [`<article class="card">
  <div class="card-img"><img src="{{r}}assets/img/a9-anaesthesia.jpg" alt="Mindray A9 anaesthesia workstation" loading="lazy"></div>
  <div class="card-body">
    <div><span class="badge purple">Mindray</span></div>
    <h3>Mindray A9</h3>
    <p>Automatic Controlled Anaesthesia, ICU-level ventilation and an 18.5-inch rotating touchscreen.</p>
    ${arrowLink('{{r}}anaesthesia/mindray-a9.html', 'View Mindray A9')}
  </div>
</article>`] : [];
  categoryHub(cat, a9Card);
  for (const p of cat.products) {
    productPage(p, {
      file: `${cat.dir}/${p.slug}.html`,
      crumbs: [['Solutions', 'solutions.html'], [cat.title, cat.hubFile], [p.name, '']],
      kicker: cat.title,
      related: cat.products.filter((o) => o.slug !== p.slug),
      relatedDir: cat.dir,
      relatedTitle: `Also in ${cat.title.toLowerCase()}`
    });
  }
}

/* ---------- Ventilation (one page for the SV Series) ---------- */
productPage({ ...VENTILATION, brand: 'Mindray' }, {
  file: 'ventilation.html',
  crumbs: [['Solutions', 'solutions.html'], ['Ventilation', '']],
  kicker: 'Ventilation',
  related: [],
});

/* ---------- Vocera ---------- */
for (const p of VOCERA.products) {
  productPage({ ...p, brand: 'Vocera' }, {
    file: `vocera/${p.slug}.html`,
    crumbs: [['Solutions', 'solutions.html'], ['Vocera Voice', 'vocera.html'], [p.name, '']],
    kicker: 'Vocera Voice',
    related: VOCERA.products.filter((o) => o.slug !== p.slug).map((o) => ({ ...o, brand: 'Vocera' })),
    relatedDir: 'vocera',
    relatedTitle: 'Also from Vocera'
  });
}
write('vocera.html', {
  title: 'Vocera Voice',
  description: 'Vocera Voice clinical communication from Connected Healthcare Systems: the B3000N and Smart Badge, alarm management, clinical communication software and system integration.',
  section: 'solutions',
  body: `<section class="band" style="padding:48px 0 56px">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{{r}}solutions.html">Solutions</a><span aria-hidden="true">/</span><span aria-current="page">Vocera Voice</span></nav>
    <div class="chs-overline" style="margin-bottom:16px">Vocera</div>
    <h1 class="display-2">Vocera Voice</h1>
    <p class="lead" style="margin:0">${esc(VOCERA.tagline)}</p>
  </div>
</section>
<section class="sec">
  <div class="wrap split">
    <div>
      <div class="chs-overline" style="margin-bottom:16px">The Vocera platform</div>
      <h2 class="h-lg">Real-time awareness of patients and care teams</h2>
      <p class="lead" style="max-width:none;margin:0">${esc(VOCERA.intro)}</p>
    </div>
    <img class="fig" src="{{r}}assets/img/products/vocera-platform.png" alt="The Vocera platform: clinical communication, integration, alarm management, care experience and customer success" loading="lazy">
  </div>
</section>
<section class="band sec">
  <div class="wrap">
    <div class="sec-head"><div><h2>What the platform includes</h2></div></div>
    <div class="mini-grid">
${VOCERA.capabilities.map(([t, d]) => `      <div class="mini"><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
    </div>
  </div>
</section>
${alarmsSection()}
<section class="band sec">
  <div class="wrap">
    <div class="sec-head"><div>
      <h2>Smartphones and wearable badges</h2>
      <p>Choose a bring-your-own-device model, shared devices, or a mix of both. The Vocera Vina app brings the platform to iOS and Android smartphones.</p>
    </div></div>
    <div class="card-grid">
${VOCERA.products.map((p) => productCard({ ...p, brand: 'Vocera' }, '{{r}}', 'vocera')).join('\n')}
    </div>
  </div>
</section>
<section class="cta-band"><div class="wrap">
  <div><h2>See Vocera on your ward</h2><p>We’ll run a session with your team and scope the integration with your monitoring and nurse call systems.</p></div>
  <div class="btn-row">${btn('{{r}}contact.html?product=Vocera%20Voice', 'Send an enquiry', 'light lg')}${btn('{{r}}education/vocera.html', 'Vocera education', 'ghost lg')}</div>
</div></section>`
});

/* ---------- Education programmes ---------- */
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
<section class="sec" style="padding-bottom:56px">
  <div class="wrap prod-cols">
    <div>
      <h2 style="font:var(--type-h1);margin:0 0 16px">Equipment covered</h2>
      <ul class="feat-list">
${e.covers.map(([name, href]) => `        <li><a href="{{r}}${href}">${esc(name)}</a></li>`).join('\n')}
      </ul>

    </div>
    <aside>
      <div class="card green"><div class="card-body">
        <h2 style="font:var(--type-h3);margin:0">Resources</h2>
        <ul class="dl-list">
${e.docs.map(([label, f]) => `          <li><a href="{{r}}assets/docs/${f}" download>${esc(label)}</a><span>PDF, ${sizeOf(f)}</span></li>`).join('\n')}
        </ul>
      </div></div>
    </aside>
  </div>
</section>
<section class="cta-band"><div class="wrap">
  <div><h2>Train your team on the ward</h2><p>Tell us which staff and shifts you need to reach, and we will plan the sessions around your roster.</p></div>
  <div class="btn-row">${btn('{{r}}education.html', 'All education programmes', 'light lg')}</div>
</div></section>`
  });
}
