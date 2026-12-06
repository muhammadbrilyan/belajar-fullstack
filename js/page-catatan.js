/* ============================================================
   page-catatan.js — semua catatan & link referensi pribadi
   ============================================================ */
(function () {
  const CQ = window.CQ;

  function collect() {
    const items = [];
    Object.keys(CQ.state.notes).forEach(k => {
      const t = (CQ.state.notes[k] || '').trim();
      if (t) items.push({ type: 'note', hari: +k, text: t, date: CQ.state.days[k] && CQ.state.days[k].noteAt });
    });
    Object.keys(CQ.state.customRefs).forEach(k => {
      (CQ.state.customRefs[k] || []).forEach(r => items.push({ type: 'ref', hari: +k, judul: r.judul, url: r.url }));
    });
    return items.sort((a, b) => b.hari - a.hari);
  }

  window.PageCatatan = {
    title: 'Catatan',
    render() {
      const items = collect();
      return `
<div class="container section" style="padding-top:30px">
  <div class="page-head">
    <h1>📓 Catatan & Referensi</h1>
    <p class="sub">Semua catatan pribadimu dan link yang kamu tambahkan sendiri. ${items.length} item.</p>
  </div>
  <div class="filter-bar">
    <input type="search" id="note-q" placeholder="🔍 Cari catatan..." aria-label="Cari catatan">
    <select id="note-fase" aria-label="Filter fase">
      <option value="semua">Semua fase</option>
      ${Array.from({ length: 16 }, (_, i) => {
        const f = i + 1;
        return `<option value="${f}">World ${String(f).padStart(2, '0')} — ${window.FASE_INFO[f].nama}</option>`;
      }).join('')}
    </select>
    <select id="note-type" aria-label="Filter jenis">
      <option value="semua">Semua jenis</option>
      <option value="note">Catatan</option>
      <option value="ref">Link referensi</option>
    </select>
  </div>
  <div id="note-list">${itemsHTML(items)}</div>
</div>`;
    },

    mount(root) {
      let q = '', fase = 'semua', type = 'semua';
      const list = root.querySelector('#note-list');
      const refresh = () => {
        let items = collect();
        if (type !== 'semua') items = items.filter(i => i.type === type);
        if (fase !== 'semua') {
          const fd = CQ.allDays().filter(d => d.fase === +fase).map(d => d.hari);
          items = items.filter(i => fd.includes(i.hari));
        }
        if (q) {
          const s = q.toLowerCase();
          items = items.filter(i => (i.text || i.judul || '').toLowerCase().includes(s));
        }
        list.innerHTML = itemsHTML(items);
      };
      root.querySelector('#note-q').addEventListener('input', e => { q = e.target.value; refresh(); });
      root.querySelector('#note-fase').addEventListener('change', e => { fase = e.target.value; refresh(); });
      root.querySelector('#note-type').addEventListener('change', e => { type = e.target.value; refresh(); });
    },
  };

  function itemsHTML(items) {
    if (!items.length) {
      return `<div class="empty-state"><span class="em-icon">${CQ.mascot(90)}</span><h3>Belum ada catatan</h3><p>Yuk tulis satu! Buka materi hari ini dan isi kolom catatan — kamu dapat +${CQ.XP.NOTE} XP untuk catatan pertama.</p><a class="btn btn-primary" href="#/hari/${CQ.currentDayNum()}">Buka Materi Hari ${CQ.currentDayNum()}</a></div>`;
    }
    return `<div class="notes-grid">${items.map(it => {
      const d = CQ.day(it.hari);
      const faseInfo = d ? window.FASE_INFO[d.fase] : null;
      if (it.type === 'note') {
        return `<article class="note-card">
          <span class="nc-day">HARI ${it.hari}${faseInfo ? ' · ' + faseInfo.ikon + ' ' + faseInfo.nama : ''}</span>
          <div class="nc-text">${CQ.esc(it.text)}</div>
          <div class="nc-meta"><a href="#/hari/${it.hari}">Buka materi →</a></div>
        </article>`;
      }
      return `<article class="note-card" style="border-style:dashed">
        <span class="nc-day">🔗 LINK REF · HARI ${it.hari}</span>
        <div class="nc-text"><a href="${CQ.esc(it.url)}" target="_blank" rel="noopener">${CQ.esc(it.judul || it.url)}</a></div>
        <div class="nc-meta"><a href="#/hari/${it.hari}">Dari hari ${it.hari} →</a></div>
      </article>`;
    }).join('')}</div>`;
  }
})();
