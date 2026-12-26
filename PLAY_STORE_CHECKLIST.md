# Checklist rilis Google Play: Maktabah Ahkamut Tajwid

Isi tanda `[ ]` saat selesai. Teks bertanda `GANTI_...` wajib Anda isi.

## 0. Prasyarat

- [ ] Akun Google Play Console (biaya pendaftaran sekali bayar) dan verifikasi identitas selesai.
- [ ] `supabase/schema.sql` sudah dijalankan di SQL Editor Supabase.
- [ ] GitHub Secrets sudah diisi (lihat `docs/signing.md`), dan workflow **Build Android** menghasilkan
      `app-debug.apk` serta `app-release.aab` tanpa error.
- [ ] `app-debug.apk` sudah dicoba di HP menurut `docs/uji-perangkat.md` (bagian A), dan versi iPhone menurut bagian B.
- [ ] Kebijakan privasi dan halaman hapus akun (nama, email dan tanggal sudah diisi) **bisa dibuka publik** di
      `https://haditsstdi-collab.github.io/maktabah-ahkamut-tajwid/privacy-policy.html` dan
      `https://haditsstdi-collab.github.io/maktabah-ahkamut-tajwid/hapus-akun.html` (README bagian 7).
- [ ] Target API sudah memenuhi syarat: `targetSdkVersion 36` (wajib untuk aplikasi baru dan update
      sejak 31 Agustus 2026). Aplikasi tidak memakai library native, jadi syarat 16 KB page size aman.

## 1. Teks listing

**Nama aplikasi** (maks. 30 karakter, 23 terpakai)

> Maktabah Ahkamut Tajwid

**Deskripsi singkat** (maks. 80 karakter, 78 terpakai)

> Syarah per bait & mind map 4 matan tajwid: Tuhfah, Jazariyyah, Mufid, Salsabil

**Deskripsi lengkap** (maks. 4.000 karakter)

> Maktabah Ahkamut Tajwid menyajikan syarah per bait empat matan tajwid yang biasa dikaji di pesantren dan majelis Al-Qur'an, lengkap dengan peta pikiran (mind map) untuk setiap bait.
>
> MATAN YANG TERSEDIA
> • Tuhfatul Athfal, Syaikh Sulaiman al-Jamzuri
> • Al-Muqaddimah al-Jazariyyah, Imam Ibnul Jazari
> • Al-Mufid fit Tajwid, Imam Syihabuddin ath-Thibi
> • As-Salsabil asy-Syafi, Syaikh 'Utsman bin Sulaiman Murad
>
> DI SETIAP BAIT
> • Teks bait berharakat lengkap dengan huruf Arab yang jelas
> • Terjemahan bahasa Indonesia dan kosakata (mufradat)
> • Syarah yang merujuk kitab-kitab syarah, beserta nukilan teks Arabnya dan tautan ke Maktabah Syamilah
> • Tahqiq lafzh dan perbedaan naskah
> • Tahqiq, faedah dan khilaf, serta faedah daurah
> • Contoh ayat Al-Qur'an dan catatan "waspada lahn"
> • Peta pikiran per bait dan per bab, bisa juga ditampilkan sebagai daftar
>
> FITUR BELAJAR
> • Kuis per matan dan per bab, dengan pembahasan tiap soal
> • Pilih bait untuk dihafal dan cetak "lembar belajar"
> • Tandai bait yang sudah dipahami dan pantau progres per matan
> • Mode mengajar untuk mengajar atau belajar bersama lewat layar
> • Perbesar dan perkecil huruf Arab, tema terang dan gelap
> • Pencarian bait, istilah, dan terjemahan di empat matan
>
> 100% OFFLINE
> Semua materi tersimpan di dalam aplikasi. Tidak butuh internet, tidak ada iklan.
>
> AKUN OPSIONAL
> Masuk dengan email bila ingin progres, bait pilihan dan skor kuis tersinkron antarperangkat. Akunnya sama dengan akun portal MAHAS, dan data yang tersinkron bisa dilihat admin serta pengajar MAHAS. Data Maktabah bisa dihapus langsung di aplikasi, dan penghapusan akun bisa diminta dari sana.
>
> Riwayat Hafsh 'an 'Ashim, thariq asy-Syathibiyyah.

**Kategori:** Pendidikan (Education). **Tag** yang disarankan: Pendidikan, Buku & Referensi.

## 2. Aset grafis yang harus Anda siapkan

| Aset | Ukuran / format | Catatan |
|---|---|---|
| Ikon aplikasi | 512 × 512 px, PNG 32-bit, maks. 1 MB | Bisa dari `assets/icon-only.png` (1024 px) yang diperkecil, atau ikon final Anda |
| Feature graphic | 1024 × 500 px, JPG atau PNG 24-bit (tanpa transparansi) | Wajib; tampil di atas listing |
| Screenshot HP | minimal 2 (disarankan 4 sampai 8), sisi pendek ≥ 320 px, sisi panjang ≤ 3840 px, rasio maks. 2:1 | Contoh: beranda, halaman bait + mind map, kuis, pilih bait |
| Screenshot tablet 7" dan 10" | opsional | Disarankan karena aplikasi responsif |

