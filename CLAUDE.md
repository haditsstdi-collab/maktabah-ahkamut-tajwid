# CLAUDE.md: Maktabah Ahkamut Tajwid

Aplikasi statis (tanpa bundler, tanpa framework) berisi syarah per bait dan mind map empat matan
tajwid. Sedang dijadikan aplikasi Android **offline-first** dengan Capacitor, login dan sinkronisasi
Supabase yang opsional, lalu dirilis sebagai `app-debug.apk` (uji) dan `app-release.aab`
bertanda tangan (Google Play).

## Aturan wajib (guardrails)

1. **Jangan ubah isi materi di `www/data/*.js`.** Keempat matan dibundel lokal dan dimuat lewat
   `<script src="data/...">`. Tidak boleh pindah ke CDN atau di-fetch dari internet.
2. **Jangan rusak desain dan fitur yang ada:** SVG Mind Map (dan mode daftar), Tahqiq Lafzh,
   Mufradat, Syarah, Nukilan Syamilah, Faidah Daurah Syaikh Abdul Hamid, Contoh Ayat, Waspada Lahn,
   Pilih Bait, Lembar Belajar, Pustaka, Mode mengajar (dulu Mode Meet), Kuis, A−/A+, tema terang/gelap, pencarian,
   progres "bait dipahami", navigasi ←/→. Perubahan bersifat **menambah**, bukan menulis ulang.
3. **Tipografi Arab dan RTL offline:** Scheherazade New, Amiri dan Inter dibundel di `www/fonts/`.
   Jangan kembali ke Google Fonts.
4. **Kredensial dan rahasia:** `SUPABASE_URL` dan `SUPABASE_ANON_KEY` hanya ada di `www/config.js`
   (di-.gitignore), yang dibuat dari `www/config.example.js`. Jangan pernah menaruh `service_role`
   key di aplikasi atau repo. Password keystore dan file `.jks`/`.keystore`/`key.properties`
   tidak boleh di-commit; di CI dibaca dari GitHub Secrets.
5. **Satu fase per giliran.** Jalankan validasi fase, laporkan, lalu berhenti dan tunggu konfirmasi
   pemilik sebelum fase berikutnya.
6. Aplikasi harus berfungsi penuh **tanpa login dan tanpa internet** memakai `localStorage`.
   Error jaringan/Supabase tidak boleh tampil sebagai error atau memblokir UI.

## Struktur

```
www/                        webDir Capacitor
  index.html                CSS + markup + satu <script> aplikasi (dalam blok { })
  data/*.js                 materi, TIDAK diubah (tuhfah 61, jazariyyah 109, mufid 193, salsabil 280 bait)
  fonts/fonts.css, files/   woff2 lokal dari @fontsource (dibuat oleh scripts/fonts.mjs)
  manifest.webmanifest      PWA (path relatif, agar jalan di subfolder GitHub Pages)
  sw.js                     Service Worker: precache semua berkas www/, cache-first, konstanta VERSION
  js/pwa.js                 daftar sw.js (hanya web HTTPS, bukan APK) + petunjuk pasang di iPhone
  icons/                    ikon iPhone/PWA tanpa transparansi (dibuat oleh scripts/icons.mjs)
  css/native.css            safe-area + cadangan warna untuk light-dark()
  js/native.js              tombol Back, gaya status bar (aktif hanya di Capacitor)
  config.example.js         (Fase 4) placeholder kredensial; salin ke config.js
  js/sync.js                (Fase 4) Auth + sinkron offline-first
  vendor/supabase.js        (Fase 4) supabase-js UMD lokal, bukan CDN
android/                    proyek native hasil `npx cap add android` (di-commit)
scripts/fonts.mjs           pembuat www/fonts/
scripts/site.mjs            menyusun _site/ (www/ + docs/*.html) dan mengisi VERSION sw.js
supabase/schema.sql         (Fase 4) tabel, RLS, fungsi hapus akun
docs/hapus-akun.html        (Fase 4) halaman web hapus akun
docs/privacy-policy.html    (Fase 6)
.github/workflows/build-android.yml  (Fase 5)
.github/workflows/deploy-web.yml     terbit ke GitHub Pages setiap push ke main
capacitor.config.json       appId com.maktabah.ahkamuttajwid (permanen di Play Store)
```

