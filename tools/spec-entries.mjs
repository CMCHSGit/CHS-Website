// Reads tools/spec-entries.txt and merges each line into the matching product, so figures can be typed in
// (for example on a phone) without touching the JavaScript data files. Format, one entry per line:
//   product-slug | Row name | value        adds or replaces a row in the Specifications / At a glance table
//   product-slug | feature | text          adds a line at the end of Key features
//   product-slug | feature-top | text      adds a line at the top of Key features
// Lines with no value after the last "|" are ignored, so the template lines can stay in the file. Lines starting with # are comments.
// A line that names an unknown product, or has the wrong shape, stops the build with its line number.
import fs from 'node:fs';

export function applySpecEntries(products, file) {
  if (!fs.existsSync(file)) return 0;
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  let applied = 0;
  fs.readFileSync(file, 'utf8').split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith('#')) return;
    const parts = line.split('|');
    if (parts.length < 3) throw new Error(`spec-entries.txt line ${i + 1}: expected "slug | row | value" but got: ${line}`);
    const slug = parts[0].trim(), kind = parts[1].trim(), value = parts.slice(2).join('|').trim();
    if (!value) return;
    const p = bySlug.get(slug);
    if (!p) throw new Error(`spec-entries.txt line ${i + 1}: no product with the slug "${slug}". Known slugs: ${[...bySlug.keys()].join(', ')}`);
    if (kind === 'feature' || kind === 'feature-top') {
      p.features = kind === 'feature' ? [...(p.features || []), value] : [value, ...(p.features || [])];
    } else {
      const glance = p.glance || (p.glance = []);
      const hit = glance.findIndex(([k]) => k.toLowerCase() === kind.toLowerCase());
      if (hit >= 0) glance[hit] = [glance[hit][0], value]; else glance.push([kind, value]);
    }
    applied++;
  });
  return applied;
}
