# Uji di HP fisik sebelum rilis

Uji otomatis hanya berjalan di Chromium dengan server tiruan. Daftar ini untuk hal yang hanya bisa dipastikan di HP
sungguhan. Pakai akun uji, bukan akun peserta. Catat merek HP, versi sistem, dan hasil tiap nomor.

## A. Android (APK uji)

1. Pasang APK dalam mode pesawat, lalu buka. Keempat matan, peta, dan harakat tampil.
2. Tandai satu bait paham, pilih tiga bait, tutup paksa aplikasi, lalu buka lagi. Semuanya masih ada.
3. Tombol Back menutup berurutan: dialog, laci bab, menu ⋯, lalu kembali ke Beranda, lalu keluar.
4. Coba navigasi gestur dan navigasi tiga tombol. Header dan tombol bawah tidak tertutup sistem.
5. Putar HP saat membaca Syarah. Posisi baca tidak melompat.
6. Buka **Akun**, ketuk kolom email. Keyboard tidak menutupi kolom dan tombol Masuk.
7. Ketuk **Lupa kata sandi?** lalu **Buka halaman portal**. Browser terbuka, email datang, dan sandi baru bisa dipakai.
8. Masuk, tandai bait, matikan internet, tandai lagi, nyalakan internet. Kedua tanda sampai di HP kedua.
9. Keluar, lalu masuk dengan akun uji lain. Progres akun pertama tidak terlihat.
10. Ubah ukuran huruf sistem ke yang terbesar. Tombol dan bait tetap terbaca.
11. TalkBack: buka bait berikutnya. Yang dibacakan pertama adalah judul bait, bukan seluruh halaman.
12. Buka tautan Maktabah Syamilah, lalu kembali. Aplikasi masih di bait yang sama.

## B. iPhone (Safari dan Layar Utama)

1. Buka situs di Safari. Beranda menampilkan "Menyiapkan materi", lalu "Siap dibaca tanpa internet".
2. Pasang ke Layar Utama, buka dari ikonnya, tunggu status "Siap", lalu nyalakan mode pesawat dan buka lagi.
3. Ulangi dengan mematikan internet saat status masih "Menyiapkan". Aplikasi menjelaskan bahwa unduhan belum lengkap.
4. Header tidak tertutup poni, dan tombol bawah tidak tertutup garis Home.
5. **Lupa kata sandi?** dari ikon Layar Utama menampilkan petunjuk membuka alamat di Safari. Ikuti sampai sandi berganti.
6. VoiceOver: buka laci bab, pilih bait, lalu tutup dialog Kuis. Fokus berpindah ke tempat yang masuk akal.
7. Setelah versi baru terbit, Beranda menampilkan "Versi baru sudah terunduh". Progres tetap ada setelah **Muat ulang**.

## C. Setelah AAB masuk Internal testing

1. Pasang dari tautan uji Google Play, bukan dari APK uji.
2. Terbitkan versi kedua dengan `versionCode` lebih tinggi. Setelah diperbarui, progres tanpa akun masih ada.
3. Ulangi A1, A3, A7, dan A8. Versi rilis memakai R8 (`minifyEnabled`), jadi hasilnya bisa berbeda dari APK uji.