## Arsitektur aplikasi web

- Urutan muat: `window.MAKTABAH={matan:[],add(m){...}}` → 4 file data (`MAKTABAH.add({...})`) →
  `js/pwa.js` → script aplikasi → `js/native.js`. Tidak ada fetch/XHR untuk materi.
- Objek matan: `id, short, ar, author, intro, refs[], babs[{from,to,title,ar,mindmap}], baits[], quiz[]`
  (+ `dhNote`). Objek bait: `n, judul, s1, s2, terjemah, mufradat, syarah, nukilan, tahqiq,
  contoh, lahn, mindmap, dhabth, syaikh`.
- `ORDER` di `index.html` berisi label matan. Label Jazariyyah "107 bait" berbeda dari data (109);
  jangan diubah tanpa izin pemilik.
- Routing hash: `#beranda`, `#<matan>-<n>`. `route()` pada `hashchange`; `go(id,n)` mengubah hash, atau memanggil `ulangi()` jika alamatnya sama.
  Alamat yang tidak ada menampilkan `tidakAda()` tanpa menyentuh posisi baca; tautannya memakai `ganti()` agar tidak menambah riwayat.
  Bait terakhir selalu dibaca lewat `akhir(id)`, karena versi lama bisa menyimpan nomor yang tidak ada.
- Render: `render()` → `renderTabs()`, `renderSide()`, lalu `home()`, `tidakAda()`, atau `baitView()`. Teks dinamis
  wajib lewat `esc()` / `rich()` / `paras()`.
- Aksesibilitas: `#view` tidak memakai `aria-live`. Setelah pindah halaman, `fokusJudul()` memindahkan fokus ke `h1` hanya jika
  tombol yang ditekan sudah hilang. Laci HP yang tertutup `visibility:hidden`; buka dan tutup hanya lewat `laci(on,fokus)`, yang membuat latarnya `inert`. Teks emas memakai `--gold-t` (kontras 4,5:1),
  `--gold-p` untuk latar bait terpilih, sedangkan `--gold` hanya untuk garis dan latar tanpa teks. Area sentuh 44px diatur di `native.css` bagian 3.
- Status luring (`js/pwa.js`, hanya web HTTPS): "siap" baru tampil setelah `sw.js` memeriksa semua `FILES` ada di cache.
  Versi baru hanya diberitahukan, tidak pernah memuat ulang sendiri (pengguna bisa sedang membaca atau mengerjakan kuis).
- Mind map: `mindmap(tree,narrow)` membuat SVG; lebar teks diukur dengan `<canvas>` memakai nama
  font yang sama, jadi font lokal harus termuat (`document.fonts.ready` memicu render ulang).
- Satu `<dialog id="dlg">` lewat `openDlg(title,html)` untuk Pustaka, Kuis, Pilih Bait, Lembar
  Belajar. Laci bab = class `drawer` di `<body>`; Mode mengajar = class `meet`.
- Tema: CSS `light-dark()` + `color-scheme`, menghormati `<html data-theme="light|dark">`. Dipilih di panel
  Tampilan (`tampilan()`, tombol Aa); bawaannya mengikuti tema HP. Skrip kecil di `<head>` memasangnya lebih awal.
- Header HP (<= 640px) dua baris: Bab, logo, nomor bait, Aa, Kuis, ⋯, lalu tab. Tombol lain muncul lewat ⋯
  (class `menu` di `<body>`, CSS di `native.css` bagian 5). A−/A+ di HP ada di panel Tampilan.
- Ukuran: `--arab-scale` (`mat_scale`) dan `--teks-scale` (`UI.teks`) terpisah. Di mode mengajar pembesaran sementara.
- `baitView()` menggambar ulang bait yang sama lewat `tahan()` agar posisi baca, geseran peta, dan fokus tetap.
  `catat()` menyimpan bagian yang dibaca untuk kartu "Lanjutkan membaca" dan tombol mengambang `#secBtn`.
