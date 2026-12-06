/* ============================================================
   page-hari.js — halaman materi harian dengan stepper
   Baca → Coba → Latihan → Refleksi (+ mode lihat semua, fokus, timer)
   ============================================================ */
(function () {
  const CQ = window.CQ;

  const STEPS = ['Baca', 'Coba', 'Latihan', 'Refleksi'];

  function terminalPanelHTML(d) {
    const f = d.fase;
    const pg = (d.playground || {});
    let cmds, title, steps;
    if (pg.cmds) {
      cmds = pg.cmds; title = pg.title || 'Terminal'; steps = pg.steps;
    }
    else if (f >= 10 && f <= 11) { title = 'Backend Node + Express'; cmds = 'npm init -y\nnpm install express cors dotenv\nnpm install -D nodemon\nnode server.js'; }
    else if (f >= 12 && f <= 13) { title = 'MongoDB + Mongoose'; cmds = 'npm install mongoose dotenv\n# isi MONGO_URI di file .env\nnode server.js'; }
    else if (f >= 14 && f <= 16) { title = 'Full Stack / Deploy'; cmds = 'npm install\nnpm run dev        # frontend\nnpm run server     # backend'; }
    else { title = 'Project'; cmds = 'npm install\nnpm run dev'; }
    const stepList = steps && steps.length ? steps.map(s => `<li>${s}</li>`).join('') : `
          <li>Install <b>Node.js LTS</b> dari nodejs.org jika belum ada (cek: <code>node -v</code>).</li>
          <li>Buat folder project, lalu <code>cd</code> ke folder itu.</li>
          <li>Jalankan perintah di bawah di terminal.</li>
          <li>Coba juga lewat <b>Postman</b> untuk endpoint API.</li>`;
    return `
    <div class="pg-embed pg-embed-compact">
      <div class="pg-embed-head">🖥️ JALANKAN DI LAPTOP · ${title}
        <span class="pg-embed-mode">Terminal</span>
      </div>
      <div style="padding:16px">
        <p style="font-size:.88rem;color:var(--teks-2);margin-top:0">${pg.note || 'Materi hari ini (Node.js/Express/MongoDB) tidak bisa jalan di browser. Ikuti langkah ini di laptop-mu:'}</p>
        <ol class="pg-run-steps">${stepList}
        </ol>
        <div class="codeblock">
          <div class="codeblock-head"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span>Terminal</span>
            <span class="codeblock-actions"><button data-copy-terms="1">Salin</button></span></div>
          <pre><code class="language-bash">${CQ.esc(cmds)}</code></pre>
        </div>
        <div class="exercise-box" style="margin:14px 0 0">
          <span class="ex-tag">✅ CHECKLIST HASIL</span>
          <ul class="checklist">
            ${pg.checklist && pg.checklist.length ? pg.checklist.map(c => `<li><span class="cb">✓</span><span>${c}</span></li>`).join('') : `
            <li><span class="cb">✓</span><span>Perintah berjalan tanpa error</span></li>
            <li><span class="cb">✓</span><span>Server merespons di browser/Postman</span></li>
            <li><span class="cb">✓</span><span>Endpoint hari ini tercatat di catatan</span></li>`}
          </ul>
        </div>
      </div>
    </div>`;
  }

  function breadcrumb(n) {
    return `<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="#/beranda">Beranda</a><span class="sep">/</span>
      <a href="#/roadmap">Roadmap</a><span class="sep">/</span>
      <a href="#/roadmap?fase=${CQ.day(n).fase}">World ${String(CQ.day(n).fase).padStart(2, '0')}</a><span class="sep">/</span>
      <span>Hari ${n}</span>
    </nav>`;
  }

  function codeBlock(cb, idx, hari) {
    const langName = { html: 'HTML', css: 'CSS', javascript: 'JavaScript', js: 'JavaScript', json: 'JSON', bash: 'Terminal', sql: 'SQL' }[cb.bahasa] || cb.bahasa;
    return `
    <div class="codeblock">
      <div class="codeblock-head">
        <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
        <span>${CQ.esc(langName)}</span>
        <span class="codeblock-actions">
          <button data-copy="${idx}" data-hari="${hari}">Salin</button>
          <button data-try="${idx}" data-hari="${hari}">Coba di Playground →</button>
        </span>
      </div>
      <pre><code class="language-${cb.bahasa === 'javascript' ? 'javascript' : cb.bahasa}">${CQ.esc(cb.kode)}</code></pre>
      ${cb.penjelasan ? `<p class="code-explain">💡 ${CQ.esc(cb.penjelasan)}</p>` : ''}
    </div>`;
  }

  function refsHTML(d, n) {
    const refs = (d.referensi || []).concat(CQ.getRefs(n).map(r => ({ ...r, mine: true })));
    if (!refs.length) return '';
    return `
    <div class="side-box">
      <h5>🔗 Referensi</h5>
      <div class="refs">
        ${refs.map((r, i) => `
          <a class="ref-link ${r.mine ? 'mine' : ''}" href="${CQ.esc(r.url)}" target="_blank" rel="noopener">
            <span class="ric">↗</span> ${CQ.esc(r.judul)}
            ${r.mine ? `<button class="btn btn-sm btn-outline" data-delref="${i}" data-hari="${n}" style="margin-left:auto;padding:2px 8px">✕</button>` : ''}
          </a>`).join('')}
      </div>
      <div style="margin-top:10px;display:flex;gap:6px">
        <input id="ref-url" type="url" placeholder="https://..." style="flex:1;padding:7px 10px;border:2px solid var(--border);border-radius:8px;font-size:.8rem">
        <button class="btn btn-sm btn-primary" id="btn-addref">＋ Link</button>
      </div>
    </div>`;
  }

  window.PageHari = {
    title: 'Materi',
    render(args) {
      const n = parseInt(args[0], 10);
      const d = CQ.day(n);
      if (!d) {
        return `<div class="container section"><div class="empty-state"><span class="em-icon">🗺️</span><h3>Hari tidak ditemukan</h3><p>Hari ${CQ.esc(args[0])} belum ada di roadmap.</p><a class="btn btn-primary" href="#/roadmap">Lihat Roadmap</a></div></div>`;
      }

      const info = window.FASE_INFO[d.fase];
      const rec = CQ.state.days[String(n)] || { subtugas: {} };
      const done = CQ.isDone(n);
      const subs = d.subTugas || [];
      const checked = subs.filter((_, i) => rec.subtugas[i]).length;
      const allSubs = subs.length > 0 && checked === subs.length;
      const prev = CQ.day(n - 1), next = CQ.day(n + 1);
      const cur = CQ.currentDayNum();

      // boss HP: sisa HP = subtugas belum dicentang
      const hpPct = subs.length ? Math.round((subs.length - checked) / subs.length * 100) : 0;
      const bossDead = d.boss && allSubs;

      const teoriHTML = `
        <div class="prose" id="materi-teori">
          <p><b>Tujuan:</b> ${CQ.esc(d.tujuan || '—')}</p>
          ${CQ.renderMD(d.teori || '_Materi untuk hari ini sedang disiapkan. Coba kerjakan latihan & sub-tugasnya dulu!_')}
          ${(d.contohKode || []).map((cb, i) => codeBlock(cb, i, n)).join('')}
        </div>`;

      const st = CQ.PG ? CQ.PG.starterForDay(n) : { mode: 'html' };
      const pgMode = st.mode || 'html';
      const modeLabel = { html: 'HTML / CSS / JS', js: 'JavaScript', react: 'React JSX', terminal: 'Jalankan di Laptop' }[pgMode] || 'HTML';

      const embedHTML = pgMode === 'terminal' ? terminalPanelHTML(d) : `
        <div class="pg-embed" id="pg-embed">
          <div class="pg-embed-head">EMBEDDED PLAYGROUND · COBA LANGSUNG
            <span class="pg-embed-mode" id="pge-mode-label">${modeLabel}</span>
          </div>
          <div class="pg-tabs" id="pge-tabs" ${pgMode !== 'html' ? 'style="display:none"' : ''}>
            <button class="pg-tab on" data-tab="html">HTML</button>
            <button class="pg-tab" data-tab="css">CSS</button>
            <button class="pg-tab" data-tab="js">JS</button>
          </div>
          <div class="pg-split">
            <div>
              <div class="pg-editor-wrap" id="pge-html-pane"><textarea id="pge-html" spellcheck="false" aria-label="Editor HTML"></textarea></div>
              <div class="pg-editor-wrap" id="pge-css-pane" hidden><textarea id="pge-css" spellcheck="false" aria-label="Editor CSS"></textarea></div>
              <div class="pg-editor-wrap" id="pge-js-pane" ${pgMode === 'html' ? 'hidden' : ''}><textarea id="pge-js" spellcheck="false" aria-label="Editor JavaScript"></textarea></div>
            </div>
            <div>
              <div class="pg-preview"><iframe id="pge-frame" sandbox="allow-scripts" title="Preview hasil kode"></iframe></div>
              <div class="pg-console" id="pge-console">// Console output</div>
            </div>
          </div>
        </div>`;

      const cobaHTML = `
        <div class="prose">
          <h2>🛝 Coba Sendiri</h2>
          <p>Praktikkan contoh kode di atas langsung — tanpa install apa pun${pgMode === 'terminal' ? ' (materi ini butuh Node.js di laptop)' : ''}.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0">
            ${pgMode !== 'terminal' ? `<a class="btn btn-primary" href="#/playground?d=${n}">🛝 Buka Playground Penuh</a>` : ''}
            <button class="btn btn-outline" id="btn-copy-all">📋 Salin Semua Kode</button>
          </div>
          ${(d.contohKode || []).length ? `<p style="font-size:.85rem;color:var(--teks-2)">Mode: <b>${modeLabel}</b>.${pgMode === 'terminal' ? '' : ' Draft kode tersimpan otomatis per hari.'}</p>` : '<p>Belum ada contoh kode untuk hari ini — langsung praktikkan di playground.</p>'}
        </div>
        ${embedHTML}`;

      const latihanHTML = `
        <div class="prose">
          <h2>💪 Latihan</h2>
          ${d.latihan ? CQ.renderMD(d.latihan) : '<p>_Latihan hari ini menyusul._</p>'}
          ${d.tantangan ? `
          <div class="challenge-box">
            <span class="ex-tag">⭐ TANTANGAN OPSIONAL</span>
            ${CQ.renderMD(d.tantangan)}
          </div>` : ''}
        </div>
        <div class="exercise-box" style="margin-top:18px">
          <span class="ex-tag">✅ CHECKLIST SUB-TUGAS (+5 XP per item)</span>
          <ul class="checklist" id="subtask-list">
            ${subs.map((t, i) => `
              <li data-i="${i}" class="${rec.subtugas[i] ? 'on' : ''}" role="checkbox" aria-checked="${!!rec.subtugas[i]}" tabindex="0">
                <span class="cb">✓</span><span>${CQ.esc(t)}</span>
              </li>`).join('')}
          </ul>
          ${d.boss ? `
          <div class="boss-hp ${bossDead ? 'dead' : ''}">
            <div class="hp-label"><span>👹 HP BOSS: ${CQ.esc(d.judul.replace(/^PROYEK:\s*/i, ''))}</span><b>${hpPct}%</b></div>
            <div class="progress"><i style="width:${hpPct}%"></i></div>
            <p style="font-size:.78rem;color:var(--teks-2);margin:6px 0 0">${bossDead ? 'BOSS LEMAH! Tinggal klik "Tandai Selesai" untuk BANISH! ⚔️' : `Sisa ${subs.length - checked} sub-tugas — centang untuk melemahkan boss.`}</p>
          </div>` : ''}
        </div>`;

      const refleksiHTML = `
        <div class="prose">
          <h2>📝 Refleksi</h2>
          <p>Sebelum menutup hari ini, jawab singkat: <b>"Apa satu hal yang kamu pelajari hari ini?"</b></p>
          <textarea class="note-area" id="note-area" placeholder="Tulis catatanmu di sini... (tersimpan otomatis)" aria-label="Catatan pribadi hari ${n}">${CQ.esc(CQ.getNote(n))}</textarea>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
            <span class="note-saved" id="note-saved">✓ Tersimpan</span>
            <span style="font-size:.78rem;color:var(--teks-2)">Catatan pertamamu di hari ini: <b>+${CQ.XP.NOTE} XP</b></span>
          </div>
          ${CQ.getNote(n).trim() && !CQ.isDone(n) ? '<p style="font-size:.85rem;color:var(--hijau);font-weight:700">✦ Refleksi diterima! Bagus sekali. ✦</p>' : ''}
        </div>`;

      const toc = [
        ['tujuan', 'Tujuan'], ['teori', 'Materi'], ['contoh', 'Contoh Kode'],
        ['latihan', 'Latihan'], ['checklist', 'Checklist'], ['catatan', 'Catatan'], ['referensi', 'Referensi'],
      ];

      return `
<div class="container section" style="padding-top:26px" id="hari-wrap">
  ${breadcrumb(n)}

  <div class="focus-bar" id="focus-bar" style="display:none">
    <span class="ftimer" id="ftimer">${String(CQ.state.timerMinutes || 45).padStart(2, '0')}:00</span>
    <div class="fenergy"><i id="fenergy" style="width:100%"></i></div>
    <button class="btn btn-sm btn-kuning" id="btn-timer-toggle">⏸</button>
    <button class="btn btn-sm btn-ghost" id="btn-exit-focus">✕ Keluar Fokus</button>
  </div>

  <div class="hari-head">
    <span class="quest-tag">QUEST LOG · HARI ${n}</span>
    <span class="badge boss" style="font-family:var(--font-pixel2);font-size:.62rem">${info.ikon} WORLD ${String(d.fase).padStart(2, '0')} · ${info.nama.toUpperCase()}</span>
    ${d.boss ? '<span class="badge boss">👹 BOSS PROJECT</span>' : ''}
    ${d.jenis === 'latihan' ? '<span class="badge sedang">🏋️ LATIHAN</span>' : ''}
    ${CQ.statusBadge(done ? 'selesai' : 'sedang')}
  </div>
  <h1>Hari ${n}: ${CQ.esc(d.judul)}</h1>
  <div class="hari-meta">
    <span class="badge">⏱ ~${d.durasiMenit || 45} menit</span>
    <span class="badge">⚡ +${CQ.xpDay(d)} XP</span>
    <span class="badge">${subs.length} sub-tugas</span>
  </div>

  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:14px 0 6px">
    <div class="stepper" id="stepper" role="tablist" style="flex:1;margin:0">
      ${STEPS.map((s, i) => `<button class="step-btn ${i === 0 ? 'active' : ''}" data-step="${i}" role="tab">${s}<span class="step-n">${i + 1}</span></button>`).join('')}
    </div>
    <div class="mode-toggle">
      <button id="btn-mode-step" class="on">Step</button>
      <button id="btn-mode-all">Lihat Semua</button>
    </div>
    <button class="btn btn-sm btn-outline" id="btn-focus" title="Mode fokus (T)">🎯 Fokus</button>
  </div>

  <div class="materi-layout">
    <div>
      <div id="step-content">
        <section data-pane="0">
          <div class="prose"><h2 style="margin-top:0">🎯 Tujuan Hari Ini</h2><p>${CQ.esc(d.tujuan || '—')}</p></div>
          ${teoriHTML}
        </section>
        <section data-pane="1" hidden>${cobaHTML}</section>
        <section data-pane="2" hidden>${latihanHTML}</section>
        <section data-pane="3" hidden>${refleksiHTML}</section>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:26px;align-items:center">
        ${prev ? `<a class="btn btn-outline" href="#/hari/${prev.hari}">← Hari ${prev.hari}</a>` : '<span></span>'}
        ${done
          ? `<span class="badge selesai" style="font-size:.85rem;padding:10px 16px">✔ Hari ini sudah selesai. +${CQ.xpDay(d)} XP didapat!</span>`
          : `<button class="btn btn-kuning btn-pixel" id="btn-done" ${allSubs || !d.boss ? '' : 'title="Selesaikan semua sub-tugas dulu untuk melemahkan boss"'}>✔ TANDAI SELESAI +${CQ.xpDay(d)} XP</button>`}
        ${next ? `<a class="btn btn-primary" href="#/hari/${next.hari}">Hari ${next.hari} →</a>` : `<a class="btn btn-primary" href="#/dashboard">Ke Dashboard 🏁</a>`}
      </div>
      ${done ? '' : '<p style="font-size:.78rem;color:var(--teks-2);margin-top:10px">Shortcut: <b>N</b> hari berikutnya · <b>P</b> hari sebelumnya · <b>T</b> mode fokus</p>'}
    </div>

    <aside class="materi-side">
      <div class="side-box">
        <h5>📑 Bagian</h5>
        <nav class="side-nav">
          ${toc.map(([id, label]) => `<a href="#${id}" data-toc="${id}">${label}</a>`).join('')}
        </nav>
      </div>
      <div class="side-box">
        <h5>⏱ Timer Sesi</h5>
        <div style="display:flex;gap:6px;margin-bottom:10px">
          ${[30, 45, 60].map(m => `<button class="tab-btn ${CQ.state.timerMinutes === m ? 'on' : ''}" data-timer="${m}" style="flex:1;padding:6px 4px;font-size:.72rem">${m}m</button>`).join('')}
        </div>
        <div class="progress"><i id="timer-bar" style="width:100%"></i></div>
        <div class="progress-label"><span id="timer-label">${CQ.state.timerMinutes || 45}:00 tersisa</span><span>+10 XP saat selesai</span></div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn btn-sm btn-primary" id="btn-timer" style="flex:1">▶ Mulai</button>
          <button class="btn btn-sm btn-outline" id="btn-timer-reset">↺</button>
        </div>
      </div>
      ${refsHTML(d, n)}
      <div class="side-box">
        <h5>💾 Progres</h5>
        <p style="font-size:.8rem;color:var(--teks-2);margin:0">Sub-tugas: <b>${checked}/${subs.length}</b> · Status: <b>${done ? 'Selesai' : 'Berjalan'}</b></p>
      </div>
    </aside>
  </div>
</div>`;
    },

    mount(root, args) {
      const n = parseInt(args[0], 10);
      const d = CQ.day(n);
      if (!d) return;
      const subs = d.subTugas || [];
      const rec = CQ.dayRec(n);

      /* ---------- Stepper ---------- */
      const panes = root.querySelectorAll('[data-pane]');
      const stepBtns = root.querySelectorAll('#stepper .step-btn');
      let step = 0;
      const showStep = i => {
        step = i;
        panes.forEach(p => p.hidden = +p.dataset.pane !== i);
        stepBtns.forEach(b => b.classList.toggle('active', +b.dataset.step === i));
      };
      stepBtns.forEach(b => b.addEventListener('click', () => { showStep(+b.dataset.step); CQ.sfx.step(); }));

      /* mode lihat semua: tampilkan semua pane sekaligus (tanpa duplikasi DOM) */
      const btnStep = root.querySelector('#btn-mode-step');
      const btnAll = root.querySelector('#btn-mode-all');
      const stepperEl = root.querySelector('#stepper');
      const stepWrap = root.querySelector('#step-content');
      const modeBar = root.querySelector('.mode-toggle');
      let allMode = false;
      const setAllMode = on => {
        allMode = on;
        if (on) {
          panes.forEach(p => p.hidden = false);
          stepperEl.style.display = 'none';
          stepWrap.classList.add('all-mode');
        } else {
          stepperEl.style.display = '';
          stepWrap.classList.remove('all-mode');
          showStep(step);
        }
        btnStep.classList.toggle('on', !on);
        btnAll.classList.toggle('on', on);
      };
      btnStep.addEventListener('click', () => { setAllMode(false); CQ.sfx.select(); });
      btnAll.addEventListener('click', () => { setAllMode(true); CQ.sfx.select(); });

      /* ---------- Checklist ---------- */
      root.querySelectorAll('#subtask-list li').forEach(li => {
        const toggle = () => {
          const i = +li.dataset.i;
          const nowOn = CQ.toggleSubtask(n, i);
          li.classList.toggle('on', nowOn);
          li.setAttribute('aria-checked', nowOn);
          li.querySelector('.cb').textContent = nowOn ? '✓' : '';
          if (nowOn) { CQ.sfx.check(); CQ.floatXP('+5 XP', e.clientX, e.clientY); CQ.toast('Sub-tugas selesai! +5 XP'); if (d.boss) CQ.sfx.hit(); }
          updateBossHP();
        };
        li.addEventListener('click', toggle);
        li.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      });

      function updateBossHP() {
        const checked = subs.filter((_, i) => rec.subtugas[i]).length;
        const hp = subs.length ? Math.round((subs.length - checked) / subs.length * 100) : 0;
        const bar = root.querySelector('.boss-hp .progress i');
        const label = root.querySelector('.boss-hp .hp-label b');
        const note = root.querySelector('.boss-hp p');
        const wrap = root.querySelector('.boss-hp');
        if (bar) bar.style.width = hp + '%';
        if (label) label.textContent = hp + '%';
        if (wrap) wrap.classList.toggle('dead', checked === subs.length && subs.length > 0);
        if (note) note.textContent = checked === subs.length && subs.length > 0
          ? 'BOSS LEMAH! Tinggal klik "Tandai Selesai" untuk BANISH! ⚔️'
          : `Sisa ${subs.length - checked} sub-tugas — centang untuk melemahkan boss.`;
      }

      /* ---------- Catatan autosave ---------- */
      const noteArea = root.querySelector('#note-area');
      const noteSaved = root.querySelector('#note-saved');
      let noteTimer = null;
      if (noteArea) {
        noteArea.addEventListener('input', () => {
          clearTimeout(noteTimer);
          noteTimer = setTimeout(() => {
            CQ.setNote(n, noteArea.value);
            if (noteSaved) { noteSaved.classList.add('show'); setTimeout(() => noteSaved.classList.remove('show'), 1500); }
          }, 600);
        });
      }

      /* ---------- Referensi custom ---------- */
      const btnAddRef = root.querySelector('#btn-addref');
      const refUrl = root.querySelector('#ref-url');
      if (btnAddRef && refUrl) {
        btnAddRef.addEventListener('click', () => {
          let url = refUrl.value.trim();
          if (!url) { CQ.toast('Isi URL dulu ya'); return; }
          if (!/^https?:\/\//.test(url)) url = 'https://' + url;
          const judul = url.replace(/^https?:\/\//, '').split('/')[0];
          CQ.addRef(n, judul, url);
          CQ.toast('Link referensi ditambahkan');
          CQ.router.render();
        });
      }
      root.querySelectorAll('[data-delref]').forEach(b => b.addEventListener('click', () => {
        const idx = +b.dataset.delref;
        const custom = CQ.getRefs(n);
        custom.splice(idx, 1);
        CQ.save();
        CQ.router.render();
      }));

      /* ---------- Copy / Try kode ---------- */
      root.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => {
        const cb = (d.contohKode || [])[+b.dataset.copy];
        if (cb) CQ.copyText(cb.kode, b);
      }));
      const btnCopyAll = root.querySelector('#btn-copy-all');
      if (btnCopyAll) btnCopyAll.addEventListener('click', () => {
        const all = (d.contohKode || []).map((c, i) => `/* Contoh ${i + 1}: ${c.bahasa} */\n${c.kode}`).join('\n\n');
        CQ.copyText(all, btnCopyAll);
      });
      root.querySelectorAll('[data-try]').forEach(b => b.addEventListener('click', () => {
        CQ.navigate('#/playground?d=' + n + '&c=' + b.dataset.try);
      }));

      /* ---------- Tandai selesai ---------- */
      const btnDone = root.querySelector('#btn-done');
      if (btnDone) btnDone.addEventListener('click', () => {
        const badgesBefore = new Set(CQ.badgesUnlocked());
        const res = CQ.completeDay(n);
        CQ.sfx.daydone();
        CQ.confetti();
        // deteksi lencana baru
        const newBadges = CQ.BADGES.filter(b => !badgesBefore.has(b.id) && CQ.badgesUnlocked().includes(b.id));
        newBadges.forEach((b, i) => setTimeout(() => CQ.fxOverlay('LENCANA BARU!', `${b.ikon} ${b.nama}`, 2000), 900 + i * 2200));
        if (res.events.includes('boss')) {
          setTimeout(() => CQ.fxOverlay('BOSS CLEARED!', `Proyek "${d.judul}" selesai! +${res.gained} XP`, 2600), 400);
          CQ.sfx.boss();
        } else if (res.gained > 0) {
          CQ.toast(`Misi selesai! +${res.gained} XP 🎉`);
        }
        const prevLv = CQ.levelInfo().lv;
        setTimeout(() => {
          const nowLv = CQ.levelInfo().lv;
          if (nowLv > prevLv) {
            CQ.fxOverlay('LEVEL UP!', `Level ${nowLv}: ${CQ.levelInfo().name}`, 2600);
            CQ.sfx.levelup();
          }
          CQ.router.render();
        }, 600);
      });

      /* ---------- Mode fokus ---------- */
      const focusBar = root.querySelector('#focus-bar');
      const btnFocus = root.querySelector('#btn-focus');
      const exitFocus = root.querySelector('#btn-exit-focus');
      const applyFocus = on => {
        document.body.classList.toggle('focus-mode', on);
        if (focusBar) focusBar.style.display = on ? 'flex' : 'none';
        CQ.state.focusMode = on; CQ.save();
      };
      if (btnFocus) btnFocus.addEventListener('click', () => { applyFocus(true); CQ.sfx.select(); });
      if (exitFocus) exitFocus.addEventListener('click', () => { applyFocus(false); CQ.sfx.select(); });
      if (CQ.state.focusMode) applyFocus(true);

      /* ---------- Timer ---------- */
      const totalMin = CQ.state.timerMinutes || 45;
      let remainSec = totalMin * 60;
      let timerInt = null;
      const timerLabel = root.querySelector('#timer-label');
      const timerBar = root.querySelector('#timer-bar');
      const btnTimer = root.querySelector('#btn-timer');
      const btnReset = root.querySelector('#btn-timer-reset');

      const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
      const drawTimer = () => {
        if (timerLabel) timerLabel.textContent = fmt(remainSec) + ' tersisa';
        if (timerBar) timerBar.style.width = Math.round(remainSec / (totalMin * 60) * 100) + '%';
        const ft = root.querySelector('#ftimer');
        const fe = root.querySelector('#fenergy');
        if (ft) ft.textContent = fmt(remainSec);
        if (fe) fe.style.width = Math.round(remainSec / (totalMin * 60) * 100) + '%';
      };
      const stopTimer = () => { clearInterval(timerInt); timerInt = null; if (btnTimer) btnTimer.textContent = '▶ Mulai'; };
      const startTimer = () => {
        if (timerInt) { stopTimer(); return; }
        timerInt = setInterval(() => {
          remainSec--;
          drawTimer();
          if (remainSec <= 300 && remainSec > 0 && remainSec % 30 === 0) CQ.toast('💤 Waktunya istirahat sebentar!', 3000);
          if (remainSec <= 0) {
            stopTimer();
            remainSec = 0; drawTimer();
            if (!rec.timerBonusAwarded) {
              rec.timerBonus = true;
              if (CQ.isDone(n)) { CQ.state.xp += CQ.XP.TIMER; rec.timerBonusAwarded = true; CQ.save(); }
              else { rec.timerBonus = true; CQ.save(); }
            }
            CQ.toast('⏰ Waktu habis! Sesi belajar selesai.');
            CQ.sfx.check();
          }
        }, 1000);
        if (btnTimer) btnTimer.textContent = '⏸ Jeda';
      };
      if (btnTimer) btnTimer.addEventListener('click', startTimer);
      if (btnReset) btnReset.addEventListener('click', () => { stopTimer(); remainSec = totalMin * 60; drawTimer(); });
      drawTimer();

      /* ---------- Timer menit buttons ---------- */
      root.querySelectorAll('[data-timer]').forEach(b => b.addEventListener('click', () => {
        CQ.state.timerMinutes = +b.dataset.timer; CQ.save();
        root.querySelectorAll('[data-timer]').forEach(x => x.classList.toggle('on', x === b));
        stopTimer(); remainSec = CQ.state.timerMinutes * 60; drawTimer();
      }));

      /* ---------- TOC scroll spy sederhana ---------- */
      root.querySelectorAll('[data-toc]').forEach(a => a.addEventListener('click', e => {
        e.preventDefault();
        const target = a.dataset.toc;
        const el = target === 'tujuan'
          ? root.querySelector('.prose h2')
          : document.getElementById('materi-' + target) || root.querySelector(`#step-content [data-pane], #all-content`);
        // fallback: scroll ke section terkait
        const paneIdx = { teori: 0, contoh: 0, latihan: 2, checklist: 2, catatan: 3, referensi: -1 }[target];
        if (paneIdx >= 0) {
          const pane = root.querySelector(`[data-pane="${paneIdx}"]`);
          if (pane && pane.hidden) showStep(paneIdx);
        }
        window.scrollTo({ top: (root.querySelector('#step-content') || root).offsetTop - 80, behavior: 'smooth' });
      }));

      /* ---------- Salin perintah terminal ---------- */
      root.querySelectorAll('[data-copy-terms]').forEach(b => b.addEventListener('click', () => {
        const pre = b.closest('.codeblock').querySelector('code');
        if (pre) CQ.copyText(pre.textContent, b);
      }));

      /* ---------- Embedded playground ---------- */
      initEmbed(root, n);
    },
  };

  function initEmbed(root, n) {
    const embed = root.querySelector('#pg-embed');
    if (!embed || !CQ.PG) return;
    const st = CQ.PG.starterForDay(n);
    const mode = st.mode === 'js' || st.mode === 'react' ? st.mode : 'html';
    const pgid = 'pg-d' + n;
    const draftKey = 'd' + n;
    const draft = CQ.PG.loadDraft(draftKey);

    const edHtml = root.querySelector('#pge-html');
    const edCss = root.querySelector('#pge-css');
    const edJs = root.querySelector('#pge-js');
    const frame = root.querySelector('#pge-frame');
    const consoleEl = root.querySelector('#pge-console');
    const tabsEl = root.querySelector('#pge-tabs');

    const vals = draft
      ? { html: draft.html, css: draft.css, js: draft.js }
      : { html: st.html, css: st.css, js: st.js };
    edHtml.value = vals.html || '';
    edCss.value = vals.css || '';
    edJs.value = vals.js || '';

    const editors = {};
    const panes = {
      html: root.querySelector('#pge-html-pane'),
      css: root.querySelector('#pge-css-pane'),
      js: root.querySelector('#pge-js-pane'),
    };
    function syncPanes() {
      if (mode !== 'html') {
        if (tabsEl) tabsEl.style.display = 'none';
        Object.values(panes).forEach(p => p.hidden = true);
        panes.js.hidden = false;
        edJs.setAttribute('aria-label', mode === 'react' ? 'Editor React JSX' : 'Editor JavaScript');
      } else if (tabsEl) {
        tabsEl.style.display = '';
        const active = tabsEl.querySelector('.pg-tab.on');
        Object.entries(panes).forEach(([k, p]) => { p.hidden = k !== (active ? active.dataset.tab : 'html'); });
      }
      Object.values(editors).forEach(e => { try { e.refresh && e.refresh(); } catch (err) {} });
    }

    function run() {
      const doc = CQ.PG.buildDoc(
        editors.html ? editors.html.getValue() : edHtml.value,
        editors.css ? editors.css.getValue() : edCss.value,
        editors.js ? editors.js.getValue() : edJs.value,
        mode, pgid
      );
      frame.srcdoc = doc;
    }

    let dTimer = null;
    function queueSave() {
      clearTimeout(dTimer);
      dTimer = setTimeout(() => {
        CQ.PG.saveDraft(draftKey, {
          html: editors.html ? editors.html.getValue() : edHtml.value,
          css: editors.css ? editors.css.getValue() : edCss.value,
          js: editors.js ? editors.js.getValue() : edJs.value,
        });
        CQ.PG.persistDrafts();
        run();
      }, 800);
    }

    CQ.PG.registerConsole(pgid, consoleEl);

    CQ.PG.loadCM(() => {
      editors.html = CQ.PG.makeEditor(edHtml, 'htmlmixed', { height: '300px' });
      editors.css = CQ.PG.makeEditor(edCss, 'css', { height: '300px' });
      editors.js = CQ.PG.makeEditor(edJs, 'javascript', { height: '300px' });
      [edHtml, edCss, edJs].forEach(ta => ta.style.display = 'none');
      Object.values(editors).forEach(e => {
        if (e.cm) e.cm.on('change', queueSave);
      });
      syncPanes();
    });
    [edHtml, edCss, edJs].forEach(ed => ed.addEventListener('input', queueSave));
    const tryHook = () => {
      if (editors.html && editors.html.cm) {
        Object.values(editors).forEach(e => { if (e.cm) e.cm.on('change', queueSave); });
      } else setTimeout(tryHook, 300);
    };
    setTimeout(tryHook, 400);

    if (tabsEl) tabsEl.querySelectorAll('.pg-tab').forEach(b => b.addEventListener('click', () => {
      tabsEl.querySelectorAll('.pg-tab').forEach(x => x.classList.toggle('on', x === b));
      syncPanes();
    }));

    syncPanes();
    run();
  }
})();
