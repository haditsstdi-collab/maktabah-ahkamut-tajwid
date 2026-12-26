/* [pwa] Khusus versi web. Di APK (Capacitor) file ini tidak melakukan apa-apa.
   1) Mendaftarkan sw.js agar aplikasi terbuka tanpa internet, dan menampilkan statusnya di Beranda.
   2) Petunjuk memasang ke layar utama, hanya di iPhone/iPad yang belum memasangnya.
   Dimuat sebelum script aplikasi karena home() memanggil MaktabahPWA.hint(). */
(function () {
  'use strict';
  var Cap = window.Capacitor;
  var native = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
  var web = !native && location.protocol === 'https:' && location.hostname !== 'localhost'; // https://localhost = WebView Capacitor

  /* ---------- status luring ---------- */
  var SW = web && navigator.serviceWorker, reg = null, tahap = '', baru = false;
  var ISI = {
    siapkan: 'Menyiapkan materi agar bisa dibaca tanpa internet…',
    siap: '✓ Siap dibaca tanpa internet.',
    gagal: 'Unduhan belum lengkap, jadi aplikasi belum tentu terbuka tanpa internet. Periksa internet dan ruang penyimpanan perangkat. <button class="btn" data-pwa="coba">Coba lagi</button>',
    baru: 'Versi baru sudah terunduh. Progres Anda tetap ada, tetapi kuis yang belum selesai akan hilang. <button class="btn" data-pwa="muat">Muat ulang</button>'
  };
  function isi() { return ISI[baru ? 'baru' : tahap] || ''; }
  function status() { return SW ? '<div class="pwa-st" id="pwaSt" role="status">' + isi() + '</div>' : ''; }
  function set(t) { tahap = t; var e = document.getElementById('pwaSt'); if (e) e.innerHTML = isi(); }
  function cek() {
    var w = reg && reg.active; if (!w) return;
    var c = new MessageChannel();
    c.port1.onmessage = function (e) { set(e.data ? 'siap' : 'gagal'); };
    w.postMessage('cek', [c.port2]);
  }
  function pantau(w) {
    if (!w || w._dipantau) return;
    var lama = !!reg.active; // pembaruan; versi lama tetap jalan jika unduhan ini gagal
    w._dipantau = true;
    if (!lama) set('siapkan');
    w.addEventListener('statechange', function () {
      if (w.state === 'activated') { baru = lama; cek(); }
      else if (w.state === 'redundant' && !lama) set('gagal');
    });
  }
  function daftar() {
    SW.register('sw.js').then(function (r) {
      reg = r; pantau(r.installing); r.addEventListener('updatefound', function () { pantau(r.installing); });
      if (!r.installing) cek();
    }).catch(function () { set('gagal'); });
  }
  if (SW) {
    window.addEventListener('load', daftar);
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-pwa]'); if (!b) return;
      if (b.dataset.pwa === 'muat') { location.reload(); return; }
      set('siapkan'); daftar();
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
  window.MaktabahPWA = { hint: hint, status: status };

  // Beranda tampil sebelum js/sync.js dimuat; perbarui agar anjuran login ikut muncul jika akun aktif.
  window.addEventListener('load', function () {
    var el = document.querySelector('#view .pwa-hint');
    if (el && !el.open) el.outerHTML = hint();
  });
})();