- Urutan bagian (`urut` di `gambarBait()`): di bawah 700px syarah langsung setelah bait, lalu kosakata, peta, dan tahqiq lafzh; di layar lebar
  peta tetap di atas. Daftar bagian dan `adaBagian()` mengikuti isi yang ada di layar, bukan urutan `SEC`.
- Istilah di layar: Peta pikiran, Terjemahan, Kosakata (mufradat), Faedah daurah, Mode mengajar. Jumlah di Beranda dihitung dari `ORDER.bait` dan data.
- Tautan sumber lewat `sumber(url,apa)`: nama tautan mengikuti domainnya, dengan tombol "Salin rujukan" yang berfungsi luring.
- Pilih Bait: `bacaNomor(raw,m)` satu-satunya pembaca nomor dan rentang (angka Latin, Arab, Persia; isian dibatasi, rentang dipotong sebelum diulang).
- Mode ringkas (`lipat()`): bagian selain bait dan syarah dilipat, tidak dihapus. Bawaannya Lengkap.
- Kuis: `startQuiz()` (dari beranda pilih matan dulu) → `quizPlan(m)` (pilih cakupan: bab ini, bait pilihan,
  seluruh matan, bab lain; bab tanpa soal tetap ditampilkan) → `mulai()` → `quizRender()` → `quizHasil()`. Cakupan tidak boleh diperluas diam-diam.
  Soal dan pilihan diacak pada salinan (`soalDari`), kunci `k` ikut dipetakan. Skor dan soal salah dihitung dari `quiz.jw` (`nilai()`), tidak disimpan terpisah.
- Pemulihan kuis: satu kuis terakhir per pemilik di `mat_sync_kuis_<pemilik>`, 7 hari sejak terakhir dipakai (keputusan pemilik, 26 Des 2026), termasuk
  setelah keluar akun. Dibuang jika bank soalnya berubah (`sidik()`). Jawabannya tidak pernah dikirim ke server. Selalu baca lewat `milikku()`.
- Pencatatan skor: `catatSkor()` memakai satu ID per percobaan (`quiz.rec.cid`, dibuat di `mulai()` dan disimpan sebelum masuk antrean), jadi aman diulang.
  Ulangan soal salah tidak dikirim, dan `js/sync.js` (`MIN_QUIZ`) menolak skor di bawah 3 soal karena dasbor MAHAS merata-ratakan
  persen tiap sesi. Kalimat statusnya dari `statusKuis()` dan `MaktabahSync.quizState()`.
- Pencarian: `search(ms,raw,bagian)` untuk satu atau empat matan; `hasilCari()` dipakai laci (`st.c`) dan Beranda (`st.hc`). Bagian selain syarah
  baru diindeks saat dipilih. Hanya kunci (`keyOf`) yang dinormalkan: harakat, tatwil, tanda waqaf, angka Arab.
  Beda hamzah (أ إ آ ا, ؤ و, ئ ي) **tidak** disamakan, tetapi tampil terpisah sebagai "hasil mirip"
  (keputusan pemilik, 26 Des 2026). Huruf lain (ة/ه, ى/ي) tidak disamakan.

### Kunci localStorage (helper `store.get/set`, nilai JSON)

| Kunci | Isi | Sinkron |
|---|---|---|
| `mat_done_v2` | `{"<matan>-<n>": 1}` bait ditandai paham | `maktabah_progress` |
| `mat_pick_<matan>` | array nomor bait pilihan, terurut | `maktabah_picks` |
| `mat_scale`, `mat_outline`, `mat_last_<matan>`, `mat_picknav` | preferensi perangkat | tidak |

Kunci dan formatnya tidak boleh diubah (progres lama harus tetap terbaca). Kunci baru memakai
awalan `mat_sync_`:

