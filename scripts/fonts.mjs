// Menyalin font dari paket resmi @fontsource (lisensi OFL) ke www/fonts/
// dan membuat www/fonts/fonts.css. Jalankan: npm run fonts
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www', 'fonts');
const FONTS = [
  { pkg: 'scheherazade-new', weights: [400, 700], subsets: ['arabic', 'latin', 'latin-ext'] },
  { pkg: 'amiri', weights: [400, 700], subsets: ['arabic', 'latin', 'latin-ext'] },
  { pkg: 'inter', weights: [400, 500, 600, 700, 800], subsets: ['latin', 'latin-ext'] },
];

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'files'), { recursive: true });
let css = '/* Dibuat oleh scripts/fonts.mjs dari @fontsource. Jangan diedit manual. */\n';
for (const f of FONTS) {
  const dir = join(root, 'node_modules', '@fontsource', f.pkg);
  copyFileSync(join(dir, 'LICENSE'), join(out, `LICENSE-${f.pkg}.txt`));
  for (const w of f.weights) {
    const src = readFileSync(join(dir, `${w}.css`), 'utf8');
    for (const block of src.split(/(?=\/\* )/)) {
      const m = block.match(/\/\* ([a-z-]+)-(\d+)-normal \*\//);
      if (!m) continue;
      const subset = m[1].slice(f.pkg.length + 1);
      if (!f.subsets.includes(subset)) continue;
      const file = `${m[1]}-${w}-normal.woff2`;
      copyFileSync(join(dir, 'files', file), join(out, 'files', file));
      // hanya woff2 (didukung semua WebView modern)
      css += block.replace(/src:[^;]+;/, `src: url(files/${file}) format('woff2');`).trim() + '\n';
    }
  }
}
writeFileSync(join(out, 'fonts.css'), css);
console.log('fonts.css ditulis ke', out);
