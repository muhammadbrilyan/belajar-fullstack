/* ============================================================
   router.js — hash routing + render halaman
   ============================================================ */
(function () {
  const CQ = (window.CQ = window.CQ || {});

  const routes = {
    'beranda':   () => window.PageBeranda,
    'dashboard': () => window.PageDashboard,
    'roadmap':   () => window.PageRoadmap,
    'hari':      (params) => ({ ...window.PageHari, params }),
    'playground':() => window.PagePlayground,
    'catatan':   () => window.PageCatatan,
    'lencana':   () => window.PageLencana,
  };

  function parseHash() {
    const h = (location.hash || '#/beranda').replace(/^#\/?/, '');
    const [path, query] = h.split('?');
    const seg = path.split('/').filter(Boolean);
    const params = {};
    if (query) query.split('&').forEach(kv => {
      const [k, v] = kv.split('='); params[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
    return { name: seg[0] || 'beranda', args: seg.slice(1), params };
  }

  function setActiveNav(name) {
    document.querySelectorAll('.nav-menu a').forEach(a => {
      a.classList.toggle('active', a.dataset.route === name);
    });
  }

  function updateNavChip() {
    const chip = document.getElementById('nav-chip');
    if (!chip) return;
    const xp = CQ.xpInfo();
    chip.textContent = `Lv${xp.lv} ${xp.name} · ${xp.xp} XP · Hari ${CQ.currentDayNum()}`;
    chip.title = `Level ${xp.lv} ${xp.name} — ${xp.xp} XP (level berikutnya: ${xp.nextName})`;
  }

  function render() {
    const { name, args, params } = parseHash();
    const app = document.getElementById('app');
    const page = routes[name] ? routes[name](args, params) : window.PageBeranda;

    if (!page || !page.render) {
      app.innerHTML = '<div class="container section"><div class="empty-state"><span class="em-icon">🧭</span><h3>Halaman tidak ditemukan</h3><p>Sepertinya kamu tersesat. Ayo kembali ke beranda!</p><a class="btn btn-primary" href="#/beranda">Ke Beranda</a></div></div>';
      return;
    }

    setActiveNav(name);
    document.title = (page.title ? page.title + ' · ' : '') + 'Code Quest: 180 Hari Full Stack';
    app.innerHTML = page.render(args, params) || '';
    if (page.mount) page.mount(app, args, params);
    CQ.highlightAll(app);
    updateNavChip();

    // scroll: pulihkan posisi terakhir jika ada, selain itu ke atas
    requestAnimationFrame(() => {
      const saved = CQ.savedScroll(location.hash);
      if (saved > 0 && name !== 'beranda') window.scrollTo(0, saved);
      else window.scrollTo(0, 0);
    });
  }

  /* Simpan posisi scroll sebelum pindah halaman */
  let scrollTimer = null;
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => CQ.rememberRoute(location.hash, window.scrollY), 400);
  }, { passive: true });

  window.addEventListener('hashchange', render);

  CQ.navigate = h => { location.hash = h; };
  CQ.currentRoute = () => parseHash().name;

  /* Shortcut keyboard global */
  document.addEventListener('keydown', e => {
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
    if (typing) return;
    if (e.key === 'Escape') { window.PageSettings && PageSettings.close(); return; }
    const route = parseHash();
    // N/P: hari berikutnya/sebelumnya di halaman materi
    if (route.name === 'hari' && (e.key === 'n' || e.key === 'N' || e.key === 'p' || e.key === 'P')) {
      const n = parseInt(route.args[0], 10);
      const target = e.key.toLowerCase() === 'n' ? n + 1 : n - 1;
      if (target >= 1 && target <= CQ.dayCount()) { e.preventDefault(); CQ.navigate('#/hari/' + target); }
    }
    // T: toggle fokus
    if ((e.key === 't' || e.key === 'T') && route.name === 'hari') {
      e.preventDefault();
      document.body.classList.toggle('focus-mode');
      CQ.state.focusMode = document.body.classList.contains('focus-mode');
      CQ.save();
      CQ.toast(CQ.state.focusMode ? 'Mode fokus aktif' : 'Mode fokus nonaktif');
    }
  });

  /* Hamburger mobile */
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn-hamburger');
    const menu = document.getElementById('nav-menu');
    if (btn && menu) btn.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? '✕' : '☰';
    });
    menu && menu.addEventListener('click', e => {
      if (e.target.tagName === 'A') { menu.classList.remove('open'); btn.textContent = '☰'; }
    });
  });

  CQ.router = { render, parseHash };
  window.addEventListener('hashchange', () => {});
  // render pertama
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else render();
})();
