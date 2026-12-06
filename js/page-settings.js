/* ============================================================
   page-settings.js — modal pengaturan: tema, teks, suara,
   animasi, timer, export/import, reset
   ============================================================ */
(function () {
  const CQ = window.CQ;

  function applyTheme() {
    const t = CQ.state.theme || 'auto';
    document.documentElement.dataset.theme = t;
    // sesuaikan highlight.js theme
    const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    const hlDark = document.getElementById('hljs-dark');
    const hlLight = document.getElementById('hljs-light');
    if (hlDark) hlDark.disabled = !dark;
    if (hlLight) hlLight.disabled = dark;
  }
  CQ.applyTheme = applyTheme;

  function applyPrefs() {
    document.body.classList.toggle('anim-off', !CQ.state.animations);
    document.body.classList.remove('text-lg', 'text-xl');
    if (CQ.state.textSize === 1) document.body.classList.add('text-lg');
    if (CQ.state.textSize === 2) document.body.classList.add('text-xl');
  }

  function open() {
    close();
    const s = CQ.state;
    const ov = document.createElement('div');
    ov.className = 'modal-overlay';
    ov.id = 'settings-modal';
    ov.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="Pengaturan">
      <div class="modal-head">
        <h3>⚙ PENGATURAN</h3>
        <button class="modal-close" id="set-close" aria-label="Tutup">✕</button>
      </div>
      <div class="modal-body">
        <div class="set-row">
          <label>Tema<span class="hint">Mode warna tampilan</span></label>
          <select id="set-theme">
            <option value="auto" ${s.theme === 'auto' ? 'selected' : ''}>Mengikuti sistem</option>
            <option value="light" ${s.theme === 'light' ? 'selected' : ''}>Terang</option>
            <option value="dark" ${s.theme === 'dark' ? 'selected' : ''}>Gelap</option>
          </select>
        </div>
        <div class="set-row">
          <label>Ukuran Teks<span class="hint">Untuk kenyamanan membaca</span></label>
          <div style="display:flex;gap:6px">
            <button class="tab-btn ${s.textSize === 0 ? 'on' : ''}" data-ts="0">A</button>
            <button class="tab-btn ${s.textSize === 1 ? 'on' : ''}" data-ts="1">A+</button>
            <button class="tab-btn ${s.textSize === 2 ? 'on' : ''}" data-ts="2">A++</button>
          </div>
        </div>
        <div class="set-row">
          <label>Suara 8-bit<span class="hint">Efek klik, XP, level up (default mati)</span></label>
          <button class="toggle ${s.sound ? 'on' : ''}" id="set-sound" role="switch" aria-checked="${s.sound}"></button>
        </div>
        <div class="set-row">
          <label>Animasi & Confetti<span class="hint">Matikan untuk perangkat lambat</span></label>
          <button class="toggle ${s.animations ? 'on' : ''}" id="set-anim" role="switch" aria-checked="${s.animations}"></button>
        </div>
        <div class="set-row">
          <label>Durasi Timer Default<span class="hint">Menit per sesi belajar</span></label>
          <select id="set-timer">
            ${[30, 45, 60].map(m => `<option value="${m}" ${s.timerMinutes === m ? 'selected' : ''}>${m} menit</option>`).join('')}
          </select>
        </div>
        <div class="set-row">
          <label>Data Progres<span class="hint">XP, catatan, snippet, lencana — tersimpan di browser ini</span></label>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-sm btn-outline" id="set-export">⬇ Export JSON</button>
            <button class="btn btn-sm btn-outline" id="set-import">⬆ Import JSON</button>
            <input type="file" id="set-import-file" accept=".json,application/json" hidden>
          </div>
        </div>
        <div class="set-row">
          <label>Sinkronkan XP<span class="hint">Hitung ulang total XP dari data hari (berguna setelah import)</span></label>
          <button class="btn btn-sm btn-outline" id="set-xp-sync">↻ Hitung Ulang</button>
        </div>
        <div class="danger-zone">
          <h4>⚠ Zona Berbahaya</h4>
          <p style="font-size:.82rem;color:var(--teks-2);margin:0 0 10px">Reset semua progres, catatan, dan snippet. Tindakan ini tidak bisa dibatalkan — export dulu kalau perlu!</p>
          <button class="btn btn-sm btn-outline" id="set-reset" style="color:var(--merah);border-color:var(--merah)">Reset Semua Data</button>
          <div class="confirm-box" id="reset-confirm">
            <p><b>Yakin?</b> Semua progres 180 hari akan dihapus permanen.</p>
            <div style="display:flex;gap:8px;margin-top:8px">
              <button class="btn btn-sm btn-primary" id="reset-yes">Ya, hapus semua</button>
              <button class="btn btn-sm btn-outline" id="reset-no">Batal</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
    document.getElementById('overlay-root').appendChild(ov);

    const save = () => { CQ.save(); CQ.router.render(); updateChip(); };
    const updateChip = () => {
      const chip = document.getElementById('nav-chip');
      if (chip) {
        const xp = CQ.xpInfo();
        chip.textContent = `Lv${xp.lv} ${xp.name} · ${xp.xp} XP · Hari ${CQ.currentDayNum()}`;
      }
    };

    ov.querySelector('#set-close').addEventListener('click', close);
    ov.addEventListener('click', e => { if (e.target === ov) close(); });

    ov.querySelector('#set-theme').addEventListener('change', e => { s.theme = e.target.value; applyTheme(); save(); });
    ov.querySelectorAll('[data-ts]').forEach(b => b.addEventListener('click', () => {
      s.textSize = +b.dataset.ts; applyPrefs(); save();
      ov.querySelectorAll('[data-ts]').forEach(x => x.classList.toggle('on', x === b));
    }));
    const soundT = ov.querySelector('#set-sound');
    soundT.addEventListener('click', () => { s.sound = !s.sound; soundT.classList.toggle('on', s.sound); soundT.setAttribute('aria-checked', s.sound); if (s.sound) CQ.sfx.click(); CQ.save(); });
    const animT = ov.querySelector('#set-anim');
    animT.addEventListener('click', () => { s.animations = !s.animations; animT.classList.toggle('on', s.animations); animT.setAttribute('aria-checked', s.animations); applyPrefs(); CQ.save(); });
    ov.querySelector('#set-timer').addEventListener('change', e => { s.timerMinutes = +e.target.value; CQ.save(); CQ.toast('Durasi timer diubah'); });

    ov.querySelector('#set-export').addEventListener('click', () => {
      const blob = new Blob([CQ.exportData()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'codequest-backup.json';
      a.click();
      URL.revokeObjectURL(a.href);
      CQ.toast('Data diexport! Simpan file JSON-nya baik-baik.');
    });
    ov.querySelector('#set-import').addEventListener('click', () => ov.querySelector('#set-import-file').click());
    ov.querySelector('#set-import-file').addEventListener('change', e => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          CQ.importData(r.result);
          applyTheme(); applyPrefs();
          CQ.toast('Data berhasil diimport! Memuat ulang...');
          setTimeout(() => location.reload(), 800);
        } catch (err) {
          CQ.toast('Import gagal: format file tidak valid');
        }
      };
      r.readAsText(f);
    });

    ov.querySelector('#set-xp-sync').addEventListener('click', () => {
      const audited = CQ.auditXP();
      s.xp = audited;
      CQ.save();
      CQ.toast(`XP disinkronkan: ${audited} XP`);
      updateChip();
    });

    const resetBox = ov.querySelector('#reset-confirm');
    ov.querySelector('#set-reset').addEventListener('click', () => resetBox.classList.add('show'));
    ov.querySelector('#reset-no').addEventListener('click', () => resetBox.classList.remove('show'));
    ov.querySelector('#reset-yes').addEventListener('click', () => {
      CQ.resetAll();
      applyTheme(); applyPrefs();
      CQ.toast('Semua data direset. Memulai petualangan baru...');
      setTimeout(() => location.reload(), 800);
    });
  }

  function close() {
    const m = document.getElementById('settings-modal');
    if (m) m.remove();
  }

  window.PageSettings = { open, close };
})();