| Kunci | Isi |
|---|---|
| `mat_sync_owner` | pemilik ruang aktif: `"guest"` atau id akun (`">id"` = perpindahan belum selesai) |
| `mat_sync_space_<pemilik>` | simpanan `mat_done_v2`, `mat_pick_*`, `mat_last_*` milik pemilik yang tidak aktif |
| `mat_sync_queue_<pemilik>` | antrean perubahan offline, hanya dikirim oleh akun pemiliknya |
| `mat_sync_meta_<id akun>` | `{at}` waktu sinkron terakhir |
| `mat_sync_skip` | akun yang menolak memindahkan data tamu |
| `mat_sync_auth` | sesi supabase-js |
| `mat_sync_ui` | setelan tampilan perangkat, tidak disinkron: `{teks, tema, ringkas, tawar}` (`tawar`: tawaran Ringkas sudah dijawab; `pos` versi lama dipindah ke kunci di bawah) |
| `mat_sync_pos_<pemilik>` | posisi baca terakhir `{m,n,s}`; tetap di HP setelah keluar (keputusan pemilik, 26 Des 2026) |
| `mat_sync_kuis_<pemilik>` | kuis terakhir `{v,b,m,scope,u,i,ulang,tutup,P,jw,rec}`: `P` nomor soal dan urutan pilihan, `jw` jawaban, `u` waktu terakhir dipakai |
| `mat_sync_hapus_<id akun>` | tabel yang belum terhapus; selama ada, sinkron berhenti sampai pengguna memilih |
| `mat_sync_ragu_<id akun>` | perubahan versi lama yang dibuat setelah sesi berakhir; masuk antrean hanya jika pemilik akun memastikannya |
| `mat_sync_rusak_<kunci>_<pemilik>` | salinan asli data yang tidak terbaca |

## Skema sinkronisasi Supabase (Fase 4)

Semua tabel: `user_id uuid references auth.users on delete cascade`, RLS aktif dengan kebijakan
`user_id = auth.uid()` untuk select/insert/update/delete.

| Tabel | Kolom | Kunci | Aturan gabung |
|---|---|---|---|
| `maktabah_progress` | `user_id, matan_id text, bait_n int, updated_at` | PK `(user_id, matan_id, bait_n)` | baris ada = paham; batal paham = hapus baris |
| `maktabah_picks` | `user_id, matan_id text, bait_numbers int[], updated_at` | PK `(user_id, matan_id)` | dibandingkan dengan `b` (daftar saat terakhir sama dengan server), bukan jam HP; jika keduanya berubah, pengguna memilih di dialog Akun |
| `maktabah_quiz_results` | `id, user_id, matan_id, score int, total_questions int, client_id uuid unique, created_at` | `id` | hanya tambah, minimal 3 soal; `client_id` mencegah duplikat saat kirim ulang |

- **Database ini dipakai bersama portal MAHAS** (repo `mahas-portal`): satu akun untuk keduanya, dan
  kebijakan "Staff membaca data" membuat pengajar/admin bisa membaca baris semua peserta. Karena itu
  setiap `select`/`delete` di aplikasi **wajib** memakai `.eq('user_id', uid)`; jangan mengandalkan RLS saja.
- Isolasi akun: saat pemilik berganti, ruang aktif disimpan ke `mat_sync_space_<pemilik lama>` lalu
  ruang pemilik baru dimuat. Sinkron yang sedang berjalan berhenti tanpa menulis (penghitung `run`).
  Setelah keluar bersih, ruang akun hanya berisi `mat_last_*`; posisi baca dan kuis terakhir juga tetap di HP. Pemilik berganti = event `maktabah:sync` dengan `owner:true`: semua dialog
  kecuali Akun ditutup, lalu halaman dibuka di posisi pemilik baru atau Beranda.
- Ruang terkunci (`ruang()` di `index.html`, `locked()` di `sync.js`; aturannya harus sama): pemilik ruang bukan akun yang sedang masuk,
  misalnya penyimpanan penuh saat keluar. Isinya tidak dibaca maupun ditulis sampai `MaktabahSync.unlock()` berhasil.
- Simpan jujur: `store.set()` mengembalikan `false` jika gagal. Layar dan pesan sukses hanya berubah setelah tersimpan; gagal lewat
  `gagalSimpan()`. Antrean ditulis sebelum data lokal, dan keduanya dibatalkan jika salah satunya gagal.
- Offline-first: setiap perubahan tetap ditulis ke `localStorage` dulu, lalu masuk antrean
  `mat_sync_queue_<pemilik>` (tanpa batas jumlah; hasil kuis tidak pernah dibuang). Antrean dikirim saat `online` + sudah login; gagal = diam, coba lagi nanti.
