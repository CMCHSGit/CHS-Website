// Saves a small poster image for each training video into assets/img/training/ (run: node tools/fetch-training-thumbs.mjs).
// Posters are served from this site, so the page makes no request to Vimeo or YouTube until the visitor presses play.
// Vimeo posters come from the public oEmbed record at 640 px wide; YouTube's 480 px poster has black bars top and bottom,
// which the page crops with object-fit. Existing files are kept: delete one to fetch it again.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TRAINING } from './training-videos.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets/img/training');
fs.mkdirSync(OUT, { recursive: true });

const get = async (url, tries = 4) => {
  for (let i = 1; i <= tries; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (r.ok) return r;
      if (r.status === 404) throw new Error('404 ' + url);
    } catch (e) { if (i === tries || /^404/.test(e.message)) throw e; }
    await new Promise((res) => setTimeout(res, 1500 * i));
  }
};

const items = Object.values(TRAINING).flat().flatMap((g) => g.items);
let made = 0;
for (const it of items) {
  const file = path.join(OUT, `${it.host === 'vimeo' ? 'v' : 'y'}-${it.id}.jpg`);
  if (fs.existsSync(file)) continue;
  let src;
  if (it.host === 'vimeo') {
    const meta = await (await get(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent('https://vimeo.com/' + it.id + (it.hash ? '/' + it.hash : ''))}`)).json();
    src = meta.thumbnail_url.replace(/-d_\d+x\d+/, '-d_640').replace(/\?.*$/, '');
  } else {
    src = `https://i.ytimg.com/vi/${it.id}/hqdefault.jpg`;
  }
  fs.writeFileSync(file, Buffer.from(await (await get(src)).arrayBuffer()));
  made++;
  console.log('saved', path.relative(ROOT, file), fs.statSync(file).size + ' bytes');
}
console.log(`${items.length} videos, ${made} poster(s) fetched`);
