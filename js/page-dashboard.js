/* ============================================================
   page-dashboard.js — ring progres, misi hari ini, lanjut belajar
   ============================================================ */
(function () {
  const CQ = window.CQ;

  const MOTIVATIONS = [
    'Konsisten 45 menit sehari lebih kuat dari belajar maraton seminggu sekali.',
    'Setiap "ah, begitu!" adalah XP untuk otakmu.',
    'Tidak ada yang salah dengan mulai lambat — yang penting mulai.',
    'Bug hari ini adalah fitur yang belum kamu pahami. Santai saja.',
    'Orang yang terlihat "jago" juga pernah bingung di baris yang sama.',
    'Satu hari selesai = satu langkah lebih dekat jadi Full Stack Hero.',
    'Code-mu tidak harus sempurna. Code-mu harus jalan dulu, sempurna belakangan.',
    'Istirahat itu bagian dari belajar, bukan pengkhianatan.',
  ];

  function ringSVG(pct) {
    const r = 46, c = 2 * Math.PI * r;
    return `<svg viewBox="0 0 110 110" width="110" height="110">
      <circle cx="55" cy="55" r="${r}" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="10"/>
      <circle cx="55" cy="55" r="${r}" fill="none" stroke="#FFC20E" stroke-width="10"
        stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}"
        stroke-linecap="round" transform="rotate(-90 55 55)"/>
    </svg>`;
  }

  function missionCard(curDay, d) {
    const rec = CQ.state.days[String(curDay)] || { subtugas: {} };
    const subs = (d && d.subTugas) || [];
    const doneCount = subs.filter((_, i) => rec.subtugas[i]).length;
    const readDone = rec.subtugas[0] || false;
    const pracDone = subs.slice(1).some((_, i) => rec.subtugas[i + 1]);
    const noteDone = CQ.getNote(curDay).trim().length > 0;
    const items = [
      ['Baca materi hari ini', readDone || subs.length === 0],
      ['Kerjakan latihan / coba kode', pracDone || subs.length <= 1],
      ['Tulis satu catatan', noteDone],
    ];
    const doneM = items.filter(i => i[1]).length;
    return `
    <div class="card">
      <span class="px-label" style="color:var(--merah)">MISI HARI INI · HARI ${curDay}</span>
      <h3 class="card-title" style="margin-top:8px">${CQ.esc(d ? d.judul : '—')}</h3>
      ${items.map((it, i) => `
        <div class="mission-item ${it[1] ? 'done' : ''}">
          <span class="mission-check ${it[1] ? 'on' : ''}">${it[1] ? '✓' : ''}</span>
          <span class="mission-label">${it[0]}</span>
          <span class="badge ${it[1] ? 'selesai' : ''}" style="font-size:.65rem">${it[1] ? '+XP' : ''}</span>
        </div>`).join('')}
      <div class="progress" style="margin-top:10px"><i style="width:${Math.round(doneM / 3 * 100)}%"></i></div>
      <div class="progress-label"><span>Misi ${doneM}/3</span><span>${Math.round(doneM / 3 * 100)}%</span></div>
    </div>`;
  }

  function dayCard(d, label, icon) {
    if (!d) return '';
    const done = CQ.isDone(d.hari);
    const status = CQ.dayStatus(d.hari);
    return `
    <article class="day-mini card-hover">
      <div class="day-mini-head">
        <span class="dnum">HARI ${String(d.hari).padStart(3, '0')}</span>
        <span class="dicon">${icon || (d.boss ? '👹' : '📄')}</span>
      </div>
      <div class="day-mini-body">
        <h4>${CQ.esc(d.judul)}</h4>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <span class="badge">⏱ ${d.durasiMenit || 45} mnt</span>
          ${d.boss ? '<span class="badge boss">BOSS</span>' : ''}
          ${CQ.statusBadge(done ? 'selesai' : status === 'sedang' ? 'sedang' : 'tersedia')}
        </div>
      </div>
      <div class="day-mini-foot">
        <a class="btn btn-primary btn-sm" href="#/hari/${d.hari}">${done ? 'Ulangi' : 'Buka Materi'}</a>
        ${!done ? `<span class="badge">+${CQ.xpDay(d)} XP</span>` : ''}
      </div>
    </article>`;
  }

  window.PageDashboard = {
    title: 'Dashboard',
    render() {
      const days = CQ.allDays();
      const total = days.length;
      const doneDays = days.filter(d => CQ.isDone(d.hari));
      const done = doneDays.length;
      const pct = Math.round(done / total * 100);
      const cur = CQ.currentDayNum();
      const curDay = CQ.day(cur);
      const xp = CQ.xpInfo();
      const streak = CQ.streak();
      const longest = CQ.longestStreak();
      const badges = CQ.badgesUnlocked().length;
      const tokens = CQ.tokensLeft();
      const motivation = MOTIVATIONS[Math.floor(Math.random() * MOTIVATIONS.length)];

      // hari berikutnya / berjalan / terlewat
      const nextDay = CQ.day(cur);
      const inProgress = Object.keys(CQ.state.days).map(Number)
        .filter(n => !CQ.isDone(n) && CQ.state.days[n].subtugas && Object.keys(CQ.state.days[n].subtugas).length)
        .sort((a, b) => b - a)[0];
      const inProgDay = inProgress ? CQ.day(inProgress) : null;
      // hari terlewat = belum selesai & bukan libur & sebelum hari aktif
      const missed = days.find(d => !CQ.isDone(d.hari) && !CQ.isLibur(d.hari) && d.hari < cur) || null;

      // progres per dunia
      const worldRows = [];
      for (let f = 1; f <= 16; f++) {
        const fd = days.filter(d => d.fase === f);
        const fdDone = fd.filter(d => CQ.isDone(d.hari)).length;
        const info = window.FASE_INFO[f];
        worldRows.push(`
        <div style="margin-bottom:10px">
          <div class="progress-label"><span>${info.ikon} ${info.nama} <span style="color:var(--teks-2)">(hari ${fd[0].hari}–${fd[fd.length-1].hari})</span></span><span>${fdDone}/${fd.length}</span></div>
          <div class="progress"><i style="width:${Math.round(fdDone / fd.length * 100)}%"></i></div>
        </div>`);
      }

      // grafik mingguan
      const weekly = CQ.weeklyStats();
      const maxW = Math.max(1, ...weekly.map(w => w.done));
      const weekBars = weekly.map((w, i) => `
        <div class="week-bar">
          <div class="bar" style="height:${Math.max(4, Math.round(w.done / maxW * 100))}%"><span>${w.done}</span></div>
          <div class="lbl">M${i + 1}</div>
        </div>`).join('');

      return `
<div class="container section" style="padding-top:30px">
  <div class="page-head">
    <h1>Dashboard Petualangan</h1>
    <p class="sub">Ringkasan progresmu — semua tersimpan otomatis di browser ini.</p>
  </div>

  <div class="dash-banner">
    <div class="ring-wrap">
      ${ringSVG(pct)}
      <div class="ring-center">${pct}%</div>
    </div>
    <div>
      <div class="dash-stats">
        <div class="dash-stat"><div class="num">Lv ${xp.lv}</div><div class="lbl">${xp.name}</div></div>
        <div class="dash-stat"><div class="num">${done}/${total}</div><div class="lbl">Hari selesai</div></div>
        <div class="dash-stat"><div class="num">${streak}🔥</div><div class="lbl">Streak (terbaik ${longest})</div></div>
        <div class="dash-stat"><div class="num">${badges}/${CQ.BADGES.length}</div><div class="lbl">Lencana</div></div>
        <div class="dash-stat"><div class="num">${tokens}</div><div class="lbl">Token libur</div></div>
      </div>
      <div class="xp-bar-wrap" style="margin-top:12px">
        <div class="progress-label" style="color:#E8CFC9"><span>${xp.xp} XP</span><span>Lv ${xp.lv + 1}: ${xp.nextName}</span></div>
        <div class="progress seg"><i style="width:${xp.pct}%"></i></div>
      </div>
    </div>
    <a class="btn btn-kuning btn-pixel" href="#/hari/${cur}">▶ LANJUT BELAJAR</a>
  </div>

  <div class="grid-3" style="margin-top:22px">
    ${missionCard(cur, curDay)}
    <div class="card">
      <span class="px-label" style="color:var(--merah)">PROGRES HARI INI</span>
      <h3 class="card-title" style="margin-top:8px">Level ${xp.lv} — ${xp.name}</h3>
      <p style="font-size:.87rem;color:var(--teks-2)">Total XP: <b style="color:var(--merah)">${xp.xp}</b>. ${xp.pct >= 100 ? 'Level MAX! Luar biasa!' : `Butuh ${xp.nextLvXp - xp.xp} XP lagi ke Level ${xp.lv + 1} (${xp.nextName}).`}</p>
      <div class="progress"><i style="width:${xp.pct}%"></i></div>
      <div class="progress-label"><span>XP ke level berikutnya</span><span>${xp.pct}%</span></div>
    </div>
    <div class="motivation">💡 ${motivation}</div>
  </div>

  <h2 style="margin:34px 0 14px;font-size:1.2rem">▶ Lanjutkan Belajar</h2>
  <div class="grid-3">
    ${dayCard(curDay, 'berikutnya', '➡️')}
    ${dayCard(inProgDay, 'berjalan', '🔄')}
    ${dayCard(missed, 'terlewat', '⏪')}
  </div>
  ${!missed && !inProgDay ? '<p style="color:var(--teks-2);font-size:.85rem;margin-top:10px">Belum ada hari terlewat — kamu di jalur yang tepat! 🎯</p>' : ''}

  <section class="section dark pixel-pattern-dark" style="border-radius:18px;margin-top:34px;padding:30px">
    <h2 style="font-size:1.2rem;margin-bottom:6px">🏆 Peringkat Belajar</h2>
    <p style="color:#E8CFC9;font-size:.88rem;margin-bottom:18px">Progres per dunia — lihat seberapa jauh petualanganmu.</p>
    ${worldRows.join('')}
    <p style="margin-top:14px;font-size:.88rem;color:var(--kuning);font-weight:700">${done === 0 ? 'Yuk mulai Hari 1 — petualanganmu menanti! ⚔️' : done === total ? 'SEMUA DUNIA TUNTAS! Kamu adalah Full Stack Legend! 👑' : streak === 0 ? 'Streak terputus — tidak apa-apa! Hari ini mulai lagi, satu langkah tetap berarti. 🔥' : `Kamu sudah menaklukkan ${done} hari. ${streak >= 7 ? 'Streak kamu luar biasa! 🔥' : 'Teruskan — setiap hari berarti!'}`}</p>
  </section>

  ${missed ? `
  <div class="card" style="margin-top:18px;border:2px dashed var(--kuning);background:var(--kuning-soft)">
    <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
      <span style="font-size:1.4rem">🌴</span>
      <div style="flex:1;min-width:220px">
        <b>Hari ${missed.hari} terlewat:</b> ${CQ.esc(missed.judul)}
        <p style="margin:4px 0 0;font-size:.82rem;color:var(--teks-2)">Mode kejar: kamu tidak harus kembali — tapi streak akan terputus kalau hari ini tidak selesai.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a class="btn btn-sm btn-primary" href="#/hari/${missed.hari}">Pelajari Sekarang</a>
        ${tokens > 0 ? `<button class="btn btn-sm btn-kuning" id="btn-libur">🎫 Token Libur (sisa ${tokens})</button>` : `<span class="badge">Token habis minggu ini</span>`}
      </div>
    </div>
  </div>` : ''}

  <div class="grid-2" style="margin-top:26px">
    <div class="card">
      <h3 class="card-title"><span class="px-label" style="color:var(--merah)">📊 RIWAYAT MINGGUAN</span></h3>
      <p style="font-size:.82rem;color:var(--teks-2)">Jumlah hari selesai per minggu perjalanan (±26 hari per blok).</p>
      <div class="week-chart">${weekBars}</div>
    </div>
    <div class="card">
      <h3 class="card-title"><span class="px-label" style="color:var(--merah)">⚡ AKSI CEPAT</span></h3>
      <div style="display:flex;flex-direction:column;gap:10px;margin-top:10px">
        <a class="btn btn-primary" href="#/hari/${cur}">📖 Buka Materi Hari ${cur}</a>
        <a class="btn btn-outline" href="#/playground">🛝 Buka Playground</a>
        <a class="btn btn-outline" href="#/catatan">📓 Tulis Catatan</a>
        <a class="btn btn-outline" href="#/lencana">🏅 Lihat Lencana (${badges}/${CQ.BADGES.length})</a>
      </div>
    </div>
  </div>
</div>`;
    },

    mount(root) {
      const btn = root.querySelector('#btn-libur');
      if (btn) btn.addEventListener('click', () => {
        const missed = CQ.allDays().find(d => !CQ.isDone(d.hari) && !CQ.isLibur(d.hari) && d.hari < CQ.currentDayNum());
        if (!missed) return;
        const res = CQ.markLibur(missed.hari);
        if (res === 'ok') {
          CQ.toast(`Hari ${missed.hari} ditandai libur — streak aman! 🌴`);
          CQ.sfx.check();
          CQ.router.render();
        } else if (res === 'notoken') {
          CQ.toast('Token libur habis minggu ini — selesaikan hari terlewat saja!');
        }
      });
    },
  };
})();