- Data tamu (dibuat tanpa akun) **tidak** otomatis masuk ke akun: dialog Akun menawarkannya, dan
  digabung (union) hanya jika pengguna setuju, satu kali saja.
- Hapus data Maktabah: tombol di dialog Akun menghapus baris milik sendiri di ketiga tabel lewat RLS, lalu membaca ulang tiap tabel.
  Batasnya: HP lain yang luring masih bisa mengirim antrean lamanya. Pencegahan penuh butuh perubahan server.
- Dialog masuk (`guestView()`): halaman `''` masuk, `'up'` daftar, `'lupa'`. Pesan galat hanya dari `authMsg()` menurut
  kode Supabase; teks asli server tidak boleh tampil. Dialog mendukung konfirmasi email aktif maupun mati
  (26 Des 2026: mati). Akun baru minimal 8 karakter, sama dengan portal.
- Lupa kata sandi membuka `https://mahas.web.id/forgot-password`, bukan `resetPasswordForEmail()` dari aplikasi: tautan
  reset hanya berlaku di browser yang memintanya. Site URL Supabase milik portal, jangan diubah.
- `docs/privacy-policy.html` harus tetap menyebut bahwa admin dan pengajar MAHAS bisa melihat data yang tersinkron. Bagian
  Indonesia dan Inggris diubah bersamaan, beserta tanggal berlakunya.
- Hapus akun (keputusan pemilik, 26 Des 2026): lewat permintaan email ke admin dari dialog Akun, karena
  menghapus `auth.users` ikut menghapus profil, pendaftaran, nilai, dan E-Syahadah MAHAS. Fungsi
  `delete_my_account()` masih ada di database, tetapi izinnya untuk `authenticated` sudah dicabut dan **tidak boleh diberikan lagi**. Admin perlu
  menghapus berkas bukti transfer di Storage secara manual (tidak ikut cascade).
  Penjelasan untuk pengguna: `docs/hapus-akun.html`.
- MAHAS dan Markaz (pengembang aplikasi) adalah lembaga berbeda (pemilik, 26 Des 2026). Karena itu kebijakan privasi menyebut
  MAHAS sebagai lembaga terpisah, dan formulir Data safety Google Play diisi *Shared* = Ya.
- Supabase JS dibundel lokal di `www/vendor/` dan diakses sebagai global `supabase`.

## Konvensi kode

- Tanpa bundler: JavaScript vanilla. Kode baru di file terpisah dan dimuat setelah script aplikasi;
  hook kecil di `index.html` ditandai komentar `[native]`, `[sync]` atau `[pwa]`.
- Plugin Capacitor diakses lewat `window.Capacitor.Plugins` (tanpa import).
- Ikuti gaya yang ada: `$()`, `esc()`, `store`, `toast()`, `openDlg()`.
- RTL: teks Arab selalu memakai class `.ar` (font Scheherazade New → Amiri, `direction:rtl`,
  `unicode-bidi:isolate`). Font baru ditambah lewat `scripts/fonts.mjs`, bukan CSS manual.
- Tautan ke luar (`shamela.ws`, dll.) dibuka Capacitor di browser HP karena origin lain diteruskan
  ke Intent `ACTION_VIEW` (`Bridge.launchIntent`).
- Semua akses jaringan dalam try/catch dan dicek `navigator.onLine`.
- Bahasa UI: Indonesia.

## Android

- Capacitor 9.2 (`@capacitor/core`, `cli`, `android`, `app`). Butuh Node.js ≥ 24.
- `android/variables.gradle` bawaan Capacitor 9: `minSdkVersion 26`, `compileSdkVersion 37`,
  `targetSdkVersion` diubah ke **36** (keputusan pemilik di Fase 2) dan harus tetap tertulis di `defaultConfig`
  `android/app/build.gradle`; tanpa baris itu Gradle memakai compileSdk (37).
- Cadangan otomatis Google dimatikan untuk semua data aplikasi (`res/xml/backup_rules.xml`, `data_extraction_rules.xml`)
  agar sesi masuk dan progres tidak tersalin ke cloud. Pemindahan langsung ke HP baru (Android 12+) tetap boleh.
