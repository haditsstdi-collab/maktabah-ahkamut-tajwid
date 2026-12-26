// Uji asap APK debug di emulator, tanpa internet dan tanpa akun. Dijalankan job "uji-emulator" di GitHub Actions.
// Pakai: node scripts/uji-emulator.mjs <apk-baru> [apk-lama]
// Dengan apk-lama: data tiruan dibuat di versi lama, lalu aplikasi diperbarui tanpa menghapus data.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const [baru, lama] = process.argv.slice(2);
const ID = 'com.maktabah.ahkamuttajwid', PORT = 9333;
const adb = (...a) => execFileSync('adb', a, { encoding: 'utf8', maxBuffer: 5e7 });
const tidur = ms => new Promise(r => setTimeout(r, ms));
let lulus = 0; const gagal = [];
const cek = (nama, ok, ket = '') => { ok ? lulus++ : gagal.push(nama); console.log((ok ? 'LULUS ' : 'GAGAL ') + nama + (ket !== '' ? ` (${ket})` : '')); };
mkdirSync('uji-emulator', { recursive: true });
const foto = n => writeFileSync(`uji-emulator/${n}.png`, execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 5e7 }));

async function tunggu(fn, ms = 30000) {
  const akhir = Date.now() + ms;
  for (;;) {
    try { const v = await fn(); if (v) return v; } catch { /* coba lagi */ }
    if (Date.now() > akhir) return null;
    await tidur(500);
  }
}
const pid = () => { try { return adb('shell', 'pidof', ID).trim(); } catch { return ''; } };

// Sambungan ke WebView lewat Chrome DevTools Protocol (hanya aktif di APK debug).
let ws, no = 0; const janji = new Map();
async function sambung() {
  if (ws) ws.close();
  // Nomor proses dibaca ulang tiap percobaan: Android kadang memulai ulang aplikasi tepat setelah emulator menyala.
  let p = '';
  const hal = await tunggu(async () => {
    const kini = pid();
    if (!kini) { buka(); return null; }
    if (kini !== p) { if (p) console.log(`proses berganti ${p} -> ${kini}`); p = kini; adb('forward', `tcp:${PORT}`, `localabstract:webview_devtools_remote_${p}`); }
    return (await (await fetch(`http://127.0.0.1:${PORT}/json`, { signal: AbortSignal.timeout(5000) })).json()).find(t => t.type === 'page' && /localhost/.test(t.url));
  }, 180000);
  if (!hal) {
    foto('gagal-sambung');
    writeFileSync('uji-emulator/gagal-logcat.txt', adb('logcat', '-d', '-t', '3000'));
    console.log(`proses: ${pid() || 'tidak ada'}\n` + adb('shell', 'grep -a devtools_remote /proc/net/unix || true'));
    throw new Error('WebView tidak menjawab');
  }
  ws = new WebSocket(hal.webSocketDebuggerUrl.replace(/^ws:\/\/[^/]*/, `ws://127.0.0.1:${PORT}`));
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  ws.onmessage = e => { const m = JSON.parse(e.data); if (janji.has(m.id)) { janji.get(m.id)(m); janji.delete(m.id); } };
  await tunggu(() => js(`document.readyState==='complete' && !!document.querySelector('#view h1')`), 60000);
}
async function js(kode) {
  const id = ++no;
  const m = await new Promise((ok, tolak) => {
    janji.set(id, ok); setTimeout(() => tolak(new Error('CDP tidak menjawab')), 15000);
    ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: kode, awaitPromise: true, returnByValue: true, userGesture: true } }));
  });
  if (m.result.exceptionDetails) throw new Error(m.result.exceptionDetails.exception?.description || kode);
  return m.result.result.value;
}
const buka = () => adb('shell', 'am', 'start', '-W', '-n', `${ID}/.MainActivity`);
const back = async () => { adb('shell', 'input', 'keyevent', 'KEYCODE_BACK'); await tidur(1200); };
const depan = () => adb('shell', 'dumpsys', 'activity', 'activities').split('\n').some(l => /ResumedActivity/.test(l) && l.includes(ID));

