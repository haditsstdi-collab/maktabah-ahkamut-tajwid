# Maktabah Ahkamut Tajwid

Aplikasi Android **100% offline** berisi syarah per bait dan mind map empat matan tajwid
(Tuhfatul Athfal, Al-Jazariyyah, Al-Mufid, As-Salsabil), dibuat dengan
[Capacitor](https://capacitorjs.com). Login dan sinkronisasi [Supabase](https://supabase.com)
bersifat opsional: tanpa akun dan tanpa internet, aplikasi tetap berjalan penuh.

## Isi folder

| Path | Isi |
|---|---|
| `www/` | Aplikasi web (`index.html`, materi `data/*.js`, font lokal, `js/sync.js`, `js/native.js`) |
| `android/` | Proyek Android native |
| `assets/` | Sumber ikon dan splash (PNG + SVG di `assets/source/`) |
| `supabase/schema.sql` | Tabel, RLS, dan fungsi hapus akun |
| `docs/` | `privacy-policy.html`, `hapus-akun.html`, `signing.md`, `uji-perangkat.md` |
| `.github/workflows/build-android.yml` | Build `app-debug.apk` dan `app-release.aab` otomatis |
| `.github/workflows/deploy-web.yml` | Terbitkan versi web ke GitHub Pages otomatis |
| `PLAY_STORE_CHECKLIST.md` | Teks listing, Data safety, aset, alur rilis |
| `CLAUDE.md` | Catatan arsitektur dan aturan proyek |

> Materi di `www/data/*.js` tidak boleh diubah oleh proses build mana pun.

## 1. Setup di komputer

Butuh **Node.js 24** atau lebih baru dan Git. Untuk build Android di komputer sendiri juga perlu
Android Studio (JDK 21 + Android SDK). Tanpa Android Studio, cukup pakai GitHub Actions (bagian 4).

```bash
npm install
```

## 2. Mengisi kunci Supabase (opsional)

1. Buat proyek di supabase.com.
2. Buka **SQL Editor**, tempel isi `supabase/schema.sql`, lalu **Run**. Langkah ini membuat 3 tabel
   dengan Row Level Security. Fungsi `delete_my_account()` ikut dibuat, tetapi tidak bisa dipanggil pengguna.
3. Buka **Project Settings → API**, salin **Project URL** dan **anon / publishable key**.
   **Jangan** pakai `service_role` key.
4. Salin `.env.example` menjadi `.env`, isi kedua nilai, lalu jalankan:

   ```bash
   npm run config   # menulis www/config.js (sudah di .gitignore)
   ```

   Atau salin `www/config.example.js` menjadi `www/config.js` dan isi langsung.
5. Di **Authentication → Providers → Email**: jika *Confirm email* aktif, pengguna baru harus
   mengklik tautan di email sebelum bisa masuk. Matikan jika ingin langsung bisa masuk.

Selama kunci belum diisi, tombol **Akun** hanya menampilkan "Sinkron belum diaktifkan".

## 3. Mencoba di browser

```bash
npm run serve    # lalu buka http://localhost:8080
```

Matikan Wi-Fi untuk memastikan semuanya tetap tampil offline, termasuk teks Arab berharakat.

## 4. Build APK gratis dengan GitHub Actions

1. Buat repo GitHub (publik jika ingin memakai GitHub Pages gratis, lihat bagian 7), lalu push seluruh folder ini. `node_modules/`, `www/config.js`,
   `.env`, keystore dan hasil build otomatis tidak ikut.
2. Opsional: isi `SUPABASE_URL` dan `SUPABASE_ANON_KEY` di **Settings → Secrets and variables →
   Actions → Variables** (atau Secrets). Keduanya dipakai untuk APK dan versi web.
3. Setiap push ke `main` membuat **app-debug.apk**. Buka tab **Actions → run terbaru → Artifacts →
   app-debug**, unduh zip-nya, ekstrak, lalu pasang APK di HP (izinkan "instal dari sumber tidak
   dikenal").

> **Memperbarui APK uji:** setiap run menandatangani APK debug dengan kunci berbeda, jadi HP bisa menolak memasangnya di atas
> yang lama. Masuk dan sinkronkan akun dulu sebelum menghapus APK lama, karena progres tanpa akun ikut terhapus.
> Versi Google Play tidak terkena masalah ini. Daftar uji di HP: `docs/uji-perangkat.md`.

## 5. Build rilis bertanda tangan (.aab) untuk Play Store

Ikuti `docs/signing.md`:

1. Buat upload keystore dengan `keytool` (sekali saja, simpan baik-baik).
2. Isi secret `ANDROID_KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
3. Push tag versi:

   ```bash
   git tag v1.0.0 && git push origin v1.0.0
   ```

4. Unduh artifact **app-release-aab** dari tab Actions.

## 6. Rilis ke Google Play

Lihat `PLAY_STORE_CHECKLIST.md`: teks listing, aset grafis, formulir Data safety, URL kebijakan
privasi dan hapus akun, serta alur Internal testing → Closed testing (12 penguji selama 14 hari
untuk akun pribadi baru) → Production.

## 7. Versi web di GitHub Pages

Alamat publik: **https://haditsstdi-collab.github.io/maktabah-ahkamut-tajwid/**
(kebijakan privasi: `/privacy-policy.html`, hapus akun: `/hapus-akun.html`).

Mengaktifkan, cukup sekali:

1. Repo harus **publik** di paket GitHub Free.
2. Buka **Settings → Pages**, lalu pada **Source** pilih **GitHub Actions**.
3. Buka **Actions → Deploy Web → Run workflow**. Alamat situs muncul di hasil run.

Setelah itu setiap push ke `main` menerbitkan ulang situs. HP yang sudah memasang aplikasi mengunduh versi
baru di latar belakang saat dibuka dengan internet. Beranda lalu menampilkan tombol **Muat ulang**; tanpa tombol itu pun
versi baru tampil pada pembukaan berikutnya. Beranda juga menunjukkan apakah aplikasi sudah siap dibaca tanpa internet.

Proyek Supabase-nya dipakai bersama portal MAHAS. Jangan mengganti **Site URL** di Supabase (**Authentication →
URL Configuration**) dengan alamat di atas: tautan konfirmasi dan atur ulang kata sandi portal bergantung padanya.
Dari aplikasi, "Lupa kata sandi?" membuka `https://mahas.web.id/forgot-password`.

## 8. Memasang di iPhone (Safari)

1. Buka alamat di atas di **Safari**.
2. Ketuk ikon **Bagikan**. Jika tidak terlihat, buka dulu menu di samping kolom alamat.
3. Pilih **Tambah ke Layar Utama**, nyalakan **Buka sebagai App Web** jika ada, lalu ketuk **Tambah**.
4. Buka sekali dari ikon barunya selagi ada internet. Setelah itu aplikasi bisa dipakai offline.

Progres di aplikasi terpasang terpisah dari Safari, dan iPhone bisa menghapus data yang lama tidak dibuka.
Agar progres aman, login lewat tombol **Akun** dari aplikasi yang sudah dipasang.

## 9. Nanti: App Store

Versi App Store butuh keanggotaan **Apple Developer Program** (berbayar, tahunan). Garis besarnya:

1. `npm install @capacitor/ios && npx cap add ios`. Kode di `www/` dipakai tanpa perubahan, dan Service Worker
   tidak aktif di dalam aplikasi native.
2. Simpan sertifikat distribusi, provisioning profile, dan kunci App Store Connect API di GitHub Secrets.
3. Tambah workflow di runner `macos-latest` yang menjalankan `npx cap sync ios`, lalu `xcodebuild archive` dan
   `xcodebuild -exportArchive` untuk menghasilkan `.ipa`.
4. Unggah ke TestFlight, uji di iPhone, lalu ajukan review App Store.

## Perintah lain

```bash
npm run fonts     # buat ulang www/fonts/ dari paket @fontsource
npm run vendor    # salin supabase-js ke www/vendor/
npm run assets    # buat ulang ikon & splash Android dari assets/
npm run site      # susun _site/ seperti yang terbit di GitHub Pages
npm run sync      # config + npx cap sync android
npm run build:apk # build APK debug di komputer (butuh Android SDK)
```

## Ganti ikon dan splash

Ganti `assets/icon-only.png`, `icon-foreground.png`, `icon-background.png` (1024 × 1024) serta
`splash.png` dan `splash-dark.png` (2732 × 2732), lalu jalankan `npm run assets` dan `npm run sync`.

## Lisensi pihak ketiga

Font Scheherazade New, Amiri dan Inter berlisensi SIL Open Font License (`www/fonts/LICENSE-*.txt`).
supabase-js berlisensi MIT (`www/vendor/LICENSE-supabase-js.txt`).
