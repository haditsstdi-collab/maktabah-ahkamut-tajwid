/* [pwa] Khusus versi web. Di APK (Capacitor) file ini tidak melakukan apa-apa.
   1) Mendaftarkan sw.js agar aplikasi terbuka tanpa internet.
   2) Petunjuk memasang ke layar utama, hanya di iPhone/iPad yang belum memasangnya.
   Dimuat sebelum script aplikasi karena home() memanggil MaktabahPWA.hint(). */
(function () {
  'use strict';
  var Cap = window.Capacitor;
  var native = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
  var web = !native && location.protocol === 'https:' && location.hostname !== 'localhost'; // https://localhost = WebView Capacitor

  if (web && 'serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); // iPadOS menyamar sebagai Mac
  var installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

  // Safari bisa menghapus data situs yang lama tidak dibuka; minta agar data aplikasi terpasang dipertahankan.
  if (!native && ios && installed && navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(function () {});
  }

  function hint() {
    if (native || !ios || installed) return '';
    var login = window.MaktabahSync && window.MaktabahSync.configured;
    return '<details class="ref pwa-hint"><summary><b>Pasang di layar utama iPhone</b></summary><ol>' +
      '<li>Ketuk ikon <b>Bagikan</b> di Safari. Jika tidak terlihat, buka dulu menu di samping kolom alamat.</li>' +
      '<li>Pilih <b>Tambah ke Layar Utama</b>, nyalakan <b>Buka sebagai App Web</b> jika ada, lalu ketuk <b>Tambah</b>.</li>' +
      '<li>Buka sekali dari ikon barunya selagi ada internet. Setelah itu bisa dipakai offline.</li></ol>' +
      '<p class="muted">Aplikasi di layar utama menyimpan progresnya sendiri, terpisah dari Safari, dan iPhone bisa menghapus data yang lama tidak dibuka.' +
      (login ? ' Agar progres aman, masuk lewat <b>⋯</b> lalu <b>Akun</b> di aplikasi yang sudah dipasang.' : '') + '</p></details>';
  }
  window.MaktabahPWA = { hint: hint };

  // Beranda tampil sebelum js/sync.js dimuat; perbarui agar anjuran login ikut muncul jika akun aktif.
  window.addEventListener('load', function () {
    var el = document.querySelector('#view .pwa-hint');
    if (el && !el.open) el.outerHTML = hint();
  });
})();
