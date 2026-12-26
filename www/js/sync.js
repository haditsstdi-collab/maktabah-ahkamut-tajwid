/* [sync] Login & sinkronisasi Supabase, offline-first.
   - Tanpa config/login/internet: aplikasi tetap memakai localStorage seperti biasa.
   - Kunci mat_done_v2, mat_pick_<matan> dan mat_last_<matan> adalah RUANG AKTIF, dan mat_sync_owner
     mencatat pemiliknya: 'guest' atau id akun. Saat pemilik berganti, isi ruang aktif disimpan ke
     mat_sync_space_<pemilik> lalu ruang pemilik baru dimuat, jadi data A tidak pernah terbaca oleh B.
   - Perubahan ditangkap dari localStorage.setItem lalu masuk antrean mat_sync_queue_<pemilik>.
     Antrean hanya dikirim oleh akun pemiliknya.
   - Antrean ditulis SEBELUM data lokal. Jika salah satunya gagal, keduanya dibatalkan, jadi tidak ada
     perubahan yang tampil tersimpan tetapi luput dari sinkron.
   - Ruang TERKUNCI: pemiliknya bukan akun yang sedang masuk (misalnya penyimpanan penuh saat keluar).
     Isinya tidak ditampilkan dan tidak ditulis sampai berhasil dipindahkan.
   - Data tamu baru masuk ke akun jika pengguna menyetujuinya di dialog Akun.
   - Hasil kuis dikirim lewat MaktabahSync.quizDone() (hook di quizHasil). */
