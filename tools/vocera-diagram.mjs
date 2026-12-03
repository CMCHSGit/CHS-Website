// Converts slide 2 of the Vocera PowerPoint ("Vocera brings together a range of disparate clinical &
// operational systems...") into an inline SVG that the website animates with CSS.
//
//   node tools/vocera-diagram.mjs "<path to .pptx>"      (writes tools/partials/vocera-systems.svg.html)
//
// The shapes, colours, labels and motion paths all come from the deck. Nothing here is redrawn by hand.
// The .pptx is unzipped with PowerShell's Expand-Archive, so this runs on Windows without extra tools.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = process.argv[2];
if (!src) { console.error('Usage: node tools/vocera-diagram.mjs <deck.pptx>'); process.exit(1); }

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vocera-pptx-'));
const zip = path.join(tmp, 'deck.zip');
fs.copyFileSync(src, zip);
execFileSync('powershell', ['-NoProfile', '-Command', `Expand-Archive -LiteralPath '${zip}' -DestinationPath '${path.join(tmp, 'x')}' -Force`]);
const read = (p) => fs.readFileSync(path.join(tmp, 'x', p), 'utf8');

/* ---------- tiny XML reader ---------- */
function parse(xml) {
  xml = xml.replace(/<\?xml[^>]*\?>/, '').replace(/<!--[\s\S]*?-->/g, '');
  const root = { name: '#root', attrs: {}, kids: [], text: '' };
  const stack = [root];
  const re = /<(\/?)([\w:.-]+)((?:\s+[\w:.-]+="[^"]*")*)\s*(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(xml))) {
    if (m[5] !== undefined) { stack.at(-1).text += m[5]; continue; }
    if (m[1]) { stack.pop(); continue; }
    const attrs = {};
    for (const a of m[3].matchAll(/([\w:.-]+)="([^"]*)"/g)) attrs[a[1]] = a[2];
    const node = { name: m[2], attrs, kids: [], text: '' };
    stack.at(-1).kids.push(node);
    if (!m[4]) stack.push(node);
  }
  return root.kids[0];
}
const kid = (n, name) => n?.kids.find((k) => k.name === name);
const kids = (n, name) => (n ? n.kids.filter((k) => k.name === name) : []);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ---------- units and colours ---------- */
const PT = 12700; // EMU per point: everything is output in points
const THEME = { bg1: 'FFFFFF', tx1: '000000', accent6: '4EA72E' };
const shade = (hex, mod) => '#' + [0, 2, 4].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * mod).toString(16).padStart(2, '0')).join('');
function colour(fillNode) {
  const c = kid(fillNode, 'a:srgbClr') || kid(fillNode, 'a:schemeClr');
  if (!c) return null;
  let hex = c.name === 'a:srgbClr' ? c.attrs.val : THEME[c.attrs.val] || '000000';
  const lm = kid(c, 'a:lumMod');
  return lm ? shade(hex, +lm.attrs.val / 100000) : '#' + hex;
}
// Readable text on a coloured tile: white on dark tiles, near-black on light ones (the deck relies on a default text colour)
const lum = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrastOn = (bg) => (bg && bg !== 'none' && lum(bg) < 0.3 ? '#ffffff' : '#1a1a1a');
const n2 = (v) => String(Math.round(v * 100) / 100);

function fillOf(spPr, tag = 'a:solidFill') {
  if (!spPr) return 'none';
  if (kid(spPr, 'a:noFill')) return 'none';
  const f = kid(spPr, tag);
  if (f) return colour(f) || 'none';
  if (kid(spPr, 'a:gradFill')) { // use the first stop as a flat colour
    const stop = kid(kid(kid(spPr, 'a:gradFill'), 'a:gsLst'), 'a:gs');
    return colour(stop) || 'none';
  }
  return 'none';
}

/* ---------- geometry ---------- */
function xfrmOf(node) {
  const x = kid(kid(node, 'p:spPr') || kid(node, 'p:grpSpPr'), 'a:xfrm');
  if (!x) return null;
  const off = kid(x, 'a:off'), ext = kid(x, 'a:ext'), cho = kid(x, 'a:chOff'), che = kid(x, 'a:chExt');
  return {
    x: +off.attrs.x / PT, y: +off.attrs.y / PT, w: +ext.attrs.cx / PT, h: +ext.attrs.cy / PT,
    rot: (+x.attrs.rot || 0) / 60000,
    cho: cho && +che.attrs.cx ? { x: +cho.attrs.x / PT, y: +cho.attrs.y / PT, w: +che.attrs.cx / PT, h: +che.attrs.cy / PT } : null
  };
}
// Places a shape: rotate about its own centre.
const place = (t) => `translate(${n2(t.x + t.w / 2)} ${n2(t.y + t.h / 2)})${t.rot ? ` rotate(${n2(t.rot)})` : ''} translate(${n2(-t.w / 2)} ${n2(-t.h / 2)})`;