adb('shell', 'cmd', 'connectivity', 'airplane-mode', 'enable');
const awal = { mat_done_v2: { 'tuhfah-1': 1, 'mufid-140': 1 }, mat_pick_tuhfah: [2, 5, 9], mat_last_salsabil: 34, mat_scale: 1.2 };
adb('install', '-r', lama || baru);
buka(); await sambung();
await js(`(()=>{const d=${JSON.stringify(awal)};for(const k in d)localStorage.setItem(k,JSON.stringify(d[k]))})()`);
await tidur(6000); // WebView menulis localStorage ke disk secara berkala
if (lama) {
  adb('shell', 'am', 'force-stop', ID);
  adb('install', '-r', baru);
  buka(); await sambung();
  const d = await js(`JSON.stringify(Object.fromEntries(${JSON.stringify(Object.keys(awal))}.map(k=>[k,JSON.parse(localStorage.getItem(k))])))`);
  cek('data versi lama utuh setelah pembaruan', d === JSON.stringify(awal), d);
}

// Mulai tanpa internet
cek('targetSdk 36 terpasang', /targetSdk=36/.test(adb('shell', 'dumpsys', 'package', ID)));
cek('aplikasi tahu sedang tanpa internet', await js('!navigator.onLine') === true);
console.log('WebView', await js(`(/Chrome\\/(\\d+)/.exec(navigator.userAgent)||[])[1]`));
cek('643 bait termuat', await js('MAKTABAH.matan.reduce((n,m)=>n+m.baits.length,0)') === 643);
cek('Beranda tampil', (await js(`document.querySelector('#view h1').textContent`) || '').length > 3);
foto('1-beranda');
await js(`location.hash='tuhfah-28'`); await tidur(1500);
const font = await js(`document.fonts.ready.then(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/"/g,'')).join(','))`);
cek('font Arab lokal termuat', /Scheherazade New/.test(font), font);
cek('contoh Ar-Rahman: 5', await js(`document.querySelector('#s-ex .ar').textContent.trim()`) === 'الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ');
cek('peta pikiran tampil', await js(`!!document.querySelector('#view svg text')`));
const atas = await js(`(()=>{const r=document.querySelector('.hd').getBoundingClientRect(),t=document.elementFromPoint(innerWidth/2,innerHeight-4);return JSON.stringify({lebar:innerWidth,tinggi:innerHeight,geser:document.documentElement.scrollWidth-innerWidth,hd:Math.round(r.top)})})()`);
cek('tidak ada geser ke samping', JSON.parse(atas).geser <= 0, atas);
foto('2-bait');

// Tombol Back: dialog, laci, menu, Beranda, keluar
await js(`document.getElementById('quizBtn').click()`); await tidur(800);
cek('dialog Kuis terbuka', await js(`document.getElementById('dlg').open`));
await tidur(3000); foto('3-kuis'); // GPU emulator lambat: tunggu layar digambar ulang
await back(); cek('Back menutup dialog', await js(`!document.getElementById('dlg').open && location.hash==='#tuhfah-28'`));
await js(`document.getElementById('drawerBtn').click()`); await tidur(800);
cek('laci bab terbuka', await js(`document.body.classList.contains('drawer')`));
await back(); cek('Back menutup laci', await js(`!document.body.classList.contains('drawer') && location.hash==='#tuhfah-28'`));
await js(`document.getElementById('moreBtn').click()`); await tidur(500);
cek('menu terbuka', await js(`document.body.classList.contains('menu')`));
await back(); cek('Back menutup menu', await js(`!document.body.classList.contains('menu') && location.hash==='#tuhfah-28'`));
await back(); cek('Back ke Beranda', await js(`location.hash==='#beranda'`));

// Latar belakang, lalu proses dihentikan paksa
await js(`location.hash='salsabil-40'`); await tidur(6000);
adb('shell', 'input', 'keyevent', 'KEYCODE_HOME'); await tidur(1500); buka(); await tidur(1500);
cek('kembali dari latar belakang di bait yang sama', await js(`location.hash==='#salsabil-40'`));
adb('shell', 'am', 'force-stop', ID); buka(); await sambung();
cek('progres utuh setelah dihentikan paksa', await js(`localStorage.getItem('mat_done_v2')`) === JSON.stringify(awal.mat_done_v2));
cek('posisi baca tersimpan', /"n":40/.test(await js(`localStorage.getItem('mat_sync_pos_guest')||''`)));
await js(`location.hash='beranda'`); await tidur(1000);
foto('4-buka-lagi');
adb('shell', 'cmd', 'connectivity', 'airplane-mode', 'disable');
cek('aplikasi tahu saat internet kembali', !!(await tunggu(() => js('navigator.onLine'), 45000)));
await back(); await tidur(1500);
cek('Back di Beranda keluar', !depan());
if (ws) ws.close();

const crash = adb('logcat', '-d', '-b', 'crash');
cek('tidak ada crash', !crash.includes(ID));
console.log(`\n${lulus} lulus, ${gagal.length} gagal`);
process.exit(gagal.length ? 1 : 0);
