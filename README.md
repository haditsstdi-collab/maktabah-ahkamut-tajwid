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
| `docs/` | `privacy-policy.html`, `hapus-akun.html`, `signing.md` |
| `.github/workflows/build-android.yml` | Build `app-debug.apk` dan `app-release.aab` otomatis |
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
   dengan Row Level Security dan fungsi `delete_my_account()`.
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

1. Buat repo GitHub (boleh privat), lalu push seluruh folder ini. `node_modules/`, `www/config.js`,
   `.env`, keystore dan hasil build otomatis tidak ikut.
2. Opsional: isi secret `SUPABASE_URL` dan `SUPABASE_ANON_KEY` di
   **Settings → Secrets and variables → Actions**.
3. Setiap push ke `main` membuat **app-debug.apk**. Buka tab **Actions → run terbaru → Artifacts →
   app-debug**, unduh zip-nya, ekstrak, lalu pasang APK di HP (izinkan "instal dari sumber tidak
   dikenal").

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

## Perintah lain

```bash
npm run fonts     # buat ulang www/fonts/ dari paket @fontsource
npm run vendor    # salin supabase-js ke www/vendor/
npm run assets    # buat ulang ikon & splash Android dari assets/
npm run sync      # config + npx cap sync android
npm run build:apk # build APK debug di komputer (butuh Android SDK)
```

## Ganti ikon dan splash

Ganti `assets/icon-only.png`, `icon-foreground.png`, `icon-background.png` (1024 × 1024) serta
`splash.png` dan `splash-dark.png` (2732 × 2732), lalu jalankan `npm run assets` dan `npm run sync`.

## Lisensi pihak ketiga

Font Scheherazade New, Amiri dan Inter berlisensi SIL Open Font License (`www/fonts/LICENSE-*.txt`).
supabase-js berlisensi MIT (`www/vendor/LICENSE-supabase-js.txt`).
