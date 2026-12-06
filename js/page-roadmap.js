/* ============================================================
   page-roadmap.js — peta level + tampilan daftar dengan filter
   ============================================================ */
(function () {
  const CQ = window.CQ;

  const JENIS_TAB = [
    ['semua', 'Semua'], ['frontend', 'Frontend'], ['backend', 'Backend'], ['fullstack', 'Full Stack'], ['proyek', 'Proyek'],
  ];

  function jenisOf(d) {
    if (d.boss || d.jenis === 'proyek') return 'proyek';
    if (d.fase <= 7) return 'frontend';
    if (d.fase >= 10 && d.fase <= 14) return 'backend';
    if (d.fase >= 15) return 'fullstack';
    return 'frontend';
  }

  function mapView() {
    const days = CQ.allDays();
    let html = '<div class="map-wrap"><div class="map-path"><div class="map-worlds">';
    for (let f = 1; f <= 16; f++) {
      const info = window.FASE_INFO[f];
      const fd = days.filter(d => d.fase === f);
      const fdDone = fd.filter(d => CQ.isDone(d.hari)).length;
      const allDone = fdDone === fd.length;
      const anyStarted = fd.some(d => CQ.isDone(d.hari) || d.hari === CQ.currentDayNum());
      html += `
      <div class="map-world ${allDone ? '' : anyStarted ? '' : 'locked'}">
        <div class="map-world-head">
          <div class="wicon">${info.ikon}</div>
          <div><h4>World ${String(f).padStart(2, '0')}</h4><div style="font-size:.68rem;color:var(--teks-2)">${info.nama}</div></div>
          <span class="wstatus">${fdDone}/${fd.length}</span>
        </div>
        <div class="map-nodes">
          ${fd.map(d => {
            const done = CQ.isDone(d.hari);
            const libur = CQ.isLibur(d.hari);
            const cur = d.hari === CQ.currentDayNum();
            const nodeCls = done ? 'done' : cur ? 'current' : libur ? 'libur' : '';
            const extra = d.boss ? ' proyek' : '';
            const tip = `Hari ${d.hari}: ${d.judul}${libur ? ' (libur)' : ''}`;
            return `<a class="node${extra} ${nodeCls}" href="#/hari/${d.hari}" title="${CQ.esc(tip)}">${d.hari}</a>`;
          }).join('')}
        </div>
      </div>`;
    }
    html += `</div></div></div>
    <div class="map-legend">
      <span><span class="sw" style="background:#B9BEC6"></span>Terkunci</span>
      <span><span class="sw" style="background:#FFC20E"></span>Sedang</span>
      <span><span class="sw" style="background:#2EC866"></span>Selesai</span>
      <span><span class="sw" style="background:#6E0B10"></span>Proyek/Boss</span>
      <span><span class="sw" style="background:#4DA3FF"></span>Libur</span>
    </div>`;
    return html;
  }

  function listView(fase, tab, q, status) {
    let days = CQ.allDays();
    if (fase !== 'semua') days = days.filter(d => d.fase === +fase);
    if (tab !== 'semua') days = days.filter(d => jenisOf(d) === tab);
    if (status === 'selesai') days = days.filter(d => CQ.isDone(d.hari));
    if (status === 'belum') days = days.filter(d => !CQ.isDone(d.hari));
    if (q) {
      const s = q.toLowerCase();
      days = days.filter(d => (d.judul + ' ' + (d.tujuan || '') + ' ' + d.hari).toLowerCase().includes(s));
    }

    if (!days.length) {
      return `<div class="empty-state"><span class="em-icon">🔍</span><h3>Tidak ada hari yang cocok</h3><p>Coba ubah filter atau kata kunci pencarian.</p></div>`;
    }

    return `<div class="grid-3">${days.map(d => {
      const info = window.FASE_INFO[d.fase];
      const done = CQ.isDone(d.hari);
      const pts = (d.subTugas || []).slice(0, 3).map(t => `<li>${CQ.esc(t)}</li>`).join('');
      return `
      <article class="card day-card card-hover">
        <div class="day-card-head">
          <span class="dnum">HARI ${String(d.hari).padStart(3, '0')}</span>
          <span>${info.ikon} ${info.nama}</span>
          <span class="dbadge">${d.durasiMenit || 45} mnt</span>
        </div>
        <div class="day-card-body">
          ${d.boss ? '<span class="badge-proyek">👹 BOSS PROYEK</span>' : ''}
          <h4>${CQ.esc(d.judul)}</h4>
          ${pts ? `<ul class="point-list">${pts}</ul>` : ''}
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${CQ.statusBadge(done ? 'selesai' : CQ.dayStatus(d.hari))}
            <span class="badge">+${CQ.xpDay(d)} XP</span>
            <span class="badge">${d.jenis}</span>
          </div>
        </div>
        <div class="day-card-foot">
          <a class="btn btn-primary btn-sm" href="#/hari/${d.hari}">${done ? 'Ulangi' : 'Buka Materi'}</a>
        </div>
      </article>`;
    }).join('')}</div>`;
  }

  let viewMode = 'peta';
  let tab = 'semua', fase = 'semua', status = 'semua', q = '';

  window.PageRoadmap = {
    title: 'Roadmap',
    render(args, params) {
      if (params && params.fase) { fase = String(params.fase); viewMode = 'daftar'; }
      const faseOpts = ['<option value="semua">Semua fase</option>']
        .concat(Array.from({ length: 16 }, (_, i) => {
          const f = i + 1;
          return `<option value="${f}" ${fase === String(f) ? 'selected' : ''}>World ${String(f).padStart(2, '0')} — ${window.FASE_INFO[f].nama}</option>`;
        })).join('');

      return `
<div class="container section" style="padding-top:30px">
  <div class="page-head">
    <h1>Peta Petualangan</h1>
    <p class="sub">16 dunia, 180 hari. Klik node untuk membuka materi hari itu.</p>
  </div>

  <div class="filter-bar">
    <div class="mode-toggle" role="tablist">
      <button class="${viewMode === 'peta' ? 'on' : ''}" data-view="peta">🗺️ Tampilan Peta</button>
      <button class="${viewMode === 'daftar' ? 'on' : ''}" data-view="daftar">📋 Tampilan Daftar</button>
    </div>
    <span style="flex:1"></span>
    <button class="btn btn-sm btn-outline" id="btn-token" title="Token Libur melindungi streak">🎫 Token Libur: ${CQ.tokensLeft()}</button>
  </div>

  <div id="roadmap-body">${viewMode === 'peta' ? mapView() : listControls() + listView(fase, tab, q, status)}</div>
</div>`;
    },

    mount(root) {
      const body = root.querySelector('#roadmap-body');
      const rerender = () => { body.innerHTML = viewMode === 'peta' ? mapView() : listControls() + listView(fase, tab, q, status); bindList(root); };

      root.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => {
        viewMode = b.dataset.view;
        root.querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x === b));
        rerender();
      }));

      const tok = root.querySelector('#btn-token');
      if (tok) tok.addEventListener('click', () => {
        if (CQ.tokensLeft() <= 0) { CQ.toast('Token libur sudah habis minggu ini'); return; }
        CQ.useToken();
        CQ.toast('Token libur dipakai — streak aman! 🎫');
        tok.textContent = `🎫 Token Libur: ${CQ.tokensLeft()}`;
      });

      bindList(root);
    },
  };

  function listControls() {
    return `
    <div class="filter-bar" style="margin-bottom:16px">
      <div class="tabs">
        ${JENIS_TAB.map(([k, l]) => `<button class="tab-btn ${tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}
      </div>
    </div>
    <div class="filter-bar">
      <input type="search" id="rq" placeholder="🔍 Cari hari / topik..." value="${CQ.esc(q)}" aria-label="Cari hari">
      <select id="rfase" aria-label="Filter fase">${faseOpts()}</select>
      <select id="rstatus" aria-label="Filter status">
        <option value="semua" ${status === 'semua' ? 'selected' : ''}>Semua status</option>
        <option value="selesai" ${status === 'selesai' ? 'selected' : ''}>Selesai</option>
        <option value="belum" ${status === 'belum' ? 'selected' : ''}>Belum selesai</option>
      </select>
    </div>`;
  }

  function faseOpts() {
    return ['<option value="semua">Semua fase</option>']
      .concat(Array.from({ length: 16 }, (_, i) => {
        const f = i + 1;
        return `<option value="${f}" ${fase === String(f) ? 'selected' : ''}>World ${String(f).padStart(2, '0')} — ${window.FASE_INFO[f].nama}</option>`;
      })).join('');
  }

  function bindList(root) {
    root.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
      tab = b.dataset.tab;
      root.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === b));
      refresh();
    }));
    const rq = root.querySelector('#rq');
    if (rq) rq.addEventListener('input', e => { q = e.target.value; refresh(); });
    const rf = root.querySelector('#rfase');
    if (rf) rf.addEventListener('change', e => { fase = e.target.value; refresh(); });
    const rs = root.querySelector('#rstatus');
    if (rs) rs.addEventListener('change', e => { status = e.target.value; refresh(); });
  }

  function refresh() {
    const body = document.querySelector('#roadmap-body');
    if (!body) return;
    body.innerHTML = listControls() + listView(fase, tab, q, status);
    bindList(document);
    // pertahankan fokus/search
    const rq = document.querySelector('#rq');
    if (rq && document.activeElement !== rq) rq.focus();
  }
})();