Ikon dan splash di dalam APK saat ini masih placeholder. Ganti PNG di `assets/` lalu jalankan `npm run assets`.

## 3. Formulir di Play Console (App content)

- [ ] **Privacy policy:** URL publik `docs/privacy-policy.html`.
- [ ] **App access:** pilih *All functionality is available without special access*. Semua fitur
      bisa dipakai tanpa login; login hanya untuk sinkronisasi. (Opsional: berikan akun uji agar
      reviewer bisa mencoba sinkron.)
- [ ] **Ads:** *No, my app does not contain ads*.
- [ ] **Content rating:** isi kuesioner IARC; kategori Referensi/Pendidikan, tanpa kekerasan, tanpa
      konten pengguna yang dibagikan, tanpa pembelian.
- [ ] **Target audience:** tentukan rentang usia. Jika memilih di bawah 13 tahun, aplikasi masuk
      kebijakan *Families* dengan syarat tambahan. Saran: 13+ kecuali memang ditujukan untuk anak.
- [ ] **News app:** Tidak. **Government app:** Tidak. **Financial features:** Tidak. **Health:** Tidak.
- [ ] **Account deletion:** *Yes*, aplikasi punya akun. Isi URL publik `docs/hapus-akun.html` dan
      jelaskan bahwa data Maktabah bisa dihapus langsung di aplikasi (Akun → Hapus data Maktabah…),
      sedangkan akun yang dipakai bersama MAHAS dihapus lewat permintaan (Akun → Minta hapus akun…).
      Periksa lagi kebijakan *User data* Google sebelum rilis.

### Data safety

| Pertanyaan | Jawaban |
|---|---|
| Apakah aplikasi mengumpulkan atau membagikan data pengguna? | **Ya** (hanya jika pengguna membuat akun) |
| Apakah semua data dienkripsi saat dikirim? | **Ya** (HTTPS ke Supabase) |
| Apakah pengguna bisa meminta data dihapus? | **Ya** (data Maktabah langsung di aplikasi; akun lewat permintaan di aplikasi atau URL hapus akun) |

Jenis data yang **dikumpulkan** dan **dibagikan** (*Shared*). MAHAS adalah lembaga yang terpisah dari
pengembang aplikasi, dan akun serta data yang tersinkron dipakai juga oleh portalnya, jadi MAHAS dihitung
pihak ketiga. Supabase tidak dihitung, karena hanya memproses data sebagai penyedia layanan:

| Kategori → jenis | Dikumpulkan | Dibagikan | Opsional? | Tujuan |
|---|---|---|---|---|
| Personal info → **Email address** | Ya | Ya (akun yang sama dipakai portal MAHAS) | Opsional (akun tidak wajib) | Account management, App functionality |
| Personal info → **User IDs** (id akun Supabase) | Ya | Ya | Opsional | Account management, App functionality |
| App activity → **Other actions** (bait ditandai paham, bait pilihan, skor kuis) | Ya | Ya (dilihat admin dan pengajar MAHAS) | Opsional | App functionality |

Tidak dikumpulkan: lokasi, kontak, foto, file, identitas perangkat, info keuangan, kesehatan,
pesan, riwayat browsing, data analitik, crash log.

Google mengecualikan data yang dikirim setelah pemberitahuan jelas dan persetujuan di dalam aplikasi. Jangan
memakai pengecualian itu: dialog Akun hanya memberi keterangan, belum meminta persetujuan khusus untuk MAHAS.

Data disimpan sementara? **Tidak**, disimpan sampai pengguna menghapusnya atau akunnya dihapus.

## 4. Upload dan alur rilis

1. **Buat aplikasi** di Play Console: nama, bahasa default Indonesia, *App*, *Free*.
2. **Play App Signing:** biarkan Google mengelola *app signing key*. File `.aab` Anda ditandatangani
   dengan *upload key* dari `docs/signing.md`.
3. **Internal testing:** upload `app-release.aab` (artifact `app-release-aab` dari GitHub Actions),
   tambahkan email Anda sendiri sebagai penguji, pasang dari tautan uji, cek semua fitur.
4. **Closed testing:** untuk akun developer **pribadi** yang dibuat setelah 13 November 2023,
   wajib minimal **12 penguji** yang terus ikut (opt-in) selama **14 hari berturut-turut** sebelum
   bisa mengajukan akses produksi. Kumpulkan masukan nyata dan perbaiki bila perlu.
5. **Ajukan production access** di Dashboard, jawab pertanyaan tentang pengujian dengan jujur.
6. **Production:** buat rilis dari AAB yang sama atau yang lebih baru, isi catatan rilis, kirim untuk
   ditinjau (biasanya beberapa hari).
7. **Update berikutnya:** naikkan `versionCode` dan `versionName` di `android/app/build.gradle`,
   push tag `vX.Y.Z`, lalu upload AAB baru.
