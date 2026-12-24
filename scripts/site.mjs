// Menyusun _site/ untuk GitHub Pages: isi www/ + docs/*.html.
// VERSION di sw.js diisi otomatis dari sidik isi www/, jadi pengguna web mengunduh ulang
// hanya jika isinya berubah. Gagal jika ada berkas FILES yang hilang atau placeholder belum diisi.
import { createHash } from 'node:crypto';
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const www = join(root, 'www'), docs = join(root, 'docs'), out = join(root, '_site');
const fail = (msg) => { console.error(msg); process.exit(1); };

rmSync(out, { recursive: true, force: true });
cpSync(www, out, { recursive: true });
for (const f of readdirSync(docs).filter((f) => f.endsWith('.html'))) {
  if (/NAMA_PENGEMBANG|EMAIL_PENGEMBANG|TANGGAL_BERLAKU/.test(readFileSync(join(docs, f), 'utf8'))) fail(`docs/${f}: placeholder belum diisi`);
  cpSync(join(docs, f), join(out, f));
}

const sw = readFileSync(join(www, 'sw.js'), 'utf8');
const files = [...sw.match(/const FILES = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const missing = files.filter((f) => !existsSync(join(www, f)));
if (missing.length) fail('Ada di FILES sw.js tetapi tidak ada di www/: ' + missing.join(', '));

const hash = createHash('sha256');
for (const e of readdirSync(www, { recursive: true, withFileTypes: true }).filter((e) => e.isFile())
  .map((e) => join(e.parentPath, e.name)).sort()) hash.update(e.slice(www.length)).update(readFileSync(e));
const version = hash.digest('hex').slice(0, 12);
const stamped = sw.replace(/^const VERSION = '[^']*';/m, `const VERSION = '${version}';`);
if (stamped === sw) fail('VERSION tidak ditemukan di sw.js');
writeFileSync(join(out, 'sw.js'), stamped);
console.log(`_site/ siap: ${files.length} berkas offline, versi ${version}`);
