/* ============================================================
   palette.js — command palette sederhana (Ctrl+K / tombol)
   Cari halaman & hari, navigasi cepat dengan keyboard
   ============================================================ */
(function () {
  const CQ = (window.CQ = window.CQ || {});

  const PAGES = [
    { label: 'Beranda', hint: 'Landing page', hash: '#/beranda', ikon: '🏠' },
    { label: 'Dashboard', hint: 'Progres & misi hari ini', hash: '#/dashboard', ikon: '📊' },
    { label: 'Roadmap', hint: 'Peta 180 hari', hash: '#/roadmap', ikon: '🗺️' },
    { label: 'Playground', hint: 'Editor kode', hash: '#/playground', ikon: '🛝' },
    { label: 'Catatan', hint: 'Catatan pribadi', hash: '#/catatan', ikon: '📓' },
    { label: 'Lencana', hint: 'Pencapaian', hash: '#/lencana', ikon: '🏅' },
    { label: 'Pengaturan', hint: 'Tema, suara, data', hash: '#/settings', ikon: '⚙️' },
  ];

  let el = null, input = null, listEl = null, items = [], sel = 0;

  function build() {
    el = document.createElement('div');
    el.className = 'palette-overlay';
    el.innerHTML = `
      <div class="palette" role="dialog" aria-modal="true" aria-label="Command palette">
        <div class="palette-input-wrap">
          <span>🔍</span>
          <input id="palette-input" type="text" placeholder="Ketik untuk mencari halaman atau hari..." autocomplete="off" aria-label="Cari">
          <kbd>ESC</kbd>
        </div>
        <div class="palette-list" id="palette-list" role="listbox"></div>
        <div class="palette-foot">
          <span><kbd>↑↓</kbd> navigasi</span><span><kbd>Enter</kbd> buka</span><span><kbd>Esc</kbd> tutup</span>
        </div>
      </div>`;
    document.body.appendChild(el);
    input = el.querySelector('#palette-input');
    listEl = el.querySelector('#palette-list');
    el.addEventListener('click', e => { if (e.target === el) close(); });
    input.addEventListener('input', render);
    input.addEventListener('keydown', onKey);
  }

  function gather(q) {
    q = (q || '').toLowerCase().trim();
    const res = [];
    PAGES.forEach(p => {
      if (!q || (p.label + ' ' + p.hint).toLowerCase().includes(q)) res.push({ ...p, type: 'page' });
    });
    if (q.length >= 1) {
      CQ.allDays().forEach(d => {
        const hay = `${d.hari} hari ${d.judul} ${d.fase} ${window.FASE_INFO[d.fase].nama}`.toLowerCase();
        if (hay.includes(q)) {
          res.push({
            type: 'day',
            label: `Hari ${d.hari}: ${d.judul}`,
            hint: `World ${String(d.fase).padStart(2, '0')} · ${window.FASE_INFO[d.fase].nama}`,
            hash: `#/hari/${d.hari}`,
            ikon: d.boss ? '👹' : CQ.isDone(d.hari) ? '✅' : '📄',
          });
        }
      });
      if (res.filter(r => r.type === 'day').length > 30) {
        // batasi hasil hari
      }
    } else {
      // tanpa query: tampilkan hari aktif + beberapa halaman
      const cur = CQ.currentDayNum();
      const cd = CQ.day(cur);
      res.unshift({ type: 'day', label: `Hari ${cur}: ${cd ? cd.judul : ''} (lanjut)`, hint: 'Hari aktifmu', hash: `#/hari/${cur}`, ikon: '▶️' });
    }
    return res.slice(0, 40);
  }

  function render() {
    items = gather(input.value);
    sel = 0;
    if (!items.length) {
      listEl.innerHTML = '<div class="palette-empty">Tidak ada hasil. Coba kata kunci lain.</div>';
      return;
    }
    listEl.innerHTML = items.map((it, i) => `
      <button class="palette-item ${i === sel ? 'sel' : ''}" data-i="${i}" role="option" aria-selected="${i === sel}">
        <span class="pi-ikon">${it.ikon}</span>
        <span class="pi-label">${CQ.esc(it.label)}</span>
        <span class="pi-hint">${CQ.esc(it.hint || '')}</span>
      </button>`).join('');
    listEl.querySelectorAll('.palette-item').forEach(b => {
      b.addEventListener('click', () => go(+b.dataset.i));
      b.addEventListener('mousemove', () => { sel = +b.dataset.i; highlight(); });
    });
  }

  function highlight() {
    listEl.querySelectorAll('.palette-item').forEach((b, i) => b.classList.toggle('sel', i === sel));
  }

  function onKey(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); highlight(); scrollSel(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); highlight(); scrollSel(); }
    else if (e.key === 'Enter') { e.preventDefault(); go(sel); }
  }
  function scrollSel() {
    const b = listEl.querySelector('.palette-item.sel');
    if (b) b.scrollIntoView({ block: 'nearest' });
  }

  function go(i) {
    const it = items[i];
    if (!it) return;
    close();
    if (it.hash === '#/settings') { window.PageSettings && PageSettings.open(); return; }
    CQ.navigate(it.hash);
  }

  function open() {
    if (!el) build();
    el.classList.add('open');
    input.value = '';
    render();
    setTimeout(() => input.focus(), 30);
  }
  function close() { if (el) el.classList.remove('open'); }
  function isOpen() { return el && el.classList.contains('open'); }

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      isOpen() ? close() : open();
    } else if (e.key === 'Escape' && isOpen()) {
      close();
    }
  });

  CQ.palette = { open, close, isOpen };
})();