function pathOf(spPr, t) {
  const g = kid(spPr, 'a:custGeom');
  const p = kid(kid(g, 'a:pathLst'), 'a:path');
  const sx = t.w / +p.attrs.w, sy = t.h / +p.attrs.h;
  const pt = (n) => `${n2(+n.attrs.x * sx)} ${n2(+n.attrs.y * sy)}`;
  let d = '';
  for (const c of p.kids) {
    if (c.name === 'a:moveTo') d += `M${pt(kid(c, 'a:pt'))}`;
    else if (c.name === 'a:lnTo') d += `L${pt(kid(c, 'a:pt'))}`;
    else if (c.name === 'a:cubicBezTo') d += `C${kids(c, 'a:pt').map(pt).join(' ')}`;
    else if (c.name === 'a:close') d += 'Z';
  }
  return d;
}

/* ---------- text ---------- */
function runsToLines(txBody, bg) {
  const lines = [];
  for (const para of kids(txBody, 'a:p')) {
    let cur = [];
    for (const r of para.kids) {
      if (r.name === 'a:r') {
        const rPr = kid(r, 'a:rPr');
        cur.push({ text: decode(kid(r, 'a:t')?.text || ''), sz: (+rPr?.attrs.sz || 1800) / 100, fill: colour(kid(rPr, 'a:solidFill')) || contrastOn(bg), bold: rPr?.attrs.b === '1' });
      } else if (r.name === 'a:br') { lines.push(cur); cur = []; }
    }
    lines.push(cur);
  }
  return lines.filter((l) => l.length && l.some((r) => r.text.trim()));
}
function wrapLines(lines, width) { // greedy wrap for wrap="square" boxes
  const out = [];
  for (const line of lines) {
    const sz = Math.max(...line.map((r) => r.sz));
    const words = line.map((r) => r.text).join('').split(/\s+/);
    let cur = '';
    for (const w of words) {
      const next = cur ? cur + ' ' + w : w;
      if (cur && next.length * sz * 0.46 > width) { out.push([{ ...line[0], text: cur }]); cur = w; } else cur = next;
    }
    out.push([{ ...line[0], text: cur }]);
  }
  return out;
}
function textOf(sp, t, bg) {
  const tx = kid(sp, 'p:txBody');
  if (!tx) return '';
  let lines = runsToLines(tx, bg);
  if (!lines.length) return '';
  const body = kid(tx, 'a:bodyPr');
  if (body.attrs.wrap === 'square') lines = wrapLines(lines, t.w);
  const centred = kid(kids(tx, 'a:p')[0], 'a:pPr')?.attrs.algn === 'ctr';
  const anchorMid = body.attrs.anchor === 'ctr';
  const lh = (l) => Math.max(...l.map((r) => r.sz)) * 1.12;
  const total = lines.reduce((s, l) => s + lh(l), 0);
  let y = anchorMid ? (t.h - total) / 2 : 0;
  const x = centred ? t.w / 2 : 0;
  const tspans = lines.map((l) => {
    y += lh(l);
    const runs = l.map((r) => `<tspan font-size="${n2(r.sz)}" fill="${r.fill}"${r.bold ? ' font-weight="700"' : ''}>${esc(r.text)}</tspan>`).join('');
    return `<tspan x="${n2(x)}" y="${n2(y - lh(l) * 0.22)}">${runs}</tspan>`;
  }).join('');
  return `<text${centred ? ' text-anchor="middle"' : ''}>${tspans}</text>`;
}

