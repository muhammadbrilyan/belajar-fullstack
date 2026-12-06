/* ============================================================
   state.js — penyimpanan lokal, XP, level, streak, lencana
   Semua akses localStorage dibungkus try/catch agar aman.
   ============================================================ */
(function () {
  const CQ = (window.CQ = window.CQ || {});
  const KEY = 'codequest180_v1';

  const XP_DAY = 50;
  const XP_BOSS = 150;
  const XP_SUBTASK = 5;
  const XP_NOTE = 10;
  const XP_TIMER = 10;

  const LEVELS = [
    { lv: 1,  name: 'Newbie',           xp: 0 },
    { lv: 2,  name: 'Script Kiddie',    xp: 300 },
    { lv: 3,  name: 'Code Padawan',     xp: 800 },
    { lv: 4,  name: 'Junior Dev',       xp: 1600 },
    { lv: 5,  name: 'Bug Hunter',       xp: 2800 },
    { lv: 6,  name: 'Stack Builder',    xp: 4500 },
    { lv: 7,  name: 'Full Stack Hero',  xp: 6500 },
    { lv: 8,  name: 'MERN Master',      xp: 9000 },
    { lv: 9,  name: 'Ship It',          xp: 12000 },
    { lv: 10, name: 'Full Stack Legend',xp: 15000 },
  ];

  const BADGES = [
    { id: 'langkah-pertama',  nama: 'Langkah Pertama',   ikon: '👣', deskripsi: 'Selesaikan Hari 1.',            cek: s => isDone(s, 1) },
    { id: 'seminggu',         nama: 'Seminggu Konsisten',ikon: '📅', deskripsi: '7 hari belajar berturut-turut.', cek: s => streak(s) >= 7 },
    { id: 'penakluk-html',    nama: 'Penakluk HTML',      ikon: '🧱', deskripsi: 'Selesaikan seluruh Fase 1 (HTML).', cek: s => isDone(s, 10) },
    { id: 'master-css',       nama: 'Master CSS',         ikon: '🎨', deskripsi: 'Selesaikan seluruh Fase 2 (CSS).',  cek: s => isDone(s, 25) },
    { id: 'pendekar-js',      nama: 'Pendekar JavaScript',ikon: '⚔️', deskripsi: 'Selesaikan seluruh Fase 3 (JavaScript).', cek: s => isDone(s, 37) },
    { id: 'penjinak-git',     nama: 'Penjinak Git',       ikon: '🌿', deskripsi: 'Selesaikan Hari 70 (push ke GitHub).', cek: s => isDone(s, 70) },
    { id: 'ahli-react',       nama: 'Ahli React',         ikon: '⚛️', deskripsi: 'Selesaikan seluruh Fase 8 (React).', cek: s => isDone(s, 83) },
    { id: 'backend-warrior',  nama: 'Backend Warrior',    ikon: '🛡️', deskripsi: 'Selesaikan seluruh Fase 10 (Node & Express).', cek: s => isDone(s, 110) },
    { id: 'database-keeper',  nama: 'Database Keeper',    ikon: '🗄️', deskripsi: 'Selesaikan seluruh Fase 12 (MongoDB).', cek: s => isDone(s, 136) },
    { id: 'full-stack-hero',  nama: 'Full Stack Hero',    ikon: '👑', deskripsi: 'Tamat! Selesaikan Hari 180.',     cek: s => isDone(s, 180) },
    { id: 'rajin-catat',      nama: 'Si Rajin Catat',     ikon: '📓', deskripsi: 'Menulis 10 catatan pribadi.',     cek: s => Object.keys(s.notes || {}).length >= 10 },
    { id: 'pemburu-bug',      nama: 'Pemburu Bug',        ikon: '🐛', deskripsi: 'Selesaikan seluruh Fase 4 (Practice Problems).', cek: s => isDone(s, 45) },
    { id: 'kelelawar-malam',  nama: 'Kelelawar Malam',    ikon: '🦇', deskripsi: 'Menyelesaikan hari belajar setelah jam 22.00.', cek: s => malam(s) },
  ];

  function isDone(s, n) { return !!(s.days && s.days[n] && s.days[n].done); }
  function malam(s) {
    return Object.values(s.days || {}).some(d => d.doneAt && new Date(d.doneAt).getHours() >= 22);
  }

  const defaults = () => ({
    v: 1,
    theme: 'auto',            // auto | light | dark
    textSize: 0,              // 0 normal, 1 besar, 2 ekstra
    sound: false,
    animations: true,
    timerMinutes: 45,
    focusMode: false,
    xp: 0,
    days: {},                 // { "12": { done, doneAt, subtugas:{i:true}, noteBonus, timerBonus, posisi } }
    notes: {},                // { "12": "teks catatan" }
    customRefs: {},           // { "12": [{judul,url}] }
    snippets: [],             // [{id, judul, kode, bahasa, dibuat}]
    pgDrafts: {},             // draft kode playground per halaman
    tokensLibur: { week: '', sisa: 0 },
    lastRoute: '#/beranda',
    lastScroll: {},
  });

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      const s = JSON.parse(raw);
      const merged = Object.assign(defaults(), s);
      merged.pgDrafts = merged.pgDrafts || {};
      merged.days = merged.days || {};
      merged.notes = merged.notes || {};
      merged.customRefs = merged.customRefs || {};
      merged.snippets = merged.snippets || [];
      return merged;
    } catch (e) {
      return defaults();
    }
  }

  let state = load();
  CQ.state = state;

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage penuh/ditolak */ }
  }
  CQ.save = save;

  /* ---------- Data hari ---------- */
  CQ.allDays = function () {
    const all = [];
    Object.keys(window.FASE_DATA || {}).forEach(k => {
      (window.FASE_DATA[k] || []).forEach(d => all.push(d));
    });
    all.sort((a, b) => a.hari - b.hari);
    return all;
  };
  CQ.day = function (n) { return CQ.allDays().find(d => d.hari === +n) || null; };
  CQ.dayCount = () => CQ.allDays().length;

  CQ.dayRec = function (n) {
    n = String(n);
    if (!state.days[n]) state.days[n] = { done: false, subtugas: {} };
    return state.days[n];
  };
  CQ.isDone = n => !!state.days[String(n)]?.done;
  CQ.xpDay = d => (d && d.boss) ? XP_BOSS : XP_DAY;

  /* Hari aktif = hari pertama yang belum selesai & belum libur */
  CQ.currentDayNum = function () {
    const days = CQ.allDays();
    const first = days.find(d => !CQ.isDone(d.hari) && !CQ.isLibur(d.hari));
    return first ? first.hari : days.length;
  };
  CQ.isLibur = n => !!(state.days[String(n)] && state.days[String(n)].libur);

  /* Streak: hari selesai/libur beruntun mundur dari hari aktif - 1 */
  CQ.streak = function () {
    let cur = CQ.currentDayNum() - 1;
    let n = 0;
    while (cur >= 1 && (CQ.isDone(cur) || CQ.isLibur(cur))) { n++; cur--; }
    return n;
  };
  CQ.longestStreak = function () {
    const ok = new Set(Object.keys(state.days).filter(k => state.days[k].done || state.days[k].libur).map(Number));
    let best = 0, cur = 0, prev = 0;
    [...ok].sort((a, b) => a - b).forEach(d => {
      cur = (d === prev + 1) ? cur + 1 : 1;
      best = Math.max(best, cur); prev = d;
    });
    return best;
  };

  /* Tandai hari sebagai libur — pakai 1 Token Libur, jaga streak */
  CQ.markLibur = function (hari) {
    const rec = CQ.dayRec(hari);
    if (rec.done) return 'done';
    if (rec.libur) return 'already';
    if (!CQ.useToken()) return 'notoken';
    rec.libur = true;
    save();
    return 'ok';
  };

  /* ---------- XP & Level ---------- */
  function levelInfo(xp) {
    let cur = LEVELS[0], next = null;
    for (let i = 0; i < LEVELS.length; i++) {
      if (xp >= LEVELS[i].xp) { cur = LEVELS[i]; next = LEVELS[i + 1] || null; }
    }
    const floor = cur.xp;
    const ceil = next ? next.xp : cur.xp + 1;
    return { lv: cur.lv, name: cur.name, next, floor, ceil, pct: next ? Math.min(100, Math.round((xp - floor) / (ceil - floor) * 100)) : 100 };
  }
  CQ.levelInfo = () => levelInfo(state.xp);
  CQ.xpInfo = function () {
    const li = levelInfo(state.xp);
    return { xp: state.xp, lv: li.lv, name: li.name, nextName: li.next ? li.next.name : 'MAX', nextLvXp: li.next ? li.next.xp : li.ceil, pct: li.pct };
  };

  /* Hitung total XP potensial (untuk cek lencana/estimasi) */
  CQ.badgesUnlocked = function () {
    return BADGES.filter(b => {
      try { return b.cek(state); } catch (e) { return false; }
    }).map(b => b.id);
  };
  CQ.BADGES = BADGES;

  /* ---------- Aksi ---------- */
  CQ.toggleSubtask = function (hari, idx) {
    const rec = CQ.dayRec(hari);
    const key = String(idx);
    const was = !!rec.subtugas[key];
    rec.subtugas[key] = !was;
    if (!was) state.xp += XP_SUBTASK;
    else state.xp = Math.max(0, state.xp - XP_SUBTASK);
    save();
    return !was;
  };

  CQ.subtaskCount = function (hari) {
    const rec = state.days[String(hari)];
    return rec ? Object.values(rec.subtugas).filter(Boolean).length : 0;
  };

  /* Tandai hari selesai. Mengembalikan XP yang didapat. */
  CQ.completeDay = function (hari) {
    const d = CQ.day(hari);
    const rec = CQ.dayRec(hari);
    let gained = 0;
    const events = [];
    if (!rec.done) {
      rec.done = true;
      rec.doneAt = Date.now();
      rec.libur = false; // menyelesaikan hari libur tetap dihitung sebagai selesai
      gained += CQ.xpDay(d);
      state.xp += CQ.xpDay(d);
      events.push('day');
      if (d && d.boss) events.push('boss');
      // bonus catatan & timer jika sudah pernah diisi
      if (rec.noteBonus && !rec.noteBonusAwarded) { state.xp += XP_NOTE; gained += XP_NOTE; rec.noteBonusAwarded = true; }
      if (rec.timerBonus && !rec.timerBonusAwarded) { state.xp += XP_TIMER; gained += XP_TIMER; rec.timerBonusAwarded = true; }
    }
    save();
    return { gained, events, leveledUp: checkLevelUp() };
  };

  /* XP total bisa juga diaudit ulang — fungsi ini dipakai export */
  CQ.auditXP = function () {
    let total = 0;
    CQ.allDays().forEach(d => {
      const rec = state.days[String(d.hari)];
      if (rec && rec.done) {
        total += CQ.xpDay(d);
        total += XP_SUBTASK * Object.values(rec.subtugas || {}).filter(Boolean).length;
        if (rec.noteBonusAwarded) total += XP_NOTE;
        if (rec.timerBonusAwarded) total += XP_TIMER;
      }
    });
    return total;
  };

  let lastLv = null;
  function checkLevelUp() {
    const li = CQ.levelInfo();
    const up = lastLv !== null && li.lv > lastLv;
    lastLv = li.lv;
    return up;
  }
  CQ.initLevel = () => { lastLv = CQ.levelInfo().lv; };

  /* Catatan */
  CQ.getNote = n => state.notes[String(n)] || '';
  CQ.setNote = function (n, text) {
    const k = String(n);
    const had = !!(state.notes[k] && state.notes[k].trim());
    state.notes[k] = text;
    const rec = CQ.dayRec(n);
    if (!had && text.trim()) {
      rec.noteBonus = true;
      if (CQ.isDone(n) && !rec.noteBonusAwarded) { state.xp += XP_NOTE; rec.noteBonusAwarded = true; }
    }
    save();
  };
  CQ.noteCount = () => Object.values(state.notes).filter(t => t && t.trim()).length;

  CQ.getRefs = n => state.customRefs[String(n)] || [];
  CQ.addRef = function (n, judul, url) {
    const k = String(n);
    if (!state.customRefs[k]) state.customRefs[k] = [];
    state.customRefs[k].push({ judul, url });
    save();
  };
  CQ.removeRef = function (n, idx) {
    const k = String(n);
    (state.customRefs[k] || []).splice(idx, 1);
    save();
  };

  /* Snippet playground */
  CQ.getSnippets = () => state.snippets || [];
  CQ.saveSnippet = function (judul, kode, bahasa) {
    state.snippets = state.snippets || [];
    state.snippets.unshift({ id: Date.now(), judul, kode, bahasa, dibuat: Date.now() });
    state.snippets = state.snippets.slice(0, 60);
    save();
  };
  CQ.deleteSnippet = id => {
    state.snippets = (state.snippets || []).filter(s => s.id !== id);
    save();
  };

  /* Export / Import / Reset */
  CQ.exportData = () => JSON.stringify(state, null, 2);
  CQ.importData = function (json) {
    const s = JSON.parse(json);
    if (!s || typeof s !== 'object') throw new Error('Format tidak valid');
    state = Object.assign(defaults(), s);
    CQ.state = state;
    save();
  };
  CQ.resetAll = function () {
    state = defaults();
    CQ.state = state;
    save();
  };

  /* Terakhir dibuka */
  CQ.rememberRoute = function (hash, scrollY) {
    state.lastRoute = hash || '#/beranda';
    if (scrollY != null) {
      state.lastScroll[state.lastRoute] = scrollY;
    }
    save();
  };
  CQ.savedScroll = r => (state.lastScroll && state.lastScroll[r]) || 0;

  /* Token libur (2 per minggu) — sederhana, tahap gamifikasi */
  CQ.weekKey = () => {
    const d = new Date();
    const onejan = new Date(d.getFullYear(), 0, 1);
    const week = Math.ceil((((d - onejan) / 86400000) + onejan.getDay() + 1) / 7);
    return `${d.getFullYear()}-W${week}`;
  };
  CQ.tokensLeft = function () {
    if (state.tokensLibur.week !== CQ.weekKey()) {
      state.tokensLibur = { week: CQ.weekKey(), sisa: 2 };
      save();
    }
    return state.tokensLibur.sisa;
  };
  CQ.useToken = function () {
    if (CQ.tokensLeft() <= 0) return false;
    state.tokensLibur.sisa--;
    save();
    return true;
  };

  /* Hari status untuk UI */
  CQ.dayStatus = function (hari) {
    if (CQ.isDone(hari)) return 'selesai';
    if (CQ.isLibur(hari)) return 'libur';
    if (hari === CQ.currentDayNum()) return 'sedang';
    const done = CQ.allDays().some(d => d.hari === hari - 1 && CQ.isDone(d.hari));
    if (done) return 'sedang'; // hari berikutnya setelah yang selesai
    const before = CQ.allDays().filter(d => d.hari < hari && CQ.isDone(d.hari)).length;
    return before > 0 ? 'tersedia' : 'terkunci';
  };

  /* Statistik minggu untuk grafik dashboard */
  CQ.weeklyStats = function () {
    const days = CQ.allDays();
    const buckets = Array(7).fill(0).map(() => ({ total: 0, done: 0 }));
    days.forEach(d => {
      const i = Math.min(6, Math.max(0, Math.floor((d.hari - 1) / 26)));
      buckets[i].total++;
      if (CQ.isDone(d.hari)) buckets[i].done++;
    });
    return buckets;
  };

  CQ.XP = { DAY: XP_DAY, BOSS: XP_BOSS, SUBTASK: XP_SUBTASK, NOTE: XP_NOTE, TIMER: XP_TIMER };
  CQ.initLevel();
})();