(function () {
  'use strict';
  var MATAN = ['tuhfah', 'jazariyyah', 'mufid', 'salsabil'];
  var NAMA = { tuhfah: 'Tuhfatul Athfal', jazariyyah: 'Al-Jazariyyah', mufid: 'Al-Mufid', salsabil: 'As-Salsabil' };
  var GUEST = 'guest', AUTH = 'mat_sync_auth';
  var K_OWNER = 'mat_sync_owner', K_SKIP = 'mat_sync_skip';
  var SPACE = 'mat_sync_space_', QUEUE = 'mat_sync_queue_', META = 'mat_sync_meta_', POS = 'mat_sync_pos_';
  var KUIS = 'mat_sync_kuis_'; // kuis terakhir di HP ini (ditulis index.html), tidak pernah dikirim
  var HAPUS = 'mat_sync_hapus_'; // penghapusan yang belum selesai: daftar tabel yang tersisa
  var RAGU = 'mat_sync_ragu_'; // perubahan versi lama yang pemiliknya perlu dipastikan
  var RUSAK = 'mat_sync_rusak_'; // salinan asli data yang tidak terbaca
  var ACTIVE = ['mat_done_v2'];
  MATAN.forEach(function (m) { ACTIVE.push('mat_pick_' + m, 'mat_last_' + m); });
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
  var sb = null, user = null, busy = false, run = 0, timer = 0, tries = 0, lastErr = '', deleting = false, leaving = '', flight = null;
  var clash = {}; // bait pilihan yang berubah di HP ini dan di HP lain: {matan: daftar di akun}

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
  function same(a, b) { return a.join() === b.join(); }
  function nums(v) { return arr(v).slice().sort(byNum); }
  function toast(t, ms, aksi) { if (window.MaktabahToast) window.MaktabahToast(t, ms, aksi); }
  function online() { return navigator.onLine !== false; }
  function changed(owner) { window.dispatchEvent(new CustomEvent('maktabah:sync', { detail: { changed: true, owner: !!owner } })); }

  /* ---------- pemilik & ruang data ---------- */
  function owner() { var v = LS.getItem(K_OWNER); return v === null ? GUEST : String(parse(v, '?') || GUEST); }
  function locked() { var o = owner(), u; return o !== GUEST && (!(u = storedUser()) || u.id !== o); }
  function queue(o) { return arr(jget(QUEUE + (o || owner()), [])); }
  function meta(o) { return obj(jget(META + o, {})); }

  // Isi ruang disimpan sebagai teks mentah agar data yang tidak terbaca pun tidak hilang.
  // SPACE + o baru dihapus setelah semua kuncinya tertulis, jadi aman diulang jika terputus.
  function loadSpace(o) {
    var sp = obj(jget(SPACE + o, {}));
    ACTIVE.forEach(del);
    ACTIVE.forEach(function (k) { if (typeof sp[k] === 'string') rawSet.call(LS, k, sp[k]); });
    if (!jset(K_OWNER, o)) throw new Error('penuh');
    del(SPACE + o);
  }
  // Mengembalikan false jika penyimpanan penuh; ruang aktif lalu tetap milik pemilik lama dan terkunci.
  // purge: semua perubahan sudah di server (atau sengaja dibuang), jadi cukup posisi bacanya yang disimpan.
  function switchTo(o, purge) {
    var from = owner(), sp = {};
    if (from === o) return true;
    if (from.charAt(0) === '>') { migrate(); return owner() === o || (owner() !== from && switchTo(o, purge)); }
    ACTIVE.forEach(function (k) { var v = LS.getItem(k); if (v !== null && (!purge || k.indexOf('mat_last_') === 0)) sp[k] = v; });
    if (!jset(SPACE + from, sp) && !purge) return false;
    if (!jset(K_OWNER, '>' + o)) { del(SPACE + from); return false; } // penanda: perpindahan belum selesai
    try { loadSpace(o); return true; }
    catch (e) { if (!purge) try { loadSpace(from); } catch (x) {} return false; }
  }
  // Data yang tidak terbaca: simpan salinan aslinya, lalu pulihkan bagian yang masih utuh.
  function broken(k) { var v = LS.getItem(k); if (v === null) return false; try { JSON.parse(v); return false; } catch (e) { return true; } }
  function repair(k) {
    if (!broken(k)) return false;
    var raw = LS.getItem(k), bak = RUSAK + k + (ACTIVE.indexOf(k) < 0 ? '' : '_' + owner()), v = null;
    del(k);
    try { rawSet.call(LS, bak, raw); } catch (e) { rawSet.call(LS, k, raw); throw e; }
    if (k === 'mat_done_v2') { v = {}; (raw.match(/"[a-z]+-\d+"(?=:1\b)/g) || []).forEach(function (x) { v[x.slice(1, -1)] = 1; }); }
    else if (k.indexOf('mat_pick_') === 0) v = (raw.match(/\d+(?=[,\]])/g) || []).map(Number);
    else if (k.indexOf(QUEUE) === 0) v = (raw.match(/\{[^{}]*\}/g) || []).map(function (x) { return parse(x, null); }).filter(Boolean);
    if (v) jset(k, v);
    return true;
  }
  function repairAll() {
    var ks = [], n = 0;
    for (var i = 0; i < LS.length; i++) ks.push(LS.key(i));
    ks.forEach(function (k) { if (ACTIVE.indexOf(k) >= 0 || k.indexOf(QUEUE) === 0 || k.indexOf(SPACE) === 0) try { if (repair(k)) n++; } catch (e) {} });
    if (n) { changed(); toast('Sebagian data di HP ini rusak. Bagian yang masih terbaca sudah dipulihkan, dan salinan aslinya disimpan.', 0, ['Mengerti', null]); }
  }
  function migrate() {
    var o = jget(K_OWNER, null);
    if (typeof o === 'string' && o.charAt(0) === '>') { try { loadSpace(o.slice(1)); changed(true); } catch (e) {} return; }
    if (o || LS.getItem(K_OWNER) !== null) return;
    // Versi lama: data lokal milik akun terakhir yang selesai sinkron. Tanpa catatan itu pemiliknya
    // tidak pasti, jadi diperlakukan sebagai data tamu dan tidak dikirim tanpa persetujuan. Jika sesi akun itu
    // sudah berakhir, perubahan sesudahnya mungkin dibuat orang lain, jadi ditanyakan dulu saat akun itu masuk.
    var m = obj(jget('mat_sync_meta', {})), q = arr(jget('mat_sync_queue', []));
    o = m.uid || GUEST;
    if (o === GUEST) q = q.filter(function (x) { return x.t === 'quiz'; });
    var su = storedUser(), ragu = o !== GUEST && !(su && su.id === o);
    if (q.length && !jset((ragu ? RAGU : QUEUE) + o, q)) return;
    if (m.uid) jset(META + o, { at: m.at });
    if (!jset(K_OWNER, o)) return;
    del('mat_sync_queue'); del('mat_sync_meta');
  }
  function countOps(q) {
    var c = function (t) { return q.filter(function (x) { return x.t === t; }).length; }, d = c('done'), p = c('pick'), k = c('quiz');
    return [d && d + ' tanda paham', p && p + ' daftar pilihan', k && k + ' hasil kuis'].filter(Boolean).join(', ');
  }
  function guestInfo() {
    var sp = obj(jget(SPACE + GUEST, {})), done = obj(parse(sp.mat_done_v2, {})), pk = 0;
    MATAN.forEach(function (m) { pk += arr(parse(sp['mat_pick_' + m], [])).length; });
    var g = { done: Object.keys(done).length, picks: pk, quiz: queue(GUEST).length };
    g.any = !!(g.done || g.picks || g.quiz); return g;
  }

  // Ada data belajar milik akun yang belum masuk lagi. Posisi baca saja tidak dihitung.
  function kept() {
    for (var i = 0; i < LS.length; i++) {
      var k = LS.key(i), sp;
      if (k === QUEUE + GUEST || k === SPACE + GUEST) continue;
      if (k.indexOf(QUEUE) === 0 && arr(jget(k, [])).length || k.indexOf(RAGU) === 0) return true;
      if (k.indexOf(SPACE) === 0) {
        sp = obj(jget(k, {}));
        if (ACTIVE.some(function (a) { return a.indexOf('mat_last_') < 0 && sp[a] && sp[a].length > 2; })) return true;
      }
    }
    return false;
  }
  // Hapus jejak akun dari HP ini, kecuali posisi baca dan pertanyaan yang belum dijawab.
  function forget(uid) {
    del(QUEUE + uid); del(META + uid);
    for (var i = LS.length - 1; i >= 0; i--) { var k = LS.key(i); if (k.indexOf(RUSAK) === 0 && k.slice(-uid.length - 1) === '_' + uid) del(k); }
  }

  /* ---------- antrean ---------- */
  // Satu op terakhir per bait (done) atau per matan (pick). Hasil kuis tidak pernah digabung atau dibuang.
  // pick.b = daftar yang terakhir sama dengan server, dasar untuk mengenali perubahan dari HP lain.
  function merge(q, op) {
    if (op.t === 'quiz') return q.some(function (x) { return x.cid === op.cid; }) ? q : q.concat(op);
    var old = q.find(function (x) { return x.t === op.t && x.m === op.m && x.n === op.n; });
    if (old && op.t === 'pick') { op = Object.assign({}, op); if (old.b) op.b = old.b; else delete op.b; }
    return q.filter(function (x) { return x !== old; }).concat(op);
  }
  function enqueue(ops, o) { return jset(QUEUE + o, ops.reduce(merge, queue(o))); }
  function putBack(k, raw) { if (raw === null) del(k); else try { rawSet.call(LS, k, raw); } catch (e) {} }
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(sync, ms || 1500); }

  // Tangkap tulisan aplikasi ke localStorage (tanpa mengubah kode aplikasi). Gagal = melempar galat dan tidak ada yang berubah.
  Storage.prototype.setItem = function (k, v) {
    if (this !== LS || !(k === 'mat_done_v2' || /^mat_pick_[a-z]+$/.test(k))) return rawSet.call(this, k, v);
    if (deleting || locked()) throw new Error('terkunci');
    repair(k);
    v = String(v);
    var before = LS.getItem(k), o = owner(), q0 = LS.getItem(QUEUE + o);
    if (before === v) return;
    // Tamu: progres/pilihan cukup di ruangnya sendiri; hanya hasil kuis yang perlu diantrekan.
    var ops = configured && o !== GUEST ? opsOf(k, before, v) : [];
    if (ops.length && !enqueue(ops, o)) throw new Error('penuh');
    try { rawSet.call(LS, k, v); }
    catch (e) { if (ops.length) putBack(QUEUE + o, q0); throw e; }
    if (ops.length && user) schedule();
  };
  function opsOf(k, before, v) {
    if (k !== 'mat_done_v2') {
      var m = k.slice(9);
      return MATAN.indexOf(m) < 0 ? [] : [{ t: 'pick', m: m, arr: nums(parse(v, [])), at: new Date().toISOString(), b: nums(parse(before, [])) }];
    }
    var a = obj(parse(before, {})), b = obj(parse(v, {})), out = [];
    function add(key, val) {
      var p = key.lastIndexOf('-'), m = key.slice(0, p), n = +key.slice(p + 1);
      if (MATAN.indexOf(m) >= 0 && n > 0) out.push({ t: 'done', m: m, n: n, v: val });
    }
    Object.keys(b).forEach(function (x) { if (!a[x]) add(x, 1); });
    Object.keys(a).forEach(function (x) { if (!b[x]) add(x, 0); });
    return out;
  }
  function why() {
    return deleting ? 'Penghapusan data sedang berjalan. Tunggu sebentar.' :
      locked() ? 'Data akun sebelumnya masih dikunci di HP ini karena penyimpanan penuh.' : 'Penyimpanan HP penuh. Kosongkan sebagian ruang.';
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

  // Mengembalikan jumlah op yang gagal. Op yang bentrok atau tersela HP lain tetap di antrean, bukan gagal.
  async function push(uid, id) {
    var q = queue(uid), sent = [], bad = 0, T = 'maktabah_progress', was = Object.keys(clash).join();
    clash = {};
    if (!q.length) return 0;
    async function send(ops, make) {
      if (!ops.length) return;
      var r = await make(ops);
      await check(uid, id);
      if (r && !r.error) { sent = sent.concat(ops); return; }
      lastErr = r && r.error ? r.error.message : 'gagal';
      // Satu baris yang ditolak server tidak boleh menahan baris lain: kirim ulang per paruh.
      if (ops.length > 1 && r && r.error && r.error.code) { var h = ops.length >> 1; await send(ops.slice(0, h), make); await send(ops.slice(h), make); } else bad += ops.length;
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
      var srv = await sb.from('maktabah_picks').select('matan_id,bait_numbers,updated_at').eq('user_id', uid);
      await check(uid, id);
      if (srv.error) { lastErr = srv.error.message; bad += pk.length; pk = []; }
      for (var j = 0; j < pk.length; j++) {
        var x = pk[j], row = srv.data.find(function (r) { return r.matan_id === x.m; }), sv = nums(row && row.bait_numbers);
        if (same(sv, x.arr)) { sent.push(x); continue; }
        // Jam HP tidak dipakai: jika isi server bukan lagi daftar yang menjadi dasar perubahan ini, HP lain sudah mengubahnya.
        if (x.b ? !same(sv, x.b) : row) { clash[x.m] = sv; continue; }
        var at = new Date(Math.max(Date.parse(x.at) || 0, row ? Date.parse(row.updated_at) + 1 : 0)).toISOString();
        var P = sb.from('maktabah_picks'), res = await (row
          ? P.update({ bait_numbers: x.arr, updated_at: at }).eq('user_id', uid).eq('matan_id', x.m).eq('updated_at', row.updated_at)
          : P.upsert([{ user_id: uid, matan_id: x.m, bait_numbers: x.arr, updated_at: at }], { onConflict: 'user_id,matan_id', ignoreDuplicates: true })).select('matan_id');
        await check(uid, id);
        if (res.error) { lastErr = res.error.message; bad++; } else if (res.data.length) sent.push(x); // nol baris: tersela HP lain, dicoba di putaran berikutnya
      }
    }
    var qz = pick('quiz');
    for (var z = 0; z < qz.length; z += 200) await send(qz.slice(z, z + 200), function (ops) {
      return sb.from('maktabah_quiz_results').upsert(ops.map(function (x) { return { user_id: uid, matan_id: x.m, score: x.score, total_questions: x.total, client_id: x.cid, created_at: x.at }; }), { onConflict: 'client_id', ignoreDuplicates: true });
    });

    // op baru yang masuk selama push tetap disimpan; dasarnya kini daftar yang baru saja diterima server
    var gone = sent.map(function (x) { return JSON.stringify(x); });
    jset(QUEUE + uid, queue(uid).filter(function (x) { return gone.indexOf(JSON.stringify(x)) < 0; }).map(function (x) {
      var s = x.t === 'pick' && sent.find(function (y) { return y.t === 'pick' && y.m === x.m; });
      return s ? Object.assign({}, x, { b: s.arr }) : x;
    }));
    label();
    var now = Object.keys(clash).join();
    if (now && now !== was) toast('Bait pilihan berubah di HP ini dan di HP lain. Buka Akun untuk memilih yang dipakai.', 6000);
    return bad;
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
  // op yang masih bisa dikirim: pilihan yang bentrok menunggu jawaban pengguna
  function waiting(uid) { return queue(uid).filter(function (x) { return !(x.t === 'pick' && clash[x.m]); }); }
  async function doSync(manual) {
    clearTimeout(timer);
    if (!sb || !user || deleting || !online() || owner() !== user.id || LS.getItem(HAPUS + user.id) !== null) { refreshDlg(); return false; }
    var uid = user.id, id = run, ok = false, bad = 0, n0 = queue(uid).length;
    busy = true; lastErr = ''; refreshDlg();
    try {
      await check(uid, id);
      // Perubahan baru selama sinkron berjalan dikirim di putaran berikutnya, paling banyak 5 putaran.
      for (var i = 0; i < 5; i++) {
        bad = await push(uid, id);
        if (!(await pull(uid, id))) { bad = bad || 1; break; }
        if (bad || !waiting(uid).length) break;
      }
      ok = !bad && !queue(uid).length;
      if (ok) jset(META + uid, { at: new Date().toISOString() });
    } catch (e) {
      if (id !== run) return false; // sinkron milik akun sebelumnya
      bad = 1; lastErr = e && e.message || 'gagal';
      if (lastErr === 'sesi' && !storedUser()) { setUser(null); return false; }
    }
    if (id !== run) return false;
    busy = false;
    var n = queue(uid).length;
    if (!bad) { tries = 0; if (waiting(uid).length) schedule(3000); } else if (tries < RETRY.length) schedule(RETRY[tries++]);
    window.dispatchEvent(new CustomEvent('maktabah:terkirim'));
    if (manual === true) toast(ok ? 'Sinkron selesai' : Object.keys(clash).length ? 'Pilih dulu bait pilihan yang dipakai' :
      lastErr === 'penuh' ? 'Penyimpanan HP penuh, jadi data dari akun belum bisa disimpan' :
      n && n < n0 ? 'Sebagian sudah terkirim. ' + n + ' perubahan masih menunggu.' : 'Sinkron belum berhasil, akan dicoba lagi', ok ? 2200 : 4000);
    refreshDlg();
    return ok;
  }
  // Jawaban pengguna untuk bait pilihan yang bentrok: 'gabung', 'sini' (HP ini), atau 'akun'.
  function settle(m, how) {
    var uid = user.id, k = 'mat_pick_' + m, sv = clash[m], q0 = LS.getItem(QUEUE + uid), k0 = LS.getItem(k), me = nums(jget(k, []));
    if (!sv || busy || owner() !== uid) return;
    var v = how === 'akun' ? sv : how === 'gabung' ? nums(Array.from(new Set(me.concat(sv)))) : me;
    var q = queue(uid).filter(function (x) { return !(x.t === 'pick' && x.m === m); });
    if (how !== 'akun') q.push({ t: 'pick', m: m, arr: v, at: new Date().toISOString(), b: sv });
    if (!jset(QUEUE + uid, q) || !jset(k, v)) { putBack(QUEUE + uid, q0); putBack(k, k0); toast('Pilihan Anda belum tersimpan. ' + why(), 5000); return; }
    delete clash[m]; label(); changed(); render(''); sync(true);
  }

  /* ---------- pergantian akun ---------- */
  function setUser(u, again) {
    var to = u ? u.id : GUEST, moved = owner() !== to, ok = true, was = user, purge = leaving === 'buang';
    if (!u && user && !leaving) toast('Sesi berakhir. Masuk lagi untuk melanjutkan; data akun tetap tersimpan di HP ini.', 5000);
    if (moved) view = '';
    if (moved && !again && !leaving && (document.hidden || owner().charAt(0) === '>')) {
      // Dua tab tidak boleh memindahkan ruang data bersamaan: tab di belakang menunggu dulu.
      run++; busy = false; user = null; label();
      setTimeout(function () { migrate(); setUser(storedUser(), true); refreshDlg(); }, 1000); return;
    }
    if (moved || (user && user.id) !== (u && u.id)) { run++; busy = false; tries = 0; clash = {}; clearTimeout(timer); }
    if (moved) ok = switchTo(to, purge);
    if (!ok && u) {
      // Ruang data lama tidak bisa diamankan, jadi akun baru tidak boleh memakai layar ini.
      user = null; toast('Penyimpanan HP penuh. Kosongkan sebagian ruang, lalu masuk lagi.', 0, ['Mengerti', null]);
      setTimeout(function () { signOut(); }, 0);
    } else user = u;
    // Gagal dipindahkan: tetap gambar ulang, agar data akun yang kini terkunci hilang dari layar.
    if (moved && (ok || was || purge)) changed(true);
    label();
  }
  function unlock() {
    if (!locked()) return true;
    if (user || storedUser()) return false;
    setUser(null); refreshDlg();
    return !locked();
  }
  // Token kedaluwarsa saat luring membuat supabase-js melapor tanpa sesi, padahal pengguna belum keluar.
  function storedUser() { var s = obj(jget(AUTH, {})); return s.user && s.user.id && s.refresh_token ? s.user : null; }
  async function signOut() {
    try { await sb.auth.signOut({ scope: 'local' }); } catch (e) {}
    del(AUTH); // signOut bisa gagal saat luring; sesi di HP ini tetap harus berakhir
  }
  // purge: hapus juga salinan akun dan antreannya dari HP ini, kecuali posisi baca.
  // Mengembalikan false jika data akun belum bisa dipisahkan dan kini terkunci.
  async function leave(purge) {
    var uid = user && user.id; if (!uid) return true;
    leaving = purge ? 'buang' : 'simpan'; // dibaca setUser(), yang bisa dipanggil lebih dulu oleh supabase-js
    await signOut();
    if (owner() === uid) setUser(null);
    leaving = '';
    var ok = owner() !== uid;
    if (purge && ok) forget(uid);
    render();
    return ok;
  }
  function bye(ok, t) { toast(ok ? t : 'Anda sudah keluar. Data akun tetap di HP ini dan dikunci karena penyimpanan penuh.', 5000); }

  // Semua bagian ditulis dan dibaca ulang dulu, baru ruang tamu dihapus. Jika terputus, pemindahan aman diulang:
  // tanda paham dan pilihan digabung, dan hasil kuis memakai ID yang sama.
  async function importGuest() {
    var uid = user.id, full = 'Belum dipindahkan. Data tanpa akun masih utuh. ';
    if (!meta(uid).at && !(await sync())) { toast(online() ? 'Sinkron pertama belum selesai. Coba lagi sebentar.' : 'Sambungkan ke internet dulu, lalu coba lagi', 4000); return; }
    if (!user || user.id !== uid || owner() !== uid) return;
    var sp = obj(jget(SPACE + GUEST, {})), put = {}, ops = queue(GUEST), old = {}, q0 = LS.getItem(QUEUE + uid);
    var add = function (k, v) { if (v !== LS.getItem(k)) { put[k] = v; ops = ops.concat(opsOf(k, LS.getItem(k), v)); } };
    var gd = obj(parse(sp.mat_done_v2, {}));
    if (Object.keys(gd).length) add('mat_done_v2', JSON.stringify(Object.assign({}, gd, obj(jget('mat_done_v2', {})))));
    MATAN.forEach(function (m) {
      var g = arr(parse(sp['mat_pick_' + m], [])), k = 'mat_pick_' + m, l = 'mat_last_' + m;
      if (g.length) add(k, JSON.stringify(nums(Array.from(new Set(arr(jget(k, [])).concat(g))))));
      if (sp[l] && LS.getItem(l) === null) put[l] = sp[l]; // posisi baca akun didahulukan
    });
    var gp = LS.getItem(POS + GUEST);
    if (gp && LS.getItem(POS + uid) === null) put[POS + uid] = gp;
    var ks = Object.keys(put);
    try {
      if (ops.length && !enqueue(ops, uid)) throw new Error('penuh');
      ks.forEach(function (k) { old[k] = LS.getItem(k); rawSet.call(LS, k, put[k]); });
      var q = queue(uid);
      if (ks.some(function (k) { return LS.getItem(k) !== put[k]; }) || queue(GUEST).some(function (g) { return !q.some(function (x) { return x.cid === g.cid; }); })) throw new Error('penuh');
    } catch (e) {
      Object.keys(old).forEach(function (k) { putBack(k, old[k]); }); putBack(QUEUE + uid, q0);
      toast(full + why(), 6000); return;
    }
    try { if (LS.getItem(KUIS + GUEST) !== null && LS.getItem(KUIS + uid) === null) rawSet.call(LS, KUIS + uid, LS.getItem(KUIS + GUEST)); } catch (e) {} // kuis terakhir akun didahulukan
    del(SPACE + GUEST); del(QUEUE + GUEST); del(POS + GUEST); del(KUIS + GUEST); // dipindahkan sekali, jadi tidak bisa diimpor akun lain
    changed(); toast('Data tanpa akun sudah dipindahkan ke akun ini'); sync();
  }
  // Perubahan versi lama yang dibuat setelah sesi berakhir: masuk ke akun hanya setelah pemilik akun memastikannya.
  function claim(yes) {
    var uid = user.id, q = arr(jget(RAGU + uid, []));
    if (yes && !enqueue(q.filter(function (x) { return !(x.t !== 'quiz' && queue(uid).some(function (y) { return y.t === x.t && y.m === x.m && y.n === x.n; })); }), uid)) { toast('Belum dimasukkan. ' + why(), 5000); return; }
    del(RAGU + uid); label(); render('');
    if (yes) sync(true);
  }

  var PARTS = [['maktabah_progress', 'progres bait'], ['maktabah_picks', 'bait pilihan'], ['maktabah_quiz_results', 'hasil kuis']];
  function partText(ts) { return PARTS.filter(function (p) { return ts.indexOf(p[0]) >= 0; }).map(function (p) { return p[1]; }).join(', '); }
  // Tabel yang belum terhapus dicatat di HAPUS + uid, dan sinkron berhenti sampai penghapusan dilanjutkan atau dibatalkan.
  // Setiap tabel dibaca ulang setelah dihapus: tidak adanya galat belum berarti datanya hilang.
  async function deleteData() {
    var uid = user.id, left = arr(jget(HAPUS + uid, null) || PARTS.map(function (p) { return p[0]; })), fl = busy && flight, id;
    deleting = true; clearTimeout(timer);
    // Kiriman yang sedang berjalan ditunggu, agar tidak tiba setelah datanya dihapus.
    if (fl && !(await Promise.race([fl.then(function () { return true; }), new Promise(function (y) { setTimeout(y, 15000); })]))) {
      deleting = false; toast('Masih ada data yang sedang dikirim. Belum ada yang dihapus. Coba lagi sebentar.', 5000); render('del'); return;
    }
    if (!user || user.id !== uid || owner() !== uid) { deleting = false; return; }
    run++; busy = false; clearTimeout(timer); id = run;
    jset(HAPUS + uid, left);
    async function empty(t) { var r = await sb.from(t).select('user_id').eq('user_id', uid).limit(1); await check(uid, id); return !r.error && !r.data.length; }
    try {
      var todo = left.slice(), i, r;
      for (i = 0; i < todo.length; i++) { r = await sb.from(todo[i]).delete().eq('user_id', uid); await check(uid, id); }
      for (i = 0; i < todo.length; i++) if (await empty(todo[i])) left.splice(left.indexOf(todo[i]), 1);
    } catch (e) { if (e instanceof Stop) { deleting = false; return; } }
    // Bersihkan HP hanya untuk bagian yang terbukti kosong di server.
    var has = function (t) { return left.indexOf(t) >= 0; };
    if (!has(PARTS[0][0])) del('mat_done_v2');
    if (!has(PARTS[1][0])) MATAN.forEach(function (m) { del('mat_pick_' + m); });
    if (!has(PARTS[2][0])) del(KUIS + uid);
    if (left.length) {
      jset(QUEUE + uid, queue(uid).filter(function (x) { return has(PARTS[x.t === 'done' ? 0 : x.t === 'pick' ? 1 : 2][0]); }));
      jset(HAPUS + uid, left);
    } else {
      ACTIVE.forEach(del); forget(uid); del(POS + uid); del(RAGU + uid); del(HAPUS + uid);
      clash = {}; jset(META + uid, { at: new Date().toISOString() });
    }
    deleting = false; label();
    changed(!left.length);
    toast(left.length ? 'Belum semua data terhapus. Tersisa: ' + partText(left) + '.' : 'Data Maktabah di akun ini sudah dihapus', 5000);
    render('');
  }

  /* ---------- dialog Akun ---------- */
  var dlg = document.getElementById('dlg');
  var accOpen = false;
  function openAcc() {
    document.getElementById('dlgT').textContent = 'Akun & sinkron';
    accOpen = true; render(); if (!dlg.open) dlg.showModal(); dlg._akun = true;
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
      '<p class="muted">Data yang dibuat tanpa akun, termasuk hasil kuis, hanya ada di HP ini dan baru terkirim jika Anda menyetujuinya setelah masuk. Progres, bait pilihan, dan skor kuis yang tersinkron bisa dilihat admin dan pengajar MAHAS.</p>' + LINKS + '</div>';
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
        h = '<div class="lahn"><b>Hapus data Maktabah di akun ini?</b><p style="margin:6px 0">Progres bait, bait pilihan, dan skor kuis milik <b>' + esc(user.email) + '</b> akan dihapus dari server dan HP ini, termasuk yang tampil di dasbor MAHAS' + (n ? ' dan ' + n + ' perubahan yang belum terkirim' : '') + '. Posisi baca dan kuis terakhir akun ini di HP ini ikut dihapus. Ini tidak bisa dibatalkan.</p>' +
          '<p style="margin:6px 0">Jika akun ini juga dipakai di HP lain, sinkronkan atau keluarkan dulu di sana. HP lain yang sedang offline bisa mengirim data lamanya lagi saat tersambung.</p>' +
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
        var left = arr(jget(HAPUS + user.id, [])), ragu = arr(jget(RAGU + user.id, []));
        h = '<div class="ref"><b>' + esc(user.email) + '</b><p class="muted" style="margin:6px 0 0">' +
          (busy ? 'Sedang menyinkronkan…' : (at ? 'Terakhir sinkron: ' + esc(new Date(at).toLocaleString('id-ID')) : 'Belum pernah sinkron di HP ini')) +
          (n ? ' · ' + n + ' perubahan menunggu' : '') + (online() ? '' : ' · offline') + '</p>' +
          (lastErr && !busy ? '<p class="muted" style="margin:4px 0 0">' + (lastErr === 'penuh' ? 'Penyimpanan HP penuh, jadi data dari akun belum bisa disimpan di sini.' : 'Sinkron terakhir belum berhasil.') + ' Perubahan Anda tetap tersimpan di HP ini.</p>' : '') + '</div>';
        if (left.length) {
          h += '<div class="lahn" id="acSisa" style="margin-bottom:12px"><b>Penghapusan belum selesai</b><p style="margin:6px 0">' + (left.length < PARTS.length ? 'Sudah terhapus: ' + partText(PARTS.map(function (p) { return p[0]; }).filter(function (t) { return left.indexOf(t) < 0; })) + '. ' : '') +
            'Belum terhapus: ' + partText(left) + '. Sinkron berhenti sampai Anda memilih.</p>' +
            ROW + '<button class="btn" id="acDelGo" ' + RED + (online() ? '' : ' disabled') + '>Lanjutkan penghapusan</button><button class="btn" id="acDelNo">Simpan yang tersisa</button></div></div>';
        }
        if (ragu.length) {
          h += '<div class="ref" id="acRagu"><b>Ada perubahan yang belum dipastikan milik Anda</b><p style="margin:6px 0">' + countOps(ragu) + ' dibuat di HP ini dengan versi lama, mungkin setelah sesi akun Anda berakhir. Masukkan hanya jika Anda yang membuatnya.</p>' +
            ROW + '<button class="btn on" id="acRaguY">Masukkan ke akun ini</button><button class="btn" id="acRaguN">Buang</button></div></div>';
        }
        Object.keys(clash).forEach(function (m) {
          var me = nums(jget('mat_pick_' + m, [])), L = function (v) { return v.length ? v.length + ' bait (' + (v.length > 12 ? v.slice(0, 12).join(', ') + ', …' : v.join(', ')) + ')' : 'kosong'; };
          var b = function (k, t, on) { return '<button class="btn' + (on ? ' on' : '') + '" data-ck="' + k + '" data-m="' + m + '"' + (busy ? ' disabled' : '') + '>' + t + '</button>'; };
          h += '<div class="lahn" style="margin-bottom:12px"><b>Bait pilihan ' + NAMA[m] + ' berbeda</b><p style="margin:6px 0">Daftar ini diubah di HP ini dan di HP lain sebelum keduanya tersinkron.</p><p style="margin:6px 0">HP ini: ' + L(me) + '<br>Di akun: ' + L(clash[m]) + '</p>' +
            ROW + b('gabung', 'Gabungkan', true) + b('sini', 'Pakai yang di HP ini') + b('akun', 'Pakai yang di akun') + '</div></div>';
        });
        if (g.any && !jget(K_SKIP, {})[user.id]) {
          h += '<div class="ref"><b>Ada data tanpa akun di HP ini</b><p style="margin:6px 0">' + guestText(g) + '. Pindahkan ke akun ini hanya jika data tersebut milik Anda. Posisi baca ikut dipakai hanya di matan yang belum pernah Anda buka dengan akun ini.</p>' +
            ROW + '<button class="btn on" id="acImp">Pindahkan ke akun ini</button><button class="btn" id="acSkip">Jangan pindahkan</button><button class="btn" id="acGdel">Hapus dari HP ini</button></div></div>';
        }
        h += '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn on" id="acSync" ' + (busy || !online() ? 'disabled' : '') + '>' + (lastErr && !busy ? 'Coba lagi' : 'Sinkron sekarang') + '</button><button class="btn" id="acOut">Keluar</button></div>' +
          (g.any && jget(K_SKIP, {})[user.id] ? '<p class="muted">Data tanpa akun (' + guestText(g) + ') masih ada di HP ini. <button class="btn" id="acShow">Lihat pilihan</button></p>' : '') +
          '<hr style="border:0;border-top:1px solid var(--line);margin:16px 0"><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="acDel" ' + RED + '>Hapus data Maktabah…</button><button class="btn" id="acAcc">Minta hapus akun…</button></div>' +
          '<p class="muted">Perubahan dikirim otomatis saat ada internet. Data yang tersinkron bisa dilihat admin dan pengajar MAHAS.</p>' + LINKS;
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
      bye(await leave(!!meta(user.id).at), 'Anda sudah keluar. Progres akun muncul lagi saat Anda masuk.');
    });
    on('acOutSync', async function () {
      this.disabled = true;
      var uid = user.id; await sync();
      if (!user || user.id !== uid) return;
      if (queue(uid).length) { toast('Belum semua terkirim. Pilih cara keluar yang lain.', 4000); render('out'); return; }
      bye(await leave(true), 'Tersinkron. Anda sudah keluar.');
    });
    on('acOutKeep', async function () { bye(await leave(false), 'Anda sudah keluar. Perubahan disimpan untuk akun tadi.'); });
    on('acOutDrop', async function () { var uid = user && user.id, ok = await leave(true); if (ok) del(KUIS + uid); bye(ok, 'Anda sudah keluar dan perubahan dibuang.'); });
    on('acImp', function () { this.disabled = true; importGuest().then(refreshDlg); });
    on('acSkip', function () { var s = obj(jget(K_SKIP, {})); s[user.id] = 1; jset(K_SKIP, s); render(''); });
    on('acShow', function () { var s = obj(jget(K_SKIP, {})); delete s[user.id]; jset(K_SKIP, s); render(''); });
    on('acGdel', function () { render('gdel'); });
    on('acGdel2', function () { del(SPACE + GUEST); del(QUEUE + GUEST); del(POS + GUEST); del(KUIS + GUEST); toast('Data tanpa akun sudah dihapus dari HP ini'); render(''); });
    on('acDel', function () { render('del'); });
    on('acDelGo', function () { if (!online()) { toast('Butuh koneksi internet untuk menghapus data'); return; } this.disabled = true; deleteData(); });
    on('acDelNo', function () { del(HAPUS + user.id); label(); render(''); sync(true); });
    on('acRaguY', function () { claim(true); });
    on('acRaguN', function () { claim(false); });
    B.querySelectorAll('[data-ck]').forEach(function (e) { e.onclick = function () { settle(e.dataset.m, e.dataset.ck); }; });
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
  function label() {
    if (!btn) return;
    var c = user && (Object.keys(clash).length || LS.getItem(HAPUS + user.id) !== null || LS.getItem(RAGU + user.id) !== null);
    btn.textContent = c ? 'Akun !' : user ? 'Akun ✓' : 'Akun';
    if (c) btn.setAttribute('aria-label', 'Akun, ada pilihan yang perlu Anda putuskan'); else btn.removeAttribute('aria-label');
    // Di HP tombol Akun ada di balik menu ⋯, jadi menu itu ikut diberi tanda.
    var more = document.getElementById('moreBtn');
    if (more) { more.classList.toggle('perlu', !!c); more.setAttribute('aria-label', c ? 'Alat lainnya, Akun perlu jawaban Anda' : 'Alat lainnya'); }
  }

  window.MaktabahSync = {
    configured: configured,
    owner: function () { return locked() ? GUEST : owner(); },
    why: why, unlock: unlock,
    // own: pemilik saat kuis dimulai, agar hasil tidak berpindah jika akun berganti di tengah kuis.
    // rec: hasil panggilan sebelumnya yang gagal; ID dan waktunya dipakai lagi. ok = benar-benar tersimpan di HP.
    quizDone: function (m, score, total, own, rec) {
      if (!configured || MATAN.indexOf(m) < 0 || !(total >= MIN_QUIZ)) return null;
      own = own || (locked() ? GUEST : owner()); rec = rec && rec.cid && rec.at ? rec : { cid: uuid(), at: new Date().toISOString() };
      try { repair(QUEUE + own); } catch (e) { return { ok: false, cid: rec.cid, at: rec.at }; }
      var ok = enqueue([{ t: 'quiz', m: m, score: score, total: total, cid: rec.cid, at: rec.at }], own);
      if (ok && user && own === user.id) schedule();
      return { ok: ok, cid: rec.cid, at: rec.at };
    },
    id: uuid,
    // Nasib hasil kuis yang sudah tersimpan: 'tamu', 'tunggu' (di antrean akun), atau 'terkirim'.
    quizState: function (cid, own) {
      if (!configured) return '';
      var ada = queue(own).some(function (x) { return x.cid === cid; });
      return own === GUEST ? (ada ? 'tamu' : '') : ada ? 'tunggu' : 'terkirim';
    },
    sync: function () { return sync(true); }
  };

  repairAll();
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
  function wake() { tries = 0; if (locked() && !user) unlock(); schedule(); }
  window.addEventListener('online', function () { wake(); refreshDlg(); });
  window.addEventListener('offline', refreshDlg);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) wake(); });
  var P = window.Capacitor && window.Capacitor.Plugins;
  if (P && P.App && P.App.addListener) P.App.addListener('resume', wake);
})();