- Edge-to-edge: `viewport-fit=cover` + `env(safe-area-inset-*)` di `css/native.css`. Plugin inti
  `SystemBars` (bawaan Capacitor 9) meneruskan inset ke WebView ≥ 140, dan memberi padding native
  untuk WebView lama.
- Izin `ACCESS_NETWORK_STATE` wajib ada: tanpanya `navigator.onLine` di WebView selalu `true` dan event `online` tidak pernah datang.
- Tombol Back (`js/native.js`): tutup dialog → tutup laci → tutup menu ⋯ → ke Beranda → keluar aplikasi.
- `android/gradlew` kehilangan bit eksekusi di folder proyek; CI harus `chmod +x android/gradlew`.
- Build Gradle tidak bisa dijalankan di container ini (host Android SDK diblokir); validasi
  build dilakukan di GitHub Actions. Setiap APK dicocokkan dengan `www/` oleh `scripts/cek-apk.mjs`. Uji di emulator Android 16
  (`scripts/uji-emulator.mjs`: luring, tombol Back, pembaruan dari versi lama) dijalankan manual dengan input `uji` pada workflow Build Android.

## Perintah

```bash
npm install              # dependensi
npm run fonts            # salin woff2 dari @fontsource ke www/fonts/ dan tulis fonts.css
npm run serve            # tes di browser: http://localhost:8080
npm run config           # buat www/config.js (env SUPABASE_URL/SUPABASE_ANON_KEY, .env, atau placeholder)
npm run vendor           # salin supabase-js UMD ke www/vendor/
npm run assets           # buat ulang ikon & splash dari assets/
npm run icons            # buat ulang www/icons/ dari assets/icon-only.png
npm run site             # susun _site/ persis seperti yang diterbitkan ke GitHub Pages
npm run sync             # config + npx cap sync android
npm run build:apk        # android/app/build/outputs/apk/debug/app-debug.apk
cd android && ./gradlew bundleRelease   # app-release.aab bertanda tangan (butuh android/key.properties)
```

## Cara memeriksa perubahan

- Jalankan `www/` lewat server lokal dengan jaringan diblokir: semua matan, mind map dan teks Arab
  tampil; tidak ada request ke host luar (kecuali sinkron Supabase) dan tidak ada error console.
- Coba semua fitur di aturan wajib no. 2, di lebar 360px dan desktop, tema terang dan gelap.
- Pastikan progres lama (`mat_done_v2`, `mat_pick_*`) tetap terbaca.
- `node --check` untuk setiap file JS baru; `npx cap sync android` tanpa error.

## Status fase (rencana 6 fase, 23 Des 2026)

1. Audit, CLAUDE.md, .gitignore: **selesai**.
2. Fondasi Capacitor, font offline, edge-to-edge: **sebagian besar sudah ada** dari rencana lama.
   Sisa: `@capacitor/status-bar`, targetSdk 36, konfirmasi appId, folder ikon, `cap sync`.
3. Polish UI mobile, ikon dan splash: **selesai**. Sumber ikon/splash di `assets/` (SVG di `assets/source/`);
   ganti PNG di `assets/` lalu jalankan `npm run assets` untuk membuat ulang `mipmap-*` dan splash.
4. Login, sinkron Supabase, hapus akun: **selesai**. Jalankan `supabase/schema.sql` sekali di SQL Editor.
   `www/js/sync.js` menangkap `localStorage.setItem` untuk `mat_done_v2`/`mat_pick_*` (tanpa mengubah
   kode aplikasi); hook di `index.html`: tombol `#accBtn`, `MaktabahSync.quizDone()` di `quizHasil()`,
   event `maktabah:sync` (muat ulang `done` lalu `render()`), dan 3 tag script. Sebelum login hanya
   hasil kuis yang diantrekan (maks. 500 per pemilik). Isolasi antar akun: lihat Rencana revisi, fase 1.
   `npm run config` membuat `www/config.js` dari env/`.env`/`config.example.js`.