/* ---------- shapes ---------- */
function shape(node, bg) {
  if (node.name === 'p:grpSp') {
    const t = xfrmOf(node);
    const tile = node.kids.find((k) => k.name === 'p:sp' && kid(kid(k, 'p:spPr'), 'a:custGeom'));
    const gbg = tile ? fillOf(kid(tile, 'p:spPr')) : bg;
    const inner = node.kids.filter((k) => ['p:sp', 'p:grpSp', 'p:pic'].includes(k.name)).map((k) => shape(k, gbg)).join('');
    let tr = place(t);
    const r5 = (v) => Math.round(v * 1e5) / 1e5;
    if (t.cho) tr += ` scale(${r5(t.w / t.cho.w)} ${r5(t.h / t.cho.h)}) translate(${n2(-t.cho.x)} ${n2(-t.cho.y)})`;
    return `<g transform="${tr}">${inner}</g>`;
  }
  const spPr = kid(node, 'p:spPr');
  const t = xfrmOf(node);
  if (node.name === 'p:pic') {
    const src = kid(kid(node, 'p:blipFill'), 'a:srcRect')?.attrs || {};
    const l = (+src.l || 0) / 1000, r = (+src.r || 0) / 1000;
    const iw = 437, ih = 135; // image1.png
    const vx = iw * l / 100, vw = iw * (100 - l - r) / 100;
    return `<svg x="${n2(t.x)}" y="${n2(t.y)}" width="${n2(t.w)}" height="${n2(t.h)}" viewBox="${n2(vx)} 0 ${n2(vw)} ${ih}" preserveAspectRatio="none"><image href="{{r}}assets/img/vocera-logo.png" width="${iw}" height="${ih}"/></svg>`;
  }
  if (kid(spPr, 'a:custGeom')) {
    const ln = kid(spPr, 'a:ln');
    const stroke = ln && !kid(ln, 'a:noFill') ? colour(kid(ln, 'a:solidFill')) : null;
    return `<g transform="${place(t)}"><path d="${pathOf(spPr, t)}" fill="${fillOf(spPr)}"${stroke ? ` stroke="${stroke}" stroke-width="${n2(+ln.attrs.w / PT)}" stroke-linejoin="round"` : ''}/></g>`;
  }
  const geom = kid(spPr, 'a:prstGeom')?.attrs.prst;
  if (geom === 'ellipse') return `<ellipse cx="${n2(t.x + t.w / 2)}" cy="${n2(t.y + t.h / 2)}" rx="${n2(t.w / 2)}" ry="${n2(t.h / 2)}" fill="${fillOf(spPr)}"/>`;
  const txt = textOf(node, t, bg);
  return txt ? `<g transform="${place(t)}">${txt}</g>` : '';
}

/* ---------- slide 2 ---------- */
const slide = parse(read('ppt/slides/slide2.xml'));
const tree = kid(kid(slide, 'p:cSld'), 'p:spTree');
const top = tree.kids.filter((k) => ['p:sp', 'p:grpSp', 'p:pic'].includes(k.name));
const idOf = (n) => (kid(kid(n, 'p:nvSpPr') || kid(n, 'p:nvGrpSpPr'), 'p:cNvPr') || {}).attrs?.id;

// motion paths: spid -> end offset as a fraction of the slide
const timing = read('ppt/slides/slide2.xml').match(/<p:timing[\s\S]*<\/p:timing>/)[0];
const motion = {};
for (const m of timing.matchAll(/<p:animMotion[^>]*path="M [^"]* L (-?[\d.E-]+) (-?[\d.E-]+) "[\s\S]*?<p:spTgt spid="(\d+)"/g)) motion[m[3]] = [+m[1], +m[2]];
const SLIDE_W = 12192000 / PT, SLIDE_H = 6858000 / PT;

const hubId = '184';
const tiles = [], rest = [];
let hub = null;
for (const n of top) {
  const id = idOf(n);
  if (id === '3') continue;                  // slide title: the page has its own heading
  if (id === hubId) { hub = n; continue; }
  if (motion[id]) tiles.push(n);
  else rest.push(n);                          // INPUTS / OUTPUTS captions
}

const tileSvg = tiles.map((n, i) => {
  const [fx, fy] = motion[idOf(n)];
  return `<g class="vd-tile" style="--dx:${n2(fx * SLIDE_W)}px;--dy:${n2(fy * SLIDE_H)}px;--i:${i}"><g class="vd-pop">${shape(n)}</g></g>`;
}).join('\n');

const ht = xfrmOf(hub);
const hubCx = ht.x + ht.w / 2, hubCy = ht.y + ht.h / 2;
const hubSvg = shape(hub);
const captions = rest.map(shape).join('\n');

const svg = `<svg class="vd-svg" viewBox="95 108 795 405" role="img" aria-labelledby="vd-title vd-desc" focusable="false">
<title id="vd-title">Vocera connects disparate clinical and operational systems</title>
<desc id="vd-desc">Animated diagram. Systems such as ADT, electronic health record orders, lab and radiology, smart beds, medical devices, patient monitoring, nurse call and bed management start scattered, then converge on the Vocera platform. Inputs are dynamic data and an aggregation of patient events and context. Outputs are context-aware events and response and critical collaboration.</desc>
<defs><clipPath id="vd-reveal"><circle class="vd-reveal" cx="${n2(hubCx)}" cy="${n2(hubCy)}" r="320"/></clipPath></defs>
<g class="vd-tiles">
${tileSvg}
</g>
<g class="vd-hub" clip-path="url(#vd-reveal)">${hubSvg}</g>
<g class="vd-caps">
${captions}
</g>
</svg>
`;
const out = path.join(ROOT, 'tools/partials/vocera-systems.svg.html');
fs.writeFileSync(out, svg);
fs.copyFileSync(path.join(tmp, 'x/ppt/media/image1.png'), path.join(ROOT, 'assets/img/vocera-logo.png'));
console.log(`wrote ${path.relative(ROOT, out)} (${Math.round(svg.length / 1024)} KB), ${tiles.length} tiles, hub centre ${n2(hubCx)},${n2(hubCy)}`);
fs.rmSync(tmp, { recursive: true, force: true });
