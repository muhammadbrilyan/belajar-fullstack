/* ============================================================
   page-beranda.js — landing page
   ============================================================ */
(function () {
  const CQ = window.CQ;

  const BOSSES = [
    { hari: 10,  nama: 'Portfolio HTML',        fase: 1 },
    { hari: 25,  nama: 'Responsive Website',    fase: 2 },
    { hari: 37,  nama: 'JS Mini App',           fase: 3 },
    { hari: 45,  nama: 'To-Do App',             fase: 4 },
    { hari: 65,  nama: 'Weather App',           fase: 6 },
    { hari: 70,  nama: 'Push ke GitHub',        fase: 7 },
    { hari: 100, nama: 'Blog App / Dashboard',  fase: 9 },
    { hari: 130, nama: 'REST API',              fase: 11 },
    { hari: 150, nama: 'CRUD App + Database',   fase: 13 },
    { hari: 170, nama: 'MERN App',              fase: 15 },
    { hari: 180, nama: 'Final Project Live',    fase: 16 },
  ];

  const WHY = [
    ['⏱️', 'Sesi 30-60 Menit', 'Materi dirancang ringkas — selesai satu hari tanpa begadang.'],
    ['📖', 'Materi + Contoh Kode', 'Setiap hari ada teori singkat dan kode yang bisa langsung dicoba.'],
    ['🛝', 'Playground Langsung', 'Tulis kode dan lihat hasilnya seketika, tanpa install apa pun.'],
    ['📓', 'Catatan Pribadi', 'Tulis refleksi harian — auto-save, bisa dicari kapan saja.'],
    ['✅', 'Checklist Progres', 'Sub-tugas per hari membuat progres terasa nyata.'],
    ['👹', 'Boss Proyek Tiap Fase', 'Setiap fase diakhiri proyek nyata — bukan cuma teori.'],
  ];

  const TIPS = [
    ['🔨', 'Belajar dengan Membangun', 'Setiap materi langsung dipraktikkan. Ngoding 80%, baca 20%.'],
    ['🧠', 'Fokus pada Logika', 'Di fase practice, yang penting cara berpikir — bukan hafalan syntax.'],
    ['📅', 'Konsisten 45 Menit', 'Lebih baik 45 menit tiap hari daripada 5 jam seminggu sekali.'],
  ];

  const FAQS = [
    ['Bagaimana cara memakai website ini?', 'Buka halaman Dashboard untuk melihat hari aktifmu, lalu klik "Buka Materi". Ikuti stepper: Baca → Coba → Latihan → Refleksi. Tandai selesai untuk dapat XP. Semua progres tersimpan otomatis di browser-mu (localStorage).'],
    ['Bagaimana jika aku terlewat beberapa hari?', 'Tidak apa-apa! Progres dihitung dari "Hari ke-N", bukan tanggal. Kamu cukup lanjut dari hari terakhir — sistem tidak menghukum. Kalau streak putus, ada "Token Libur" yang melindungimu.'],
    ['Bagaimana cara backup dataku?', 'Buka Pengaturan → Export Data → download file JSON. Simpan di tempat aman. Untuk restore, gunakan Import Data. Lakukan ini sesekali supaya progres tidak hilang kalau ganti browser/HP.'],
    ['Bisakah aku menambah atau mengganti materi?', 'Bisa! Semua konten ada di folder data/ sebagai file JavaScript. Tambahkan hari baru atau edit yang ada, refresh halaman — aplikasi otomatis membacanya tanpa mengubah kode.'],
    ['Bagaimana cara men-deploy website ini?', 'Website ini statis — upload foldernya ke GitHub Pages, Netlify, atau Vercel. Gratis, tanpa backend. Cukup drag & drop atau hubungkan repo GitHub.'],
  ];

  function worldCards() {
    const cards = [];
    for (let f = 1; f <= 16; f++) {
      const info = window.FASE_INFO[f];
      const days = CQ.allDays().filter(d => d.fase === f);
      const done = days.filter(d => CQ.isDone(d.hari)).length;
      const pct = days.length ? Math.round(done / days.length * 100) : 0;
      const first = days[0], last = days[days.length - 1];
      cards.push(`
      <article class="world-card">
        <div class="world-head">
          <div class="w-tag">WORLD ${String(f).padStart(2, '0')}</div>
          <h3>${info.ikon} ${CQ.esc(info.nama)}</h3>
        </div>
        <div class="world-body">
          <p class="px-label" style="color:var(--merah)">Hari ${first.hari}–${last.hari}</p>
          <p>${CQ.esc(info.ringkasan)}</p>
          <div class="progress"><i style="width:${pct}%"></i></div>
          <div class="progress-label"><span>${done}/${days.length} hari</span><span>${pct}%</span></div>
        </div>
        <div class="world-foot">
          <a class="btn btn-primary btn-sm btn-pixel" href="#/roadmap?fase=${f}">BUKA DUNIA</a>
        </div>
      </article>`);
    }
    return cards.join('');
  }

  function bossCards() {
    return BOSSES.map(b => {
      const d = CQ.day(b.hari);
      const done = CQ.isDone(b.hari);
      return `
      <article class="boss-card">
        <span class="boss-tag">HARI ${b.hari}</span>
        <div class="boss-body">
          <h4>${CQ.esc(b.nama)}</h4>
          <p class="boss-meta">Fase ${b.fase} · ${d ? CQ.esc(d.judul) : ''}</p>
          <div style="margin-top:8px"><span class="badge ${done ? 'selesai' : ''}">${done ? '✔ Selesai' : '○ Belum'}</span></div>
        </div>
      </article>`;
    }).join('');
  }

  window.PageBeranda = {
    title: 'Beranda',
    render() {
      const cur = CQ.currentDayNum();
      const total = CQ.dayCount();
      const done = CQ.allDays().filter(d => CQ.isDone(d.hari)).length;
      const pct = Math.round(done / total * 100);
      const hasProgress = done > 0;

      return `
<div class="hero">
  ${CQ.cloudSVG('c1', 120)}${CQ.cloudSVG('c2', 80)}
  <div class="pixel-pattern-dark"></div>
  <span class="coin-float" style="top:18%;left:8%;width:26px;height:26px;animation-duration:7s">${CQ.icon('coin').replace('px-icon', '')}</span>
  <span class="coin-float" style="top:64%;left:16%;width:18px;height:18px;animation-duration:9s;animation-delay:2s">${CQ.icon('coin').replace('px-icon', '')}</span>
  <span class="coin-float" style="top:30%;right:34%;width:20px;height:20px;animation-duration:8s;animation-delay:4s">${CQ.icon('coin').replace('px-icon', '')}</span>
  <span class="star-twinkle" style="position:absolute;top:14%;left:44%;width:18px;height:18px">${CQ.icon('star').replace('px-icon', '')}</span>
  <span class="star-twinkle" style="position:absolute;top:70%;right:10%;width:22px;height:22px;animation-delay:1.2s">${CQ.icon('star').replace('px-icon', '')}</span>
  <div class="container hero-inner">
    <div>
      <span class="hero-kicker">⚔ PETUALANGAN BELAJAR 180 HARI ⚔</span>
      <h1>CODE QUEST:<br><span class="hl">180 HARI</span> FULL STACK</h1>
      <p class="lead">Perjalananmu menjadi full stack developer, dikemas seperti game petualangan 8-bit. Satu hari, satu misi, satu langkah lebih dekat ke impian.</p>
      <div class="hero-cta">
        ${hasProgress
          ? `<a class="btn btn-kuning btn-pixel" href="#/hari/${cur}">LANJUTKAN HARI KE-${cur} →</a>`
          : `<a class="btn btn-kuning btn-pixel" href="#/hari/1">MULAI PETUALANGAN →</a>`}
        <a class="btn btn-ghost" href="#/dashboard">Buka Dashboard</a>
      </div>
      <div class="hero-stats">
        <div class="hero-stat">HARI SELESAI<b>${done}/${total}</b></div>
        <div class="hero-stat">PROGRES<b>${pct}%</b></div>
        <div class="hero-stat">XP TOTAL<b>${CQ.state.xp}</b></div>
        <div class="hero-stat">LEVEL<b>${CQ.levelInfo().lv} ${CQ.levelInfo().name}</b></div>
      </div>
      <p class="blink" style="font-family:var(--font-pixel2);font-size:.62rem;color:var(--kuning);margin-top:22px;letter-spacing:.15em">▶ PRESS START ◀</p>
    </div>
    <div class="hero-art">
      <div class="hero-mascot">${CQ.mascot(160)}</div>
      <div class="tech-row">
        ${['HTML','CSS','JS','Git','React','Node','Express','MongoDB'].map(t => `<span class="tech-chip">${t}</span>`).join('')}
      </div>
    </div>
  </div>
</div>

<section class="section krem pixel-pattern">
  <div class="container">
    <div class="section-head">
      <span class="px-label">PETA DUNIA</span>
      <h2>Dunia Petualangan</h2>
      <p>16 dunia, 180 hari. Setiap dunia adalah fase belajar baru — dari HTML dasar sampai deploy aplikasi live.</p>
    </div>
    <div class="world-grid">${worldCards()}</div>
  </div>
</section>

<section class="section dark pixel-pattern-dark">
  <div class="container">
    <div class="section-head">
      <span class="px-label">KEUNGGULAN</span>
      <h2>Kenapa Belajar Begini?</h2>
      <p>Didesain agar belajar terasa ringan, menyenangkan, dan bikin betah — tanpa begadang.</p>
    </div>
    <div class="why-grid">${WHY.map(w => `
      <div class="why-item">
        <div class="why-icon">${w[0]}</div>
        <div><h4>${w[1]}</h4><p>${w[2]}</p></div>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <span class="px-label">BOSS & MILESTONE</span>
      <h2>Proyek-Proyek Penting</h2>
      <p>Setiap fase diakhiri proyek nyata. Ini peta boss-boss yang akan kamu taklukkan.</p>
    </div>
    <div class="carousel">
      <button class="carousel-btn prev" data-car="boss" aria-label="Sebelumnya">‹</button>
      <div class="carousel-track" id="boss-track">${bossCards()}</div>
      <button class="carousel-btn next" data-car="boss" aria-label="Berikutnya">›</button>
      <div class="carousel-dots" id="boss-dots"></div>
    </div>
  </div>
</section>

<section class="section krem">
  <div class="container">
    <div class="section-head">
      <span class="px-label">TIPS</span>
      <h2>Tips Belajar</h2>
    </div>
    <div class="tip-grid">${TIPS.map(t => `
      <div class="card tip-card card-hover">
        <div class="tip-icon">${t[0]}</div>
        <h3>${t[1]}</h3>
        <p>${t[2]}</p>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <span class="px-label">FAQ</span>
      <h2>Pertanyaan Umum</h2>
    </div>
    <div class="faq-grid">${FAQS.map((f, i) => `
      <div class="faq-item ${i === 0 ? 'open' : ''}">
        <button class="faq-q" aria-expanded="${i === 0}">${CQ.esc(f[0])}<span class="chev">▾</span></button>
        <div class="faq-a">${f[1]}</div>
      </div>`).join('')}
    </div>
  </div>
</section>`;
    },

    mount(root) {
      root.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.faq-item');
          const open = item.classList.toggle('open');
          btn.setAttribute('aria-expanded', open);
        });
      });
      initCarousel(root, 'boss');
    },
  };

  function initCarousel(root, id) {
    const track = root.querySelector('#' + id + '-track');
    const dotsWrap = root.querySelector('#' + id + '-dots');
    if (!track || !dotsWrap) return;
    const items = track.children;
    const perView = () => innerWidth < 700 ? 1.2 : innerWidth < 1000 ? 2.2 : 3.4;
    const count = Math.max(1, Math.ceil(items.length / perView()));
    dotsWrap.innerHTML = Array.from({ length: count }, (_, i) => `<button data-i="${i}" aria-label="Slide ${i + 1}"></button>`).join('');
    const dots = dotsWrap.querySelectorAll('button');
    const update = () => {
      const idx = Math.round(track.scrollLeft / (track.scrollWidth / count));
      dots.forEach((d, i) => d.classList.toggle('on', i === Math.min(idx, count - 1)));
    };
    track.addEventListener('scroll', update, { passive: true });
    dots.forEach(d => d.addEventListener('click', () => {
      track.scrollTo({ left: track.scrollWidth / count * +d.dataset.i, behavior: 'smooth' });
    }));
    root.querySelectorAll(`[data-car="${id}"]`).forEach(b => {
      b.addEventListener('click', () => {
        const dir = b.classList.contains('prev') ? -1 : 1;
        track.scrollBy({ left: dir * track.clientWidth * .8, behavior: 'smooth' });
      });
    });
    update();
  }

  CQ.PageBerandaInitCarousel = initCarousel;
})();