5. Signing release dan GitHub Actions (.apk + .aab): **selesai** (belum dijalankan di GitHub).
   `android/app/build.gradle`: `signingConfigs.release` dari
   `android/key.properties` atau env `ANDROID_KEYSTORE_PATH`/`KEYSTORE_PASSWORD`/`KEY_ALIAS`/`KEY_PASSWORD`.
   `.github/workflows/build-android.yml`: job `debug-apk` (push branch/manual) dan `release-aab`
   (tag `v*` atau manual dengan input release), lolos actionlint. Panduan keytool: `docs/signing.md`.
   Gradle tidak bisa divalidasi di container (Maven Central membalas 429); validasi di Actions.
6. Paket rilis Play Store: **selesai**: `docs/privacy-policy.html`, `PLAY_STORE_CHECKLIST.md`, `README.md`.
   Nama dan email pengembang di `docs/*.html` sudah diisi (24 Des 2026).

## Rencana PWA iPhone (3 fase, 24 Des 2026)

Satu fase per giliran; tunggu konfirmasi pemilik sebelum fase berikutnya.

1. Manifest, ikon iPhone, meta tag iOS: **selesai**. Jika `assets/icon-only.png` diganti, jalankan
   `npm run icons` selain `npm run assets`.
2. Service Worker offline-first dan perbaikan UI kecil: **selesai**. Pengguna web
   menerima versi baru hanya jika `VERSION` di `sw.js` berubah; `scripts/site.mjs` mengisinya otomatis. Berkas baru di `www/` harus
   ditambahkan ke `FILES`. Satu berkas `FILES` yang 404 membatalkan pembaruan (versi lama tetap dipakai).
   Versi baru tampil setelah tombol Muat ulang di Beranda atau pada pembukaan berikutnya. Di layar <= 640px `.tools` memakai `display:contents`.
3. Deploy web dan dokumentasi: **selesai**. Repo publik (keputusan pemilik), karena GitHub Pages di paket Free
   butuh repo publik. Situs: https://haditsstdi-collab.github.io/maktabah-ahkamut-tajwid/. Panduan: `README.md` bagian 7-9.

## Rencana revisi (audit 26 Des 2026)

Satu fase per persetujuan pemilik, dikerjakan lokal **tanpa push/deploy/rilis** sampai pemilik meminta.

1. Keamanan akun dan isolasi progres (`www/js/sync.js`, dialog Akun, halaman hapus akun): **selesai**.
2. Kuis dan pencarian Arab (`www/index.html`): **selesai**.
3. Kenyamanan membaca (`www/index.html`, `css/native.css`, `js/native.js`): **selesai**.
4. Bantuan akun dan kebijakan privasi (`www/js/sync.js`, `docs/*.html`): **selesai**. Usulan perubahan Supabase hanya ditulis,
   tidak dijalankan, dan tidak disimpan di repo ini.
5. Luring, aksesibilitas, dan persiapan rilis (`js/pwa.js`, `sw.js`, `index.html`, `css/native.css`, `android/`): **selesai**.
   Uji HP fisik belum dilakukan; daftarnya di `docs/uji-perangkat.md`.

## Rencana setelah APK uji fase 5 (Fase A sampai E, 26 Des 2026)

Fase A sampai E diterbitkan bersama atas permintaan pemilik (26 Des 2026).

- A. Keutuhan data, B. Navigasi dan pembaca, C. Kuis: **selesai**.
- D. Audit materi: **selesai**, 100 temuan di `laporan-audit-materi.xlsx` (folder berkas proyek, tidak di repo). Penelaah sudah ditunjuk pemilik;
  acuannya edisi yang tersedia di Syamilah. Delapan teks atau rujukan ayat sudah diperbaiki dengan persetujuan pemilik (27 Des 2026): tuhfah 28,
  jazariyyah 67 dan 99, mufid 123 dan 140, salsabil 34, 39, dan 40. Temuan lain jangan diterapkan sebelum disetujui.
  `data/*.js` dibangun dari sumber yang tidak ada di repo; jika dibangun ulang, bawa serta delapan perbaikan ini.
- E. Build dan regresi: **selesai di kode**. APK bertarget 36, versi 1.1.0 (versionCode 2), APK uji bernama `1.1.0-uji.<nomor run>`.
