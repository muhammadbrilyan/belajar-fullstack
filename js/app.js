/* ============================================================
   app.js — boot: tema, router, event global
   ============================================================ */
(function () {
  const CQ = window.CQ;

  // Terapkan tema & preferensi
  if (CQ.applyTheme) CQ.applyTheme();
  document.body.classList.toggle('anim-off', !CQ.state.animations);
  if (CQ.state.textSize === 1) document.body.classList.add('text-lg');
  if (CQ.state.textSize === 2) document.body.classList.add('text-xl');

  // Dengarkan perubahan tema sistem saat mode auto
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (CQ.state.theme === 'auto' && CQ.applyTheme) CQ.applyTheme();
  });

  // Tombol tema di navbar: putar auto → light → dark
  const btnTheme = document.getElementById('btn-theme');
  const themeIcon = t => (t === 'dark' ? '🌙' : t === 'light' ? '☀' : '◐');
  if (btnTheme) {
    btnTheme.textContent = themeIcon(CQ.state.theme);
    btnTheme.addEventListener('click', () => {
      const order = ['auto', 'light', 'dark'];
      const next = order[(order.indexOf(CQ.state.theme) + 1) % order.length];
      CQ.state.theme = next;
      CQ.save();
      CQ.applyTheme();
      btnTheme.textContent = themeIcon(next);
      CQ.toast(next === 'auto' ? 'Tema: ikut sistem' : next === 'light' ? 'Tema terang' : 'Tema gelap');
    });
  }

  const btnSettings = document.getElementById('btn-settings');
  if (btnSettings) btnSettings.addEventListener('click', () => window.PageSettings.open());
  const btnPalette = document.getElementById('btn-palette');
  if (btnPalette) btnPalette.addEventListener('click', () => window.CQ.palette && CQ.palette.open());

  // Shortcut "/" untuk fokus pencarian + tombol palette via Ctrl+K
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') return; // ditangani palette.js
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      if (CQ.currentRoute && CQ.currentRoute() === 'roadmap') {
        const q = document.querySelector('#rq, #note-q, input[type="search"]');
        if (q) q.focus();
      } else {
        CQ.navigate('#/roadmap');
        setTimeout(() => { const q = document.querySelector('#rq'); if (q) q.focus(); }, 300);
      }
    }
  });

  // Data sanity check
  const days = CQ.allDays();
  if (days.length !== 180) {
    console.warn(`[Code Quest] Ditemukan ${days.length} hari (diharapkan 180). Periksa folder data/.`);
  }
})();
