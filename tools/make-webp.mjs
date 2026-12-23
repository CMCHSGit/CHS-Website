// Makes a smaller WebP copy beside each JPG and PNG picture, and lists the copies in assets/img/webp.json for the build.
// Run after adding or replacing a picture, then rebuild:
//   npm install --no-save sharp
//   node tools/make-webp.mjs
//   node tools/build.mjs
// The originals stay: social sharing uses them, and the build falls back to them.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = {};
let before = 0, after = 0;
async function walk(dir) {
  for (const f of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${f.name}`;
    if (f.isDirectory()) { await walk(rel); continue; }
    if (!/\.(jpe?g|png)$/i.test(f.name)) continue;
    const source = fs.readFileSync(path.join(ROOT, rel));
    const webp = await sharp(source).rotate().webp({ quality: 82, alphaQuality: 100, effort: 6 }).toBuffer();
    const out = path.join(ROOT, rel.replace(/\.(jpe?g|png)$/i, '.webp'));
    // Not worth a second file unless it is at least 15% smaller.
    if (webp.length > source.length * 0.85) continue;
    fs.writeFileSync(out, webp);
    manifest[rel] = createHash('sha1').update(source).digest('hex');
    before += source.length;
    after += webp.length;
  }
}
await walk('assets/img');
fs.writeFileSync(path.join(ROOT, 'assets/img/webp.json'), JSON.stringify(manifest, Object.keys(manifest).sort(), 1) + '\n');
console.log(`${Object.keys(manifest).length} WebP copies: ${Math.round(before / 1024)} KB down to ${Math.round(after / 1024)} KB`);
