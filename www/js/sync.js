/* [sync] Login & sinkronisasi Supabase, offline-first.
   - Tanpa config/login/internet: aplikasi tetap memakai localStorage seperti biasa.
   - Kunci mat_done_v2, mat_pick_<matan> dan mat_last_<matan> adalah RUANG AKTIF, dan mat_sync_owner
     mencatat pemiliknya: 'guest' atau id akun. Saat pemilik berganti, isi ruang aktif disimpan ke
     mat_sync_space_<pemilik> lalu ruang pemilik baru dimuat, jadi data A tidak pernah terbaca oleh B.
   - Perubahan ditangkap dari localStorage.setItem lalu masuk antrean mat_sync_queue_<pemilik>.
     Antrean hanya dikirim oleh akun pemiliknya.
   - Data tamu baru masuk ke akun jika pengguna menyetujuinya di dialog Akun.
   - Hasil kuis dikirim lewat MaktabahSync.quizDone() (hook di quizHasil). */
(function () {
  'use strict';
  var MATAN = ['tuhfah', 'jazariyyah', 'mufid', 'salsabil'];
  var GUEST = 'guest', AUTH = 'mat_sync_auth';
  var K_OWNER = 'mat_sync_owner', K_SKIP = 'mat_sync_skip';
  var SPACE = 'mat_sync_space_', QUEUE = 'mat_sync_queue_', META = 'mat_sync_meta_';
  var ACTIVE = ['mat_done_v2'];
  MATAN.forEach(function (m) { ACTIVE.push('mat_pick_' + m, 'mat_last_' + m); });
  var MAX_QUIZ = 500; // hasil kuis tertunda per pemilik
  var MIN_QUIZ = 3; // skor latihan lebih pendek tidak dikirim: dasbor MAHAS merata-ratakan persen tiap sesi
  var MIN_PASS = 8; // hanya untuk akun baru, sama dengan portal MAHAS
  var SITE = 'https://haditsstdi-collab.github.io/maktabah-ahkamut-tajwid/', DEL_PAGE = SITE + 'hapus-akun.html', PRIV_PAGE = SITE + 'privacy-policy.html';
  // Akunnya sama dengan portal MAHAS. Tautan reset hanya berlaku di browser yang memintanya, jadi diminta dari portal.
  var RESET = 'mahas.web.id/forgot-password', MAIL = 'maqiqihya@gmail.com';
  var RETRY = [30000, 120000, 600000]; // setelah itu menunggu online, aplikasi dibuka lagi, atau tombol
  var LS = window.localStorage;
  var rawSet = Storage.prototype.setItem;
  var cfg = window.MAKTABAH_CONFIG || {};
  var configured = !!(window.supabase && /^https:\/\/.+/.test(cfg.SUPABASE_URL || '') &&
    cfg.SUPABASE_ANON_KEY && cfg.SUPABASE_ANON_KEY !== 'SUPABASE_ANON_KEY');
  // run bertambah setiap akun berganti; sinkron yang lebih lama berhenti tanpa menulis apa pun.
  var sb = null, user = null, busy = false, run = 0, timer = 0, tries = 0, lastErr = '', deleting = false, leaving = false, flight = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function parse(v, d) { try { return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function jget(k, d) { try { return parse(LS.getItem(k), d); } catch (e) { return d; } }
  function jset(k, v) { try { rawSet.call(LS, k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function del(k) { try { LS.removeItem(k); } catch (e) {} }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function byNum(x, y) { return x - y; }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
  }
  function toast(t, ms) { var e = document.getElementById('toast'); if (!e) return; e.textContent = t; e.classList.add('show'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('show'); }, ms || 2200); }
  function online() { return navigator.onLine !== false; }
  function changed(owner) { window.dispatchEvent(new CustomEvent('maktabah:sync', { detail: { changed: true, owner: !!owner } })); }

  /* ---------- pemilik & ruang data ---------- */
  function owner() { return jget(K_OWNER, GUEST) || GUEST; }
  function queue(o) { return arr(jget(QUEUE + (o || owner()), [])); }
  function meta(o) { return obj(jget(META + o, {})); }

  // Isi ruang disimpan sebagai teks mentah agar data yang tidak terbaca pun tidak hilang.
  function loadSpace(o) {
    var sp = obj(jget(SPACE + o, {}));
    ACTIVE.forEach(function (k) { if (typeof sp[k] === 'string') rawSet.call(LS, k, sp[k]); else del(k); });
    if (!jset(K_OWNER, o)) throw new Error('penuh');
    del(SPACE + o);
  }
  // Mengembalikan false jika penyimpanan penuh; ruang aktif lalu tetap milik pemilik lama.
  function switchTo(o) {
    var from = owner(), sp = {};
    if (from === o) return true;
    ACTIVE.forEach(function (k) { var v = LS.getItem(k); if (v !== null) sp[k] = v; });
    if (!jset(SPACE + from, sp)) return false;
    if (!jset(K_OWNER, '>' + o)) { del(SPACE + from); return false; } // penanda: perpindahan belum selesai
    try { loadSpace(o); return true; }
    catch (e) { try { loadSpace(from); } catch (x) {} return false; }
  }
  function migrate() {
    var o = jget(K_OWNER, null);
    if (typeof o === 'string' && o.charAt(0) === '>') { try { loadSpace(o.slice(1)); changed(true); } catch (e) {} return; }
    if (o) return;
    // Versi lama: data lokal milik akun terakhir yang selesai sinkron. Tanpa catatan itu pemiliknya
    // tidak pasti, jadi diperlakukan sebagai data tamu dan tidak dikirim tanpa persetujuan.
    var m = obj(jget('mat_sync_meta', {})), q = arr(jget('mat_sync_queue', []));
    o = m.uid || GUEST;
    if (o === GUEST) q = q.filter(function (x) { return x.t === 'quiz'; });
    if (q.length && !jset(QUEUE + o, q)) return;
    if (m.uid) jset(META + o, { at: m.at });
    if (!jset(K_OWNER, o)) return;
    del('mat_sync_queue'); del('mat_sync_meta');
  }
  function guestInfo() {
    var sp = obj(jget(SPACE + GUEST, {})), done = obj(parse(sp.mat_done_v2, {})), pk = 0;
    MATAN.forEach(function (m) { pk += arr(parse(sp['mat_pick_' + m], [])).length; });
    var g = { done: Object.keys(done).length, picks: pk, quiz: queue(GUEST).length };
    g.any = !!(g.done || g.picks || g.quiz); return g;
  }

  // Ada ruang milik akun yang belum masuk lagi (sesi berakhir atau keluar sambil menyimpan perubahan)
  function kept() {
    for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (k.indexOf(SPACE) === 0 && k !== SPACE + GUEST) return true; }
    return false;
  }

  /* ---------- antrean ---------- */
  function enqueue(op, o) {
    o = o || owner();
    // Tamu: progres/pilihan cukup di ruangnya sendiri; hanya hasil kuis yang perlu diantrekan.
    if (!configured || (o === GUEST && op.t !== 'quiz')) return;
    var q = queue(o), full = false;
    if (op.t === 'quiz') {
      if (q.some(function (x) { return x.cid === op.cid; })) return;
      var qs = q.filter(function (x) { return x.t === 'quiz'; });
      if (qs.length >= MAX_QUIZ) { q.splice(q.indexOf(qs[0]), 1); full = true; }
    }
    // gabungkan: satu op terakhir per bait (done) atau per matan (pick)
    if (op.t === 'done') q = q.filter(function (x) { return !(x.t === 'done' && x.m === op.m && x.n === op.n); });
    if (op.t === 'pick') q = q.filter(function (x) { return !(x.t === 'pick' && x.m === op.m); });
    q.push(op);
    if (!jset(QUEUE + o, q)) toast('Penyimpanan HP penuh. Perubahan ini belum tersimpan untuk sinkron.', 5000);
    else if (full) toast('Hasil kuis tertunda sudah ' + MAX_QUIZ + '. Hasil tertua dihapus.', 5000);
    if (user && o === user.id) schedule();
  }
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(sync, ms || 1500); }

  // Tangkap tulisan aplikasi ke localStorage (tanpa mengubah kode aplikasi).
  Storage.prototype.setItem = function (k, v) {
    var watch = this === LS && (k === 'mat_done_v2' || /^mat_pick_[a-z]+$/.test(k));
    var before = watch ? this.getItem(k) : null;
    try { rawSet.call(this, k, v); }
    catch (e) { if (watch) toast('Penyimpanan HP penuh. Perubahan ini tidak tersimpan.', 5000); throw e; }
    if (!watch || before === v) return;
    try {
      if (k === 'mat_done_v2') {
        var a = obj(parse(before, {})), b = obj(parse(v, {}));
        Object.keys(b).forEach(function (x) { if (!a[x]) opDone(x, 1); });
        Object.keys(a).forEach(function (x) { if (!b[x]) opDone(x, 0); });
      } else {
        var m = k.slice(9); if (MATAN.indexOf(m) < 0) return;
        enqueue({ t: 'pick', m: m, arr: arr(parse(v, [])), at: new Date().toISOString() });
      }
    } catch (e) {}
  };
  function opDone(key, val) {
    var p = key.lastIndexOf('-'), m = key.slice(0, p), n = +key.slice(p + 1);
    if (MATAN.indexOf(m) >= 0 && n > 0) enqueue({ t: 'done', m: m, n: n, v: val });
  }

  /* ---------- sinkron ---------- */
  function Stop() {} // akun berganti di tengah jalan: berhenti tanpa menulis
  // Pastikan token yang dipakai masih milik uid. Dipanggil sebelum dan sesudah setiap langkah jaringan.
  async function check(uid, id) {
    var r = await sb.auth.getSession(), s = r && r.data && r.data.session;
    if (id !== run || !user || user.id !== uid || owner() !== uid) throw new Stop();
    if (!s) throw new Error('sesi');
    if (s.user.id !== uid) throw new Stop();
  }

  async function push(uid, id) {
    var q = queue(uid);
    if (!q.length) return true;
    var sent = [], T = 'maktabah_progress';
    async function send(ops, make) {
      if (!ops.length) return;
      var r = await make(ops);
      await check(uid, id);
      if (r && !r.error) { sent = sent.concat(ops); return; }
      lastErr = r && r.error ? r.error.message : 'gagal';
      // Satu baris yang ditolak server tidak boleh menahan baris lain.
      if (ops.length > 1 && r && r.error && r.error.code) for (var i = 0; i < ops.length; i++) await send([ops[i]], make);
    }
    function pick(t, f) { return q.filter(function (x) { return x.t === t && (!f || f(x)); }); }

    await send(pick('done', function (x) { return x.v; }), function (ops) {
      return sb.from(T).upsert(ops.map(function (x) { return { user_id: uid, matan_id: x.m, bait_n: x.n }; }), { onConflict: 'user_id,matan_id,bait_n', ignoreDuplicates: true });
    });
    for (var i = 0; i < MATAN.length; i++) {
      await send(pick('done', function (x) { return !x.v && x.m === MATAN[i]; }), function (ops) {
        return sb.from(T).delete().eq('user_id', uid).eq('matan_id', MATAN[i]).in('bait_n', ops.map(function (x) { return x.n; }));
      });
    }
    var pk = pick('pick');
    if (pk.length) {
      var srv = await sb.from('maktabah_picks').select('matan_id,updated_at').eq('user_id', uid);
      await check(uid, id);
      if (srv.error) lastErr = srv.error.message;
      else {
        // Pilihan di server lebih baru (dari HP lain): yang terbaru menang.
        var old = pk.filter(function (x) { return srv.data.some(function (r) { return r.matan_id === x.m && Date.parse(r.updated_at) > Date.parse(x.at); }); });
        sent = sent.concat(old);
        await send(pk.filter(function (x) { return old.indexOf(x) < 0; }), function (ops) {
          return sb.from('maktabah_picks').upsert(ops.map(function (x) { return { user_id: uid, matan_id: x.m, bait_numbers: x.arr, updated_at: x.at }; }), { onConflict: 'user_id,matan_id' });
        });
      }
    }
    await send(pick('quiz'), function (ops) {
      return sb.from('maktabah_quiz_results').upsert(ops.map(function (x) { return { user_id: uid, matan_id: x.m, score: x.score, total_questions: x.total, client_id: x.cid, created_at: x.at }; }), { onConflict: 'client_id', ignoreDuplicates: true });
    });

    // op baru yang masuk selama push tetap disimpan
    var gone = sent.map(function (x) { return JSON.stringify(x); });
    jset(QUEUE + uid, queue(uid).filter(function (x) { return gone.indexOf(JSON.stringify(x)) < 0; }));
    return sent.length === q.length;
  }

  // Filter user_id wajib: di database bersama MAHAS, akun pengajar boleh membaca baris semua peserta.
  async function pull(uid, id) {
    var a = await sb.from('maktabah_progress').select('matan_id,bait_n').eq('user_id', uid).limit(5000);
    var b = await sb.from('maktabah_picks').select('matan_id,bait_numbers').eq('user_id', uid);
    await check(uid, id);
    if (a.error || b.error) { lastErr = (a.error || b.error).message; return false; }
    var q = queue(uid), diff = false;
    function put(k, v, same) { if (!same) { if (!jset(k, v)) throw new Error('penuh'); diff = true; } }
    // progres = data server + perubahan lokal yang belum terkirim
    var done = {}, cur = obj(jget('mat_done_v2', {}));
    a.data.forEach(function (r) { done[r.matan_id + '-' + r.bait_n] = 1; });
    q.forEach(function (op) { if (op.t === 'done') { if (op.v) done[op.m + '-' + op.n] = 1; else delete done[op.m + '-' + op.n]; } });
    put('mat_done_v2', done, Object.keys(done).sort().join() === Object.keys(cur).sort().join());
    MATAN.forEach(function (m) {
      if (q.some(function (op) { return op.t === 'pick' && op.m === m; })) return; // lokal lebih baru
      var r = b.data.find(function (x) { return x.matan_id === m; });
      var v = arr(r && r.bait_numbers).slice().sort(byNum);
      put('mat_pick_' + m, v, v.join() === arr(jget('mat_pick_' + m, [])).join());
    });
    if (diff) changed();
    return true;
  }

  // Panggilan saat sinkron masih berjalan ikut menunggu sinkron itu.
  function sync(manual) { return busy && flight ? flight : (flight = doSync(manual)); }
  async function doSync(manual) {
    clearTimeout(timer);
    if (!sb || !user || deleting || !online() || owner() !== user.id) { refreshDlg(); return false; }
    var uid = user.id, id = run, ok = false;
    busy = true; lastErr = ''; refreshDlg();
    try {
      await check(uid, id);
      var pushed = await push(uid, id);
      if (await pull(uid, id) && pushed) { ok = true; jset(META + uid, { at: new Date().toISOString() }); }
    } catch (e) {
      if (id !== run) return false; // sinkron milik akun sebelumnya
      lastErr = e && e.message || 'gagal';
      if (lastErr === 'sesi' && !storedUser()) { setUser(null); return false; }
    }
    if (id !== run) return false;
    busy = false;
    if (ok) tries = 0; else if (tries < RETRY.length) schedule(RETRY[tries++]);
    if (manual === true) toast(ok ? 'Sinkron selesai' : 'Sinkron belum berhasil, akan dicoba lagi');
    refreshDlg();
    return ok;
  }

  /* ---------- pergantian akun ---------- */
  function setUser(u, again) {
    var to = u ? u.id : GUEST, moved = owner() !== to, ok = true;
    if (!u && user && !leaving) toast('Sesi berakhir. Masuk lagi untuk melanjutkan; data akun tetap tersimpan di HP ini.', 5000);
    if (moved) view = '';
    if (moved && !again && (document.hidden || owner().charAt(0) === '>')) {
      // Dua tab tidak boleh memindahkan ruang data bersamaan: tab di belakang menunggu dulu.
      run++; busy = false; user = null; label();
      setTimeout(function () { migrate(); setUser(storedUser(), true); refreshDlg(); }, 1000); return;
    }
    if (moved || (user && user.id) !== (u && u.id)) { run++; busy = false; tries = 0; clearTimeout(timer); }
    if (moved) ok = switchTo(to);
    if (!ok && u) {
      // Ruang data lama tidak bisa diamankan, jadi akun baru tidak boleh memakai layar ini.
      user = null; toast('Penyimpanan HP penuh. Kosongkan sebagian ruang, lalu masuk lagi.', 6000);
      setTimeout(function () { signOut(); }, 0);
    } else user = u;
    if (moved && ok) changed(true);
    label();
  }
  // Token kedaluwarsa saat luring membuat supabase-js melapor tanpa sesi, padahal pengguna belum keluar.
  function storedUser() { var s = obj(jget(AUTH, {})); return s.user && s.user.id && s.refresh_token ? s.user : null; }
  async function signOut() {
    try { await sb.auth.signOut({ scope: 'local' }); } catch (e) {}
    del(AUTH); // signOut bisa gagal saat luring; sesi di HP ini tetap harus berakhir
  }
  // purge: hapus juga salinan akun dan antreannya dari HP ini
  async function leave(purge) {
    var uid = user && user.id; if (!uid) return;
    leaving = true;
    await signOut();
    if (user && user.id === uid) setUser(null);
    leaving = false;
    if (purge && owner() !== uid) { del(SPACE + uid); del(QUEUE + uid); del(META + uid); }
    render();
  }

  async function importGuest() {
    var uid = user.id;
    if (!meta(uid).at && !(await sync())) { toast('Sambungkan ke internet dulu, lalu coba lagi'); return; }
    if (!user || user.id !== uid || owner() !== uid) return;
    var sp = obj(jget(SPACE + GUEST, {}));
    try {
      // LS.setItem (bukan jset) agar perubahan ikut masuk antrean akun ini.
      LS.setItem('mat_done_v2', JSON.stringify(Object.assign({}, obj(parse(sp.mat_done_v2, {})), obj(jget('mat_done_v2', {})))));
      MATAN.forEach(function (m) {
        var g = arr(parse(sp['mat_pick_' + m], [])), k = 'mat_pick_' + m;
        if (g.length) LS.setItem(k, JSON.stringify(Array.from(new Set(arr(jget(k, [])).concat(g))).sort(byNum)));
      });
    } catch (e) { return; } // penyimpanan penuh: data tamu dibiarkan utuh
    queue(GUEST).forEach(function (op) { enqueue(op, uid); });
    var left = queue(uid);
    if (queue(GUEST).some(function (g) { return !left.some(function (x) { return x.cid === g.cid; }); })) return;
    del(SPACE + GUEST); del(QUEUE + GUEST); // dipindahkan sekali, jadi tidak bisa diimpor akun lain
    changed(); toast('Data tanpa akun sudah dipindahkan ke akun ini'); sync();
  }

  async function deleteData() {
    var uid = user.id, T = ['maktabah_progress', 'maktabah_picks', 'maktabah_quiz_results'], ok = true;
    deleting = true; run++; busy = false; clearTimeout(timer);
    var id = run;
    try {
      await check(uid, id);
      for (var i = 0; i < T.length; i++) {
        var r = await sb.from(T[i]).delete().eq('user_id', uid);
        await check(uid, id);
        if (r.error) throw r.error;
      }
      del(QUEUE + uid); ACTIVE.forEach(del); changed();
    } catch (e) { ok = false; }
    deleting = false;
    if (id !== run) return;
    toast(ok ? 'Data Maktabah di akun ini sudah dihapus' : 'Belum semua data terhapus. Coba lagi.', 4000);
    render(ok ? '' : 'del');
  }

  /* ---------- dialog Akun ---------- */
  var dlg = document.getElementById('dlg');
  var accOpen = false;
  function openAcc() {
    document.getElementById('dlgT').textContent = 'Akun & sinkron';
    accOpen = true; render(); if (!dlg.open) dlg.showModal();
  }
  if (dlg) dlg.addEventListener('close', function () {
    var p = document.getElementById('acP');
    if (p) p.value = '';
    typed = ''; accOpen = false;
  });
  // Subhalaman (keluar/hapus) dan isian masuk tidak ditimpa saat sinkron atau jaringan berubah di belakangnya.
  function refreshDlg() {
    if (!accOpen || !dlg.open) return;
    var g = document.getElementById('acGuest'), off = document.getElementById('acOff');
    if (g && !user) { if (off) off.hidden = online(); return; }
    if (g || !view || !user) render('');
  }

  var INP = 'style="width:100%;min-height:44px;font-family:inherit;font-size:16px;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--paper2);color:var(--ink)"';
  var ROW = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">', RED = 'style="border-color:var(--rose);color:var(--rose)"';
  function guestText(g) {
    return [g.done && g.done + ' bait paham', g.picks && g.picks + ' bait pilihan', g.quiz && g.quiz + ' hasil kuis'].filter(Boolean).join(', ');
  }
  var LINKS = '<p class="muted" style="margin-bottom:0"><a href="' + PRIV_PAGE + '" target="_blank" rel="noopener">Kebijakan privasi</a> · <a href="' + DEL_PAGE + '" target="_blank" rel="noopener">Cara menghapus akun</a></p>';
  // mode: '' (utama), 'out' keluar, 'del' hapus data Maktabah, 'acc' minta hapus akun, 'gdel' hapus data tamu;
  // sebelum masuk: '' masuk, 'up' daftar, 'lupa' atur ulang kata sandi
  var view = '', typed = ''; // typed: email yang sudah diketik, dibawa antarhalaman
  function guestView() {
    var head = function (t) { return '<div id="acGuest"><p style="margin-top:0"><b id="acH" tabindex="-1" style="outline:0">' + t + '</b></p>'; };
    if (view === 'lupa') {
      return head('Atur ulang kata sandi') +
        '<p>Akun Maktabah sama dengan akun portal MAHAS, jadi kata sandinya diatur ulang lewat portal.</p><ol style="padding-left:22px">' +
        '<li>Buka <b>' + RESET + '</b> dan tulis email akun Anda.</li>' +
        '<li>Buka tautan di email yang datang dengan browser yang sama, lalu buat kata sandi baru.</li>' +
        '<li>Kembali ke aplikasi ini dan masuk dengan kata sandi baru.</li></ol>' +
        (navigator.standalone === true ? '<p class="muted" id="acIos">Di iPhone, ketik alamat itu langsung di Safari. Tautan dari email bisa ditolak jika halamannya dibuka dari dalam aplikasi ini.</p>' : '') +
        '<p class="muted">Email tidak masuk? Periksa folder Spam, dan pastikan alamatnya sama dengan yang didaftarkan. Data di HP ini tidak berubah.</p>' +
        ROW + '<a class="btn on" id="acReset" style="text-decoration:none" href="https://' + RESET + '" target="_blank" rel="noopener">Buka halaman portal</a><button class="btn" id="acBack">Kembali</button></div></div>';
    }
    var up = view === 'up';
    return head(up ? 'Daftar akun baru' : 'Masuk') +
      (up ? '<p>Sudah punya akun portal MAHAS? Tidak perlu mendaftar lagi. Masuk dengan email dan kata sandi yang sama.</p>'
        : '<p>Anda bisa membaca dan berlatih tanpa akun. Masuk untuk menyinkronkan data yang Anda pilih. Akun portal MAHAS bisa langsung dipakai di sini.</p>') +
      '<form id="acF" class="pk-top" style="grid-template-columns:1fr">' +
      '<div><label for="acE">Email</label><input id="acE" type="email" autocomplete="username" autocapitalize="none" spellcheck="false" required value="' + esc(typed) + '" ' + INP + '></div>' +
      '<div><label for="acP">Kata sandi' + (up ? ' (minimal ' + MIN_PASS + ' karakter)' : '') + '</label><div class="pk-row"><input id="acP" type="password" autocomplete="' + (up ? 'new-password" minlength="' + MIN_PASS : 'current-password') + '" required ' + INP + '>' +
      '<button class="btn" id="acEye" type="button" aria-pressed="false" aria-label="Tampilkan kata sandi">Tampilkan</button></div></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn on" id="acIn" type="submit">' + (up ? 'Buat akun' : 'Masuk') + '</button>' +
      (up ? '<button class="btn" id="acBack" type="button">Kembali ke Masuk</button>' : '<button class="btn" id="acUp" type="button">Daftar akun baru</button><button class="btn" id="acLupa" type="button">Lupa kata sandi?</button>') + '</div>' +
      '<div id="acMsg" role="status" aria-live="polite"></div></form>' +
      '<p class="muted" id="acOff"' + (online() ? ' hidden' : '') + '>Anda sedang offline. Masuk dan daftar butuh internet.</p>' +
      (kept() ? '<p class="muted" id="acKept">Ada data akun yang tersimpan di HP ini. Masuk lagi dengan akun tersebut untuk menampilkannya.</p>' : '') +
      '<p class="muted">Data yang dibuat tanpa akun hanya ada di HP ini dan baru terkirim jika Anda menyetujuinya setelah masuk. Progres, bait pilihan, dan skor kuis yang tersinkron bisa dilihat admin dan pengajar MAHAS.</p>' + LINKS + '</div>';
  }
  // Pesan disusun dari kode galat Supabase Auth; teks asli server tidak ditampilkan.
  function authMsg(e) {
    var c = e && e.code || '', s = e && e.status || 0;
    if (c === 'invalid_credentials') return 'Email atau kata sandi tidak cocok. Periksa lagi, atau pilih Lupa kata sandi.';
    if (c === 'user_already_exists' || c === 'email_exists') return 'Email ini sudah punya akun, mungkin dari portal MAHAS. Kembali ke Masuk dan pakai kata sandi akun itu, atau pilih Lupa kata sandi di sana.';
    if (c === 'email_not_confirmed') return 'Email ini belum dikonfirmasi. Buka tautan di email konfirmasi, lalu masuk lagi.';
    if (c === 'weak_password') return 'Kata sandi ini terlalu mudah ditebak. Pakai yang lebih panjang, dengan huruf dan angka.';
    if (c === 'email_address_invalid' || c === 'validation_failed') return 'Alamat email tidak dikenali. Periksa penulisannya.';
    if (c === 'user_banned') return 'Akun ini sedang dinonaktifkan. Hubungi admin di ' + MAIL + '.';
    if (c === 'signup_disabled' || c === 'email_provider_disabled') return 'Pendaftaran akun sedang ditutup. Anda tetap bisa memakai aplikasi tanpa akun.';
    if (s === 429 || /^over_/.test(c)) return 'Terlalu banyak percobaan. Tunggu beberapa menit, lalu coba lagi.';
    if (!s || s >= 500) return 'Server belum bisa dihubungi. Periksa internet Anda, lalu coba lagi. Aplikasi tetap bisa dipakai tanpa akun.';
    return 'Permintaan belum berhasil. Coba lagi nanti, atau hubungi ' + MAIL + '.';
  }
  function render(mode) {
    if (!accOpen || !dlg.open && mode !== undefined) return;
    view = mode || '';
    var B = document.getElementById('dlgB'), h = '';
    if (!configured) {
      h = '<div class="ref"><b>Sinkron belum diaktifkan</b><p class="muted" style="margin:6px 0 0">Aplikasi berjalan penuh tanpa akun. Progres, bait pilihan, dan skor kuis tersimpan di perangkat ini.</p></div>';
    } else if (!user) {
      h = guestView();
    } else {
      var n = queue(user.id).length, at = meta(user.id).at, g = guestInfo();
      if (view === 'out') {
        h = '<div class="ref"><b>' + n + ' perubahan belum terkirim</b><p class="muted" style="margin:6px 0 0">' +
          (online() ? 'Sinkronkan dulu agar tidak ada yang tertinggal.' : 'Anda sedang offline, jadi perubahan ini belum bisa dikirim.') + '</p></div>' +
          ROW + '<button class="btn on" id="acOutSync" ' + (online() ? '' : 'disabled') + '>Sinkronkan lalu keluar</button><button class="btn" id="acOutKeep">Keluar, simpan di HP ini</button></div>' +
          '<p class="muted">Yang disimpan hanya terlihat dan terkirim setelah akun ini masuk lagi di HP ini.</p>' +
          ROW + '<button class="btn" id="acOutDrop" ' + RED + '>Keluar dan buang ' + n + ' perubahan</button><button class="btn" id="acBack">Batal</button></div>';
      } else if (view === 'del') {
        h = '<div class="lahn"><b>Hapus data Maktabah di akun ini?</b><p style="margin:6px 0">Progres bait, bait pilihan, dan skor kuis milik <b>' + esc(user.email) + '</b> akan dihapus dari server dan HP ini, termasuk yang tampil di dasbor MAHAS. Ini tidak bisa dibatalkan.</p>' +
          '<p style="margin:6px 0">Akun Anda, serta pendaftaran, nilai kelas, dan E-Syahadah di MAHAS, tidak berubah.</p>' +
          '<label for="acC" class="muted">Ketik <b>HAPUS</b> untuk konfirmasi</label><div class="pk-row" style="margin-top:4px"><input id="acC" autocomplete="off" ' + INP + '></div>' +
          ROW + '<button class="btn" id="acBack">Batal</button><button class="btn" id="acDel2" ' + RED + ' disabled>Hapus data Maktabah</button></div></div>';
      } else if (view === 'acc') {
        h = '<div class="lahn"><b>Akun ini dipakai bersama portal MAHAS</b><p style="margin:6px 0">Menghapus akun juga menghapus profil, pendaftaran, progres kelas, nilai, dan E-Syahadah Anda di MAHAS. Karena itu penghapusan akun diproses admin.</p></div>' +
          '<p>Kirim email ke <b>' + MAIL + '</b> dari alamat <b>' + esc(user.email) + '</b> dengan subjek <b>Hapus akun Maktabah Ahkamut Tajwid</b>. Permintaan diproses paling lambat 30 hari.</p>' +
          ROW + '<a class="btn on" id="acMail" style="text-decoration:none" href="mailto:' + MAIL + '?subject=' + encodeURIComponent('Hapus akun Maktabah Ahkamut Tajwid') + '&amp;body=' +
          encodeURIComponent('Saya meminta akun saya dihapus beserta seluruh datanya di Maktabah Ahkamut Tajwid dan portal MAHAS.\n\nEmail akun: ' + user.email) + '">Tulis email permintaan</a>' +
          '<button class="btn" id="acBack">Kembali</button></div><p class="muted"><a href="' + DEL_PAGE + '" target="_blank" rel="noopener">Baca penjelasan lengkap</a></p>';
      } else if (view === 'gdel') {
        h = '<div class="lahn"><b>Hapus data tanpa akun dari HP ini?</b><p style="margin:6px 0">' + guestText(g) + ' akan hilang dan tidak bisa dikembalikan. Data akun Anda tidak berubah.</p>' +
          ROW + '<button class="btn" id="acBack">Batal</button><button class="btn" id="acGdel2" ' + RED + '>Hapus</button></div></div>';
      } else {
        h = '<div class="ref"><b>' + esc(user.email) + '</b><p class="muted" style="margin:6px 0 0">' +
          (busy ? 'Sedang menyinkronkan…' : (at ? 'Terakhir sinkron: ' + esc(new Date(at).toLocaleString('id-ID')) : 'Belum pernah sinkron di HP ini')) +
          (n ? ' · ' + n + ' perubahan menunggu' : '') + (online() ? '' : ' · offline') + '</p>' +
          (lastErr && !busy ? '<p class="muted" style="margin:4px 0 0">Sinkron terakhir belum berhasil. Perubahan Anda tetap tersimpan di HP ini.</p>' : '') + '</div>';
        if (g.any && !jget(K_SKIP, {})[user.id]) {
          h += '<div class="ref"><b>Ada data tanpa akun di HP ini</b><p style="margin:6px 0">' + guestText(g) + '. Pindahkan ke akun ini hanya jika data tersebut milik Anda.</p>' +
            ROW + '<button class="btn on" id="acImp">Pindahkan ke akun ini</button><button class="btn" id="acSkip">Jangan pindahkan</button><button class="btn" id="acGdel">Hapus dari HP ini</button></div></div>';
        }
        h += '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn on" id="acSync" ' + (busy || !online() ? 'disabled' : '') + '>' + (lastErr && !busy ? 'Coba lagi' : 'Sinkron sekarang') + '</button><button class="btn" id="acOut">Keluar</button></div>' +
          (g.any && jget(K_SKIP, {})[user.id] ? '<p class="muted">Data tanpa akun (' + guestText(g) + ') masih ada di HP ini. <button class="btn" id="acShow">Lihat pilihan</button></p>' : '') +
          '<hr style="border:0;border-top:1px solid var(--line);margin:16px 0"><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="acDel" ' + RED + '>Hapus data Maktabah…</button><button class="btn" id="acAcc">Minta hapus akun…</button></div>' +
          '<p class="muted">Data yang tersinkron bisa dilihat admin dan pengajar MAHAS.</p>' + LINKS;
      }
    }
    if (!view && window.MaktabahPWA) h += window.MaktabahPWA.hint(); // [pwa]
    B.innerHTML = h; bind(B);
  }

  function bind(B) {
    function on(id, fn) { var e = B.querySelector('#' + id); if (e) e.onclick = fn; return e; }
    var f = B.querySelector('#acF');
    if (f) {
      var E = B.querySelector('#acE'), P = B.querySelector('#acP'), M = B.querySelector('#acMsg'), up = view === 'up';
      var say = function (t, again) {
        M.innerHTML = t ? '<div class="ref" style="margin:0">' + esc(t) + (again ? '<div style="margin-top:8px"><button class="btn" id="acAgain" type="button">Kirim ulang email konfirmasi</button></div>' : '') + '</div>' : '';
        on('acAgain', function () { send(function () { return sb.auth.resend({ type: 'signup', email: E.value.trim() }); }, function () { say('Email konfirmasi dikirim ulang. Periksa juga folder Spam.'); }); });
      };
      // Tombol dikunci selama menunggu server agar ketukan ganda tidak mengirim dua kali.
      var send = async function (ask, done) {
        if (!online()) { say('Anda sedang offline. Sambungkan ke internet, lalu coba lagi.'); return; }
        var bs = Array.from(f.querySelectorAll('button')), r;
        typed = E.value.trim(); bs.forEach(function (b) { b.disabled = true; }); say('Menghubungi server…');
        try { r = await ask(); } catch (x) { r = { error: {} }; }
        bs.forEach(function (b) { b.disabled = false; });
        if (r.error) say(authMsg(r.error), r.error.code === 'email_not_confirmed'); else { say(''); done(r.data); }
      };
      f.onsubmit = function (ev) {
        ev.preventDefault();
        var c = { email: E.value.trim(), password: P.value };
        send(function () { return up ? sb.auth.signUp(c) : sb.auth.signInWithPassword(c); }, function (d) {
          if (d.session) { typed = ''; return; } // dialog digambar ulang oleh onAuthStateChange
          // Jika konfirmasi email aktif, server sengaja tidak memberi tahu bahwa sebuah email sudah terdaftar.
          P.value = ''; say('Periksa email Anda. Jika email ini belum punya akun, tautan konfirmasinya sudah dikirim: buka tautan itu, lalu masuk di sini. Jika tidak ada email yang datang, email ini mungkin sudah terdaftar, termasuk di portal MAHAS. Coba masuk atau atur ulang kata sandinya.');
        });
      };
      var go = function (v) { typed = E.value.trim(); render(v); B.querySelector('#acH').focus(); };
      on('acUp', function () { go('up'); });
      on('acLupa', function () { go('lupa'); });
      on('acEye', function () {
        var show = P.type === 'password';
        P.type = show ? 'text' : 'password';
        this.textContent = show ? 'Sembunyikan' : 'Tampilkan';
        this.setAttribute('aria-pressed', show); this.setAttribute('aria-label', this.textContent + ' kata sandi');
      });
    }
    on('acBack', function () { render(''); var h = B.querySelector('#acH'); if (h) h.focus(); });
    on('acSync', function () { tries = 0; sync(true); });
    on('acOut', async function () {
      if (queue(user.id).length) { render('out'); return; }
      // Semua perubahan sudah di server, jadi salinan di HP bisa dihapus dengan aman.
      await leave(!!meta(user.id).at); toast('Anda sudah keluar. Progres akun muncul lagi saat Anda masuk.', 4000);
    });
    on('acOutSync', async function () {
      this.disabled = true;
      var uid = user.id; await sync();
      if (!user || user.id !== uid) return;
      if (queue(uid).length) { toast('Belum semua terkirim. Pilih cara keluar yang lain.', 4000); render('out'); return; }
      await leave(true); toast('Tersinkron. Anda sudah keluar.');
    });
    on('acOutKeep', async function () { await leave(false); toast('Anda sudah keluar. Perubahan disimpan untuk akun tadi.', 4000); });
    on('acOutDrop', async function () { await leave(true); toast('Anda sudah keluar dan perubahan dibuang.', 4000); });
    on('acImp', function () { this.disabled = true; importGuest().then(refreshDlg); });
    on('acSkip', function () { var s = obj(jget(K_SKIP, {})); s[user.id] = 1; jset(K_SKIP, s); render(''); });
    on('acShow', function () { var s = obj(jget(K_SKIP, {})); delete s[user.id]; jset(K_SKIP, s); render(''); });
    on('acGdel', function () { render('gdel'); });
    on('acGdel2', function () { del(SPACE + GUEST); del(QUEUE + GUEST); toast('Data tanpa akun sudah dihapus dari HP ini'); render(''); });
    on('acDel', function () { render('del'); });
    on('acAcc', function () { render('acc'); });
    var c = B.querySelector('#acC'), d2 = on('acDel2', function () {
      if (!online()) { toast('Butuh koneksi internet untuk menghapus data'); return; }
      d2.disabled = true; deleteData();
    });
    if (c) c.oninput = function () { d2.disabled = c.value.trim().toUpperCase() !== 'HAPUS'; };
  }

  /* ---------- tombol header & API ---------- */
  var btn = document.getElementById('accBtn');
  if (btn) btn.onclick = openAcc;
  function label() { if (btn) btn.textContent = user ? 'Akun ✓' : 'Akun'; }

  window.MaktabahSync = {
    configured: configured,
    owner: owner,
    // own: pemilik saat kuis dimulai, agar hasil tidak berpindah jika akun berganti di tengah kuis
    quizDone: function (m, score, total, own) {
      if (MATAN.indexOf(m) < 0 || !(total >= MIN_QUIZ)) return;
      enqueue({ t: 'quiz', m: m, score: score, total: total, cid: uuid(), at: new Date().toISOString() }, own);
    },
    sync: function () { return sync(true); }
  };

  migrate();
  // Tab lain mengubah data atau berganti akun: muat ulang tampilan tab ini.
  window.addEventListener('storage', function (e) {
    if (e.key === K_OWNER) { if (jget(K_OWNER, GUEST).charAt(0) !== '>') changed(true); }
    else if (ACTIVE.indexOf(e.key) >= 0 && e.key.indexOf('mat_last_') < 0) changed();
  });
  if (!configured) return;
  try {
    sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: AUTH }
    });
  } catch (e) { sb = null; return; }
  sb.auth.onAuthStateChange(function (ev, session) {
    setUser(session ? session.user : (ev === 'SIGNED_OUT' ? null : storedUser()));
    if (ev === 'SIGNED_IN' || ev === 'INITIAL_SESSION') schedule();
    setTimeout(refreshDlg, 0);
  });
  function wake() { tries = 0; schedule(); }
  window.addEventListener('online', function () { wake(); refreshDlg(); });
  window.addEventListener('offline', refreshDlg);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) wake(); });
  var P = window.Capacitor && window.Capacitor.Plugins;
  if (P && P.App && P.App.addListener) P.App.addListener('resume', wake);
})();
