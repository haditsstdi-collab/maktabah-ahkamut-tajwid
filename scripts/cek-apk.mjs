// Memeriksa APK hasil build: identitas, targetSdk, dan kesamaan isi www/ dengan aset di dalam APK.
// Pakai: node scripts/cek-apk.mjs <berkas.apk>   (butuh unzip dan ANDROID_HOME untuk aapt2)
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, mkdtempSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const apk = process.argv[2];
if (!apk || !existsSync(apk)) { console.error('Berkas APK tidak ditemukan:', apk); process.exit(1); }

const hash = f => createHash('sha256').update(readFileSync(f)).digest('hex');
const daftar = dir => readdirSync(dir, { recursive: true }).map(f => join(dir, f)).filter(f => statSync(f).isFile())
  .map(f => relative(dir, f));
const gagal = [];

// 1. Identitas dan versi SDK dari manifest di dalam APK.
const tools = join(process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || '', 'build-tools');
const versi = readdirSync(tools).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).pop();
const badging = execFileSync(join(tools, versi, 'aapt2'), ['dump', 'badging', apk], { encoding: 'utf8', maxBuffer: 1e8 });
const ambil = re => (badging.match(re) || [])[1] || '';
const info = {
  paket: ambil(/^package: name='([^']+)'/m), versionCode: ambil(/versionCode='([^']+)'/), versionName: ambil(/versionName='([^']+)'/),
  minSdk: ambil(/^(?:minSdkVersion|sdkVersion):'(\d+)'/m), targetSdk: ambil(/^targetSdkVersion:'(\d+)'/m),
};
if (info.paket !== 'com.maktabah.ahkamuttajwid') gagal.push(`appId berbeda: ${info.paket}`);
if (info.targetSdk !== '36') gagal.push(`targetSdk ${info.targetSdk}, seharusnya 36`);

// 2. Setiap berkas www/ harus sama persis dengan yang ada di APK.
const buka = mkdtempSync(join(tmpdir(), 'apk-'));
execFileSync('unzip', ['-q', apk, 'assets/public/*', '-d', buka]);
const www = join(root, 'www'), aset = join(buka, 'assets', 'public');
const a = daftar(www), b = daftar(aset);
for (const f of a) {
  if (!b.includes(f)) gagal.push(`tidak ada di APK: ${f}`);
  else if (hash(join(www, f)) !== hash(join(aset, f))) gagal.push(`isinya berbeda: ${f}`);
}
const milikCapacitor = ['cordova.js', 'cordova_plugins.js'];
for (const f of b) if (!a.includes(f) && !milikCapacitor.includes(f)) gagal.push(`tidak dikenal di APK: ${f}`);

const ringkas = [`| Hal | Nilai |`, `|---|---|`, ...Object.entries(info).map(([k, v]) => `| ${k} | ${v} |`),
  `| berkas www/ yang dicocokkan | ${a.length} |`, `| SHA-256 APK | \`${hash(apk)}\` |`,
  `| hasil | ${gagal.length ? 'GAGAL' : 'sesuai'} |`].join('\n');
console.log(ringkas);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, ringkas + '\n');
if (gagal.length) { gagal.forEach(g => console.error('::error::' + g)); process.exit(1); }
