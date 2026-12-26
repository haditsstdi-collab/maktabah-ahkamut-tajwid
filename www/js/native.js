/* [native] Perilaku khusus APK (Capacitor). Di browser biasa file ini tidak melakukan apa-apa. */
(function () {
  var Cap = window.Capacitor;
  if (!Cap || !Cap.isNativePlatform || !Cap.isNativePlatform()) return;
  var P = Cap.Plugins || {};

  // Ikon status bar terang di atas header hijau tua (@capacitor/status-bar; cadangan: SystemBars inti).
  // Android 15/16 selalu edge-to-edge, jadi hanya gaya ikon yang diatur, bukan warna latar.
  try {
    if (P.StatusBar) P.StatusBar.setStyle({ style: 'DARK' }).catch(function () {});
    else if (P.SystemBars) P.SystemBars.setStyle({ style: 'DARK', bar: 'StatusBar' });
    // WebView lama (< 140): bilah navigasi ikut berlatar hijau tua, jadi ikonnya juga dibuat terang.
    var wv = /Chrome\/(\d+)/.exec(navigator.userAgent);
    if (wv && +wv[1] < 140 && P.SystemBars) P.SystemBars.setStyle({ style: 'DARK', bar: 'NavigationBar' }).catch(function () {});
  } catch (e) {}

  // Tombol Back fisik Android:
  // 1) tutup dialog (Kuis, Pustaka, Pilih Bait, Lembar Belajar)
  // 2) tutup laci bab, lalu menu ⋯ di header HP
  // 3) dari halaman bait, kembali ke Beranda
  // 4) di Beranda, keluar dari aplikasi
  function onBack() {
    var dlg = document.getElementById('dlg');
    if (dlg && dlg.open) { dlg.close(); return; }
    var body = document.body;
    if (body.classList.contains('drawer')) { document.getElementById('sideX').click(); return; }
    if (body.classList.contains('menu')) { document.getElementById('moreBtn').click(); return; }
    var h = location.hash.slice(1);
    if (h && h !== 'beranda') { location.hash = 'beranda'; return; }
    if (P.App) P.App.exitApp();
  }
  if (P.App && P.App.addListener) P.App.addListener('backButton', onBack);

  // Tautan ke situs luar (Maktabah Syamilah, dll.) dibuka oleh Capacitor di browser HP,
  // karena navigasi ke origin lain selalu diteruskan ke Intent ACTION_VIEW (Bridge.launchIntent).
})();
