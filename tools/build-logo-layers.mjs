// Splits assets/logo/logo-full-colour.png into the layers used by the "breathing" header logo:
//   logo-static.png       the wordmark and the white gaps (always visible, underneath)
//   logo-outline.png      a thin outline round each colour section (always visible, on top)
//   logo-fill-purple.png  the purple section, filled (the page animates its opacity)
//   logo-fill-green.png   the green section
//   logo-fill-orange.png  the orange section
// All layers are the same size as the source, so they stack with no positioning. Run: node tools/build-logo-layers.mjs
// The source logo is untouched. Run this again only if the logo artwork changes.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'assets/logo');
const SRC = path.join(DIR, 'logo-full-colour.png');

// ---- minimal PNG reader/writer (8-bit RGBA, not interlaced, which is what the logo is) ----
function decodePng(buf) {
  let pos = 8, w = 0, h = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos), type = buf.toString('ascii', pos + 4, pos + 8);
    const body = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      w = body.readUInt32BE(0); h = body.readUInt32BE(4);
      if (body[8] !== 8 || body[9] !== 6 || body[12] !== 0) throw new Error('Expected an 8-bit RGBA, non-interlaced PNG');
    } else if (type === 'IDAT') idat.push(body);
    pos += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat)), bpp = 4, stride = w * bpp;
  const out = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? out[y * stride + x - bpp] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0;
      let v = line[x];
      if (f === 1) v += a;
      else if (f === 2) v += b;
      else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      out[y * stride + x] = v & 255;
    }
  }
  return { w, h, data: out };
}
function chunk(type, body) {
  const head = Buffer.alloc(8); head.writeUInt32BE(body.length, 0); head.write(type, 4, 'ascii');
  const crc = Buffer.alloc(4); crc.writeUInt32BE(zlib.crc32(Buffer.concat([head.subarray(4), body])) >>> 0, 0);
  return Buffer.concat([head, body, crc]);
}
function encodePng(w, h, data) {
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  const stride = w * 4, raw = Buffer.alloc(h * (stride + 1));
  for (let y = 0; y < h; y++) { raw[y * (stride + 1)] = 0; data.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride); }
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

// ---- split into layers ----
const PALETTE = { purple: [85, 70, 150], green: [134, 190, 0], orange: [243, 128, 0], rest: [95, 95, 95] };
const COLOURS = ['purple', 'green', 'orange'];
const MARK = { x0: 60, x1: 190, y1: 106 }; // where the three-colour mark sits in the 400x190 logo
const nearest = (r, g, b) => {
  if (r > 225 && g > 225 && b > 225) return 'rest';
  let best = 'rest', bd = Infinity;
  for (const k in PALETTE) { const p = PALETTE[k], d = (r - p[0]) ** 2 + (g - p[1]) ** 2 + (b - p[2]) ** 2; if (d < bd) { bd = d; best = k; } }
  return best;
};
// Smallest alpha within a round window of radius r, so "alpha minus this" is a thin band of even width just inside each edge
function erode(alpha, w, h, r) {
  const offs = [];
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= r * r + 0.5) offs.push([dx, dy]);
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let m = 255;
    for (const [dx, dy] of offs) { const xx = x + dx, yy = y + dy, v = xx < 0 || yy < 0 || xx >= w || yy >= h ? 0 : alpha[yy * w + xx]; if (v < m) { m = v; if (!m) break; } }
    out[y * w + x] = m;
  }
  return out;
}

const { w, h, data } = decodePng(fs.readFileSync(SRC));
const layers = {}, alphas = {};
for (const k in PALETTE) layers[k] = Buffer.alloc(w * h * 4);
for (const k of COLOURS) alphas[k] = new Uint8Array(w * h);
const box = {};
for (let i = 0; i < w * h; i++) {
  const a = data[i * 4 + 3]; if (!a) continue;
  const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
  const px = i % w, py = (i / w) | 0;
  const c = px >= MARK.x0 && px <= MARK.x1 && py <= MARK.y1 ? nearest(r, g, b) : 'rest'; // only the mark is split; the wordmark stays put
  layers[c][i * 4] = r; layers[c][i * 4 + 1] = g; layers[c][i * 4 + 2] = b; layers[c][i * 4 + 3] = a;
  if (alphas[c]) {
    alphas[c][i] = a;
    const x = i % w, y = (i / w) | 0, bb = box[c] || (box[c] = [w, h, 0, 0]);
    bb[0] = Math.min(bb[0], x); bb[1] = Math.min(bb[1], y); bb[2] = Math.max(bb[2], x); bb[3] = Math.max(bb[3], y);
  }
}

// outline layer = a thin ring just inside the edge of each colour section. It goes on TOP of the fills so it stays visible when a section is lit.
// Colour: LOGO_RING is a hex such as '#b5b5b5' (the default, light grey), or 'colour' for each section's own colour. LOGO_STRENGTH is 0 to 1 (lower is lighter). LOGO_OUT picks the output folder.
const ringWidth = 2; // px in the 400px-wide source
const RING_COLOUR = process.env.LOGO_RING || '#b5b5b5';
const RING_STRENGTH = Number(process.env.LOGO_STRENGTH || 1);
const fixed = /^#[0-9a-f]{6}$/i.test(RING_COLOUR) ? [1, 3, 5].map(n => parseInt(RING_COLOUR.slice(n, n + 2), 16)) : null;
const outline = Buffer.alloc(w * h * 4);
for (const k of COLOURS) {
  const er = erode(alphas[k], w, h, ringWidth), L = layers[k];
  for (let i = 0; i < w * h; i++) {
    const ra = Math.round((alphas[k][i] - er[i]) * RING_STRENGTH);
    if (ra > 0 && ra >= outline[i * 4 + 3]) {
      outline[i * 4] = fixed ? fixed[0] : L[i * 4]; outline[i * 4 + 1] = fixed ? fixed[1] : L[i * 4 + 1]; outline[i * 4 + 2] = fixed ? fixed[2] : L[i * 4 + 2]; outline[i * 4 + 3] = ra;
    }
  }
}

const OUT = process.env.LOGO_OUT ? path.resolve(process.env.LOGO_OUT) : DIR;
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'logo-static.png'), encodePng(w, h, layers.rest));
fs.writeFileSync(path.join(OUT, 'logo-outline.png'), encodePng(w, h, outline));
for (const k of COLOURS) fs.writeFileSync(path.join(OUT, `logo-fill-${k}.png`), encodePng(w, h, layers[k]));
console.log(`source ${w}x${h}; ring ${ringWidth}px`);
for (const k of COLOURS) console.log(k, 'covers x', box[k][0] + '-' + box[k][2], 'y', box[k][1] + '-' + box[k][3]);
for (const f of ['logo-static', 'logo-outline', 'logo-fill-purple', 'logo-fill-green', 'logo-fill-orange']) console.log(f + '.png', fs.statSync(path.join(OUT, f + '.png')).size, 'bytes');
