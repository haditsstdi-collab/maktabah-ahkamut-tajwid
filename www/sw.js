/* [pwa] Service Worker: aplikasi web tetap terbuka penuh tanpa internet.
   Jika VERSION berubah, HP pengguna mengunduh ulang semua berkas dan membuang cache versi lama.
   Di GitHub Pages VERSION diisi otomatis oleh scripts/site.mjs setiap isi www/ berubah.
   Naikkan manual hanya jika www/ diterbitkan dengan cara lain.
   Tidak dipakai di APK: js/pwa.js hanya mendaftarkannya di web HTTPS. */
const VERSION = '2026.12.24-1';

const PREFIX = 'maktabah-tajwid-';
const CACHE = PREFIX + VERSION;
const PAGE = 'index.html';

// Wajib ada semua: jika satu gagal diunduh, versi ini batal dipasang dan versi lama tetap dipakai.
const FILES = [
  PAGE,
  'manifest.webmanifest',
  'data/tuhfah.js',
  'data/jazariyyah.js',
  'data/mufid.js',
  'data/salsabil.js',
  'css/native.css',
  'js/native.js',
  'js/pwa.js',
  'js/sync.js',
  'vendor/supabase.js',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'fonts/fonts.css',
  'fonts/files/amiri-arabic-400-normal.woff2',
  'fonts/files/amiri-arabic-700-normal.woff2',
  'fonts/files/amiri-latin-400-normal.woff2',
  'fonts/files/amiri-latin-700-normal.woff2',
  'fonts/files/amiri-latin-ext-400-normal.woff2',
  'fonts/files/amiri-latin-ext-700-normal.woff2',
  'fonts/files/inter-latin-400-normal.woff2',
  'fonts/files/inter-latin-500-normal.woff2',
  'fonts/files/inter-latin-600-normal.woff2',
  'fonts/files/inter-latin-700-normal.woff2',
  'fonts/files/inter-latin-800-normal.woff2',
  'fonts/files/inter-latin-ext-400-normal.woff2',
  'fonts/files/inter-latin-ext-500-normal.woff2',
  'fonts/files/inter-latin-ext-600-normal.woff2',
  'fonts/files/inter-latin-ext-700-normal.woff2',
  'fonts/files/inter-latin-ext-800-normal.woff2',
  'fonts/files/scheherazade-new-arabic-400-normal.woff2',
  'fonts/files/scheherazade-new-arabic-700-normal.woff2',
  'fonts/files/scheherazade-new-latin-400-normal.woff2',
  'fonts/files/scheherazade-new-latin-700-normal.woff2',
  'fonts/files/scheherazade-new-latin-ext-400-normal.woff2',
  'fonts/files/scheherazade-new-latin-ext-700-normal.woff2',
];
// Boleh tidak ada: config.js hanya dibuat jika Supabase dipakai.
const OPTIONAL = ['config.js'];

const url = (path) => new URL(path, self.registration.scope).href;
// 'reload' melewati cache HTTP agar versi baru tidak tercampur berkas lama.
const fresh = (path) => new Request(url(path), { cache: 'reload' });

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(fresh));
    await Promise.all(OPTIONAL.map((p) => cache.add(fresh(p)).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    // Origin bisa dipakai bersama situs lain (github.io), jadi hanya cache milik aplikasi ini yang dihapus.
    const old = (await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== CACHE);
    await Promise.all(old.map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

// js/pwa.js bertanya apakah semua berkas benar-benar tersimpan. Yang hilang dari cache diunduh lagi.
self.addEventListener('message', (e) => {
  if (e.data !== 'cek' || !e.ports[0]) return;
  e.waitUntil((async () => {
    let ok = true;
    try {
      const cache = await caches.open(CACHE);
      const have = new Set((await cache.keys()).map((r) => r.url));
      await Promise.all(FILES.filter((f) => !have.has(url(f))).map((f) => cache.add(fresh(f)).catch(() => { ok = false; })));
    } catch (err) { ok = false; }
    e.ports[0].postMessage(ok);
  })());
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  // Supabase dan situs lain langsung ke jaringan, tidak pernah disimpan.
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  let key = request.url.split(/[?#]/)[0];
  if (key === self.registration.scope) key = url(PAGE);
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(key)) || fetch(request);
  })());
});
