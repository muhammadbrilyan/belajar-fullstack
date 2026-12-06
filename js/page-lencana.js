/* ============================================================
   page-lencana.js — koleksi lencana
   ============================================================ */
(function () {
  const CQ = window.CQ;

  window.PageLencana = {
    title: 'Lencana',
    render() {
      const unlocked = new Set(CQ.badgesUnlocked());
      const got = unlocked.size;
      return `
<div class="container section" style="padding-top:30px">
  <div class="page-head">
    <h1>🏅 Lencana Pencapaian</h1>
    <p class="sub">Koleksi lencana petualanganmu. ${got}/${CQ.BADGES.length} terbuka.</p>
  </div>
  <div class="progress lg" style="margin-bottom:24px"><i style="width:${Math.round(got / CQ.BADGES.length * 100)}%"></i></div>
  <div class="badge-grid">
    ${CQ.BADGES.map(b => {
      const un = unlocked.has(b.id);
      return `<article class="badge-item ${un ? 'unlocked' : 'locked'}">
        <div class="b-icon">${un ? b.ikon : '❓'}</div>
        <h4>${CQ.esc(b.nama)}</h4>
        <p>${CQ.esc(b.deskripsi)}</p>
        ${un ? '<span class="badge selesai">TERBUKA</span>' : '<span class="badge">Terkunci</span>'}
      </article>`;
    }).join('')}
  </div>
</div>`;
    },
  };
})();
