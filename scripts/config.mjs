// Membuat www/config.js. Urutan sumber: variabel lingkungan (SUPABASE_URL, SUPABASE_ANON_KEY,
// dipakai di CI dari GitHub Secrets) → file .env → salinan config.example.js (placeholder).
// File yang sudah ada tidak ditimpa, kecuali variabel lingkungan diisi.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www', 'config.js');
const env = { ...process.env };
if (existsSync(join(root, '.env'))) {
  for (const line of readFileSync(join(root, '.env'), 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && !env[m[1]]) env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}
const url = env.SUPABASE_URL, key = env.SUPABASE_ANON_KEY;
if (url && key) {
  if (/service_role/.test(Buffer.from((key.split('.')[1] || ''), 'base64').toString())) {
    console.error('Ditolak: kunci ini service_role. Pakai anon key.'); process.exit(1);
  }
  writeFileSync(out, `/* Dibuat oleh scripts/config.mjs. Jangan di-commit. */\nwindow.MAKTABAH_CONFIG = ${JSON.stringify({ SUPABASE_URL: url, SUPABASE_ANON_KEY: key }, null, 2)};\n`);
  console.log('www/config.js ditulis dari variabel lingkungan/.env');
} else if (!existsSync(out)) {
  writeFileSync(out, readFileSync(join(root, 'www', 'config.example.js'), 'utf8'));
  console.log('www/config.js dibuat dari config.example.js (placeholder, akun nonaktif)');
} else console.log('www/config.js sudah ada, tidak diubah');
