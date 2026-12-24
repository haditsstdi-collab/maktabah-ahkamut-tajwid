/* [sync] Login & sinkronisasi Supabase, offline-first.
   - Tanpa config/login/internet: aplikasi tetap memakai localStorage seperti biasa.
   - Perubahan mat_done_v2 dan mat_pick_<matan> ditangkap dari localStorage.setItem,
     dimasukkan ke antrean mat_sync_queue, lalu dikirim saat online dan sudah login.
   - Hasil kuis dikirim lewat MaktabahSync.quizDone() (hook di quizRender). */
(function () {
  'use strict';
  var MATAN = ['tuhfah', 'jazariyyah', 'mufid', 'salsabil'];
  var K_QUEUE = 'mat_sync_queue', K_META = 'mat_sync_meta';
  var LS = window.localStorage;
  var rawSet = Storage.prototype.setItem;
  var cfg = window.MAKTABAH_CONFIG || {};
  var configured = !!(window.supabase && /^https:\/\/.+/.test(cfg.SUPABASE_URL || '') &&
    cfg.SUPABASE_ANON_KEY && cfg.SUPABASE_ANON_KEY !== 'SUPABASE_ANON_KEY');
  var sb = null, user = null, busy = false, timer = 0, lastErr = '';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function jget(k, d) { try { var v = LS.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function jset(k, v) { try { rawSet.call(LS, k, JSON.stringify(v)); } catch (e) {} }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
  }
  function toast(t) { var e = document.getElementById('toast'); if (!e) return; e.textContent = t; e.classList.add('show'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('show'); }, 2200); }
  function online() { return navigator.onLine !== false; }

  /* ---------- antrean ---------- */
  function queue() { return jget(K_QUEUE, []); }
  function enqueue(op) {
    // Belum login: progres/pilihan cukup di localStorage (digabung saat login pertama);
    // hanya hasil kuis yang diantrekan, maksimal 50 terakhir.
    if (!configured || (!user && op.t !== 'quiz')) return;
    var q = queue();
    if (op.t === 'quiz') { var qs = q.filter(function (x) { return x.t === 'quiz'; }); if (qs.length >= 50) q.splice(q.indexOf(qs[0]), 1); }
    // gabungkan: satu op terakhir per bait (done) atau per matan (pick)
    if (op.t === 'done') q = q.filter(function (x) { return !(x.t === 'done' && x.m === op.m && x.n === op.n); });
    if (op.t === 'pick') q = q.filter(function (x) { return !(x.t === 'pick' && x.m === op.m); });
    q.push(op); jset(K_QUEUE, q); schedule();
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(sync, 1500); }

  // Tangkap tulisan aplikasi ke localStorage (tanpa mengubah kode aplikasi).
  Storage.prototype.setItem = function (k, v) {
    var watch = this === LS && (k === 'mat_done_v2' || /^mat_pick_[a-z]+$/.test(k));
    var before = watch ? this.getItem(k) : null;
    rawSet.call(this, k, v);
    if (!watch || before === v) return;
    try {
      if (k === 'mat_done_v2') {
        var a = before ? JSON.parse(before) : {}, b = v ? JSON.parse(v) : {};
        Object.keys(b).forEach(function (x) { if (!a[x]) opDone(x, 1); });
        Object.keys(a).forEach(function (x) { if (!b[x]) opDone(x, 0); });
      } else {
        var m = k.slice(9); if (MATAN.indexOf(m) < 0) return;
        enqueue({ t: 'pick', m: m, arr: JSON.parse(v || '[]'), at: new Date().toISOString() });
      }
    } catch (e) {}
  };
  function opDone(key, val) {
    var p = key.lastIndexOf('-'), m = key.slice(0, p), n = +key.slice(p + 1);
    if (MATAN.indexOf(m) >= 0 && n > 0) enqueue({ t: 'done', m: m, n: n, v: val });
  }

  /* ---------- sinkron ---------- */
  async function push() {
    var q = queue(), keep = [];
    for (var i = 0; i < q.length; i++) {
      var op = q[i], r;
      if (op.t === 'done' && op.v) r = await sb.from('maktabah_progress').upsert({ user_id: user.id, matan_id: op.m, bait_n: op.n }, { onConflict: 'user_id,matan_id,bait_n', ignoreDuplicates: true });
      else if (op.t === 'done') r = await sb.from('maktabah_progress').delete().match({ user_id: user.id, matan_id: op.m, bait_n: op.n });
      else if (op.t === 'pick') r = await sb.from('maktabah_picks').upsert({ user_id: user.id, matan_id: op.m, bait_numbers: op.arr, updated_at: op.at }, { onConflict: 'user_id,matan_id' });
      else if (op.t === 'quiz') r = await sb.from('maktabah_quiz_results').upsert({ user_id: user.id, matan_id: op.m, score: op.score, total_questions: op.total, client_id: op.cid, created_at: op.at }, { onConflict: 'client_id', ignoreDuplicates: true });
      if (!r || r.error) { keep.push(op); lastErr = r && r.error ? r.error.message : ''; }
    }
    // op baru yang masuk selama push tetap disimpan
    var sent = q.filter(function (x) { return keep.indexOf(x) < 0; });
    var now = queue().filter(function (x) { return !sent.some(function (s) { return JSON.stringify(s) === JSON.stringify(x); }); });
    jset(K_QUEUE, now);
    return keep.length === 0;
  }

  async function pull() {
    var a = await sb.from('maktabah_progress').select('matan_id,bait_n').limit(5000);
    var b = await sb.from('maktabah_picks').select('matan_id,bait_numbers,updated_at');
    if (a.error || b.error) { lastErr = (a.error || b.error).message; return false; }
    var q = queue();
    // progres = data server + perubahan lokal yang belum terkirim
    var done = {};
    a.data.forEach(function (r) { done[r.matan_id + '-' + r.bait_n] = 1; });
    q.forEach(function (op) { if (op.t === 'done') { if (op.v) done[op.m + '-' + op.n] = 1; else delete done[op.m + '-' + op.n]; } });
    jset('mat_done_v2', done);
    b.data.forEach(function (r) {
      if (MATAN.indexOf(r.matan_id) < 0) return;
      if (q.some(function (op) { return op.t === 'pick' && op.m === r.matan_id; })) return; // lokal lebih baru
      jset('mat_pick_' + r.matan_id, (r.bait_numbers || []).slice().sort(function (x, y) { return x - y; }));
    });
    return true;
  }

  // Login pertama di perangkat ini: gabungkan (union) progres lokal dengan server.
  async function firstMerge() {
    var done = jget('mat_done_v2', {});
    Object.keys(done).forEach(function (k) { opDone(k, 1); });
    var b = await sb.from('maktabah_picks').select('matan_id,bait_numbers');
    if (b.error) throw b.error;
    MATAN.forEach(function (m) {
      var local = jget('mat_pick_' + m, []);
      var srv = (b.data.find(function (r) { return r.matan_id === m; }) || {}).bait_numbers || [];
      if (!local.length) return;
      var u = Array.from(new Set(local.concat(srv))).sort(function (x, y) { return x - y; });
      enqueue({ t: 'pick', m: m, arr: u, at: new Date().toISOString() });
    });
  }

  async function sync(manual) {
    clearTimeout(timer);
    if (!sb || !user || busy || !online()) { refreshDlg(); return; }
    busy = true; lastErr = ''; refreshDlg();
    try {
      var meta = jget(K_META, {});
      if (meta.uid !== user.id) { await firstMerge(); meta = { uid: user.id }; }
      var ok = await push();
      if (ok && await pull()) {
        meta.at = new Date().toISOString(); jset(K_META, meta);
        window.dispatchEvent(new Event('maktabah:sync'));
        if (manual) toast('Sinkron selesai');
      } else if (manual) toast('Sinkron belum berhasil, akan dicoba lagi');
    } catch (e) { lastErr = e && e.message || 'gagal'; if (manual) toast('Sinkron belum berhasil, akan dicoba lagi'); }
    busy = false; refreshDlg();
  }

  /* ---------- dialog Akun ---------- */
  var dlg = document.getElementById('dlg');
  var accOpen = false;
  function openAcc() {
    document.getElementById('dlgT').textContent = 'Akun & sinkron';
    accOpen = true; render(); if (!dlg.open) dlg.showModal();
  }
  if (dlg) dlg.addEventListener('close', function () { accOpen = false; });
  function refreshDlg() { if (accOpen && dlg.open) render(); }

  function render(mode) {
    var B = document.getElementById('dlgB'), h = '';
    var q = queue(), meta = jget(K_META, {});
    if (!configured) {
      h = '<div class="ref"><b>Sinkron belum diaktifkan</b><p class="muted" style="margin:6px 0 0">Aplikasi berjalan penuh tanpa akun. Progres, bait pilihan, dan skor kuis tersimpan di perangkat ini.</p></div>';
    } else if (!user) {
      h = '<p style="margin-top:0">Masuk agar progres bait, bait pilihan, dan skor kuis tersimpan di akun dan bisa dipakai di perangkat lain. Tanpa akun, aplikasi tetap berjalan penuh.</p>' +
        '<form id="acF" class="pk-top" style="grid-template-columns:1fr">' +
        '<div><label for="acE">Email</label><input id="acE" type="email" autocomplete="email" required style="width:100%;font-size:16px;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--paper2);color:var(--ink)"></div>' +
        '<div><label for="acP">Kata sandi (min. 6 karakter)</label><input id="acP" type="password" autocomplete="current-password" minlength="6" required style="width:100%;font-size:16px;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--paper2);color:var(--ink)"></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn on" id="acIn" type="submit">Masuk</button><button class="btn" id="acUp" type="button">Daftar akun baru</button></div></form>' +
        (online() ? '' : '<p class="muted">Anda sedang offline. Masuk dan daftar butuh internet.</p>');
    } else if (mode === 'del') {
      h = '<div class="lahn"><b>Hapus akun secara permanen?</b><p style="margin:6px 0">Akun <b>' + esc(user.email) + '</b> beserta semua data di server (progres bait, bait pilihan, skor kuis) akan dihapus dan tidak bisa dikembalikan. Data di perangkat ini tetap ada.</p>' +
        '<label for="acC" class="muted">Ketik <b>HAPUS</b> untuk konfirmasi</label><div class="pk-row" style="margin-top:4px"><input id="acC" autocomplete="off" style="flex:1;font-size:16px;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--paper2);color:var(--ink)"></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn" id="acBack">Batal</button><button class="btn" id="acDel2" style="border-color:var(--rose);color:var(--rose)" disabled>Hapus akun saya</button></div></div>';
    } else {
      h = '<div class="ref"><b>' + esc(user.email) + '</b><p class="muted" style="margin:6px 0 0">' +
        (busy ? 'Sedang menyinkronkan…' : (meta.at ? 'Terakhir sinkron: ' + esc(new Date(meta.at).toLocaleString('id-ID')) : 'Belum pernah sinkron')) +
        (q.length ? ' · ' + q.length + ' perubahan menunggu' : '') + (online() ? '' : ' · offline') + '</p>' +
        (lastErr ? '<p class="muted" style="margin:4px 0 0">Akan dicoba lagi otomatis.</p>' : '') + '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn on" id="acSync" ' + (busy || !online() ? 'disabled' : '') + '>Sinkron sekarang</button><button class="btn" id="acOut">Keluar</button></div>' +
        '<hr style="border:0;border-top:1px solid var(--line);margin:16px 0"><p class="muted" style="margin:0 0 8px">Ingin berhenti memakai akun? Semua data akun di server bisa dihapus.</p><button class="btn" id="acDel" style="border-color:var(--rose);color:var(--rose)">Hapus akun…</button>';
    }
    if (mode !== 'del' && window.MaktabahPWA) h += window.MaktabahPWA.hint(); // [pwa]
    B.innerHTML = h; bind(B);
  }

  function bind(B) {
    var f = B.querySelector('#acF');
    if (f) {
      var go = async function (signup) {
        var e = B.querySelector('#acE').value.trim(), p = B.querySelector('#acP').value;
        if (!e || p.length < 6) { toast('Isi email dan kata sandi minimal 6 karakter'); return; }
        if (!online()) { toast('Butuh koneksi internet'); return; }
        try {
          var r = signup ? await sb.auth.signUp({ email: e, password: p }) : await sb.auth.signInWithPassword({ email: e, password: p });
          if (r.error) { toast(signup ? 'Pendaftaran gagal: ' + r.error.message : 'Gagal masuk: email atau kata sandi salah'); return; }
          if (signup && !r.data.session) { toast('Akun dibuat. Cek email untuk konfirmasi, lalu masuk.'); return; }
        } catch (x) { toast('Tidak dapat terhubung ke server'); }
      };
      f.onsubmit = function (ev) { ev.preventDefault(); go(false); };
      B.querySelector('#acUp').onclick = function () { if (f.reportValidity()) go(true); };
    }
    var s = B.querySelector('#acSync'); if (s) s.onclick = function () { sync(true); };
    var o = B.querySelector('#acOut'); if (o) o.onclick = async function () {
      if (queue().length && online()) { try { await sync(); } catch (e) {} } // kirim sisa antrean dulu
      try { await sb.auth.signOut({ scope: 'local' }); } catch (e) {}
      jset(K_QUEUE, []); jset(K_META, {}); toast('Anda sudah keluar. Progres tetap tersimpan di perangkat ini.');
    };
    var d = B.querySelector('#acDel'); if (d) d.onclick = function () { render('del'); };
    var bk = B.querySelector('#acBack'); if (bk) bk.onclick = function () { render(); };
    var c = B.querySelector('#acC'), d2 = B.querySelector('#acDel2');
    if (c && d2) {
      c.oninput = function () { d2.disabled = c.value.trim().toUpperCase() !== 'HAPUS'; };
      d2.onclick = async function () {
        if (!online()) { toast('Butuh koneksi internet untuk menghapus akun'); return; }
        d2.disabled = true;
        try {
          var r = await sb.rpc('delete_my_account');
          if (r.error) throw r.error;
          try { await sb.auth.signOut({ scope: 'local' }); } catch (e) {}
          jset(K_QUEUE, []); jset(K_META, {}); user = null;
          toast('Akun dan data server sudah dihapus'); render();
        } catch (e) { d2.disabled = false; toast('Penghapusan gagal, coba lagi'); }
      };
    }
  }

  /* ---------- tombol header & API ---------- */
  var btn = document.getElementById('accBtn');
  if (btn) btn.onclick = openAcc;
  function label() { if (btn) btn.textContent = user ? 'Akun ✓' : 'Akun'; }

  window.MaktabahSync = {
    configured: configured,
    quizDone: function (m, score, total) {
      if (MATAN.indexOf(m) < 0 || !(total > 0)) return;
      enqueue({ t: 'quiz', m: m, score: score, total: total, cid: uuid(), at: new Date().toISOString() });
    },
    sync: function () { return sync(true); }
  };

  if (!configured) return;
  try {
    sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'mat_sync_auth' }
    });
  } catch (e) { sb = null; return; }
  sb.auth.onAuthStateChange(function (ev, session) {
    user = session ? session.user : null; label();
    if (ev === 'SIGNED_IN' || ev === 'INITIAL_SESSION') schedule();
    setTimeout(refreshDlg, 0);
  });
  window.addEventListener('online', function () { schedule(); refreshDlg(); });
  window.addEventListener('offline', refreshDlg);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) schedule(); });
  var P = window.Capacitor && window.Capacitor.Plugins;
  if (P && P.App && P.App.addListener) P.App.addListener('resume', schedule);
})();
