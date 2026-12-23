// Link check: node tools/check.mjs  (every internal href/src must resolve; page links must not end in .html)
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
let pages = 0, bad = 0;
function walk(d) {
  for (const f of fs.readdirSync(d)) {
    if (['node_modules', 'tools', '.claude', '.git', '.worktrees', 'assets', 'css', 'js'].includes(f)) continue;
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) { walk(p); continue; }
    if (!p.endsWith('.html')) continue;
    pages++;
    const h = fs.readFileSync(p, 'utf8');
    if (h.includes('{{')) { console.log('UNREPLACED', p); bad++; }
    const open = (h.match(/<div/g) || []).length, close = (h.match(/<\/div>/g) || []).length;
    if (open !== close) { console.log('DIV MISMATCH', p, open, close); bad++; }
    for (const m of h.matchAll(/(?:href|src)="([^"#?]*)(?:[#?][^"]*)?"/g)) {
      const u = m[1];
      if (!u || /^(https?:|mailto:|tel:|data:)/.test(u)) continue;
      if (u.endsWith('.html')) { console.log('HTML EXTENSION', p, u); bad++; continue; }
      let t = path.join(path.dirname(p), u);
      if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, 'index.html');
      if (!fs.existsSync(t)) { console.log('MISSING', p, u); bad++; }
    }
  }
}
walk(root);
console.log(`${pages} pages checked, problems: ${bad}`);
process.exitCode = bad ? 1 : 0;
