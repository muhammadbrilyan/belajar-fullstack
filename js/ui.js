/* ============================================================
   ui.js — ikon SVG pixel, toast, render markdown, efek kecil, suara 8-bit
   ============================================================ */
(function () {
  const CQ = (window.CQ = window.CQ || {});

  /* ---------- Escape & format ---------- */
  CQ.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  CQ.fmtDate = ts => ts ? new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

  /* ---------- Ikon SVG pixel (viewBox 16x16, dirender pixelated) ---------- */
  const PX = (cells, colors) => {
    // cells: array of strings, tiap karakter = warna key atau '.'
    let rects = '';
    cells.forEach((row, y) => {
      [...row].forEach((ch, x) => {
        if (ch !== '.' && colors[ch]) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${colors[ch]}"/>`;
      });
    });
    return `<svg viewBox="0 0 16 16" width="100%" height="100%" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
  };

  const ICONS = {
    coin: PX([
      '....YYYY....',
      '..YYYYYYYY..',
      '.YYWWYYYYYY.',
      '.YWWYYYYYYW.',
      'YYWYYYYYYYWY',
      'YYYYYYYYYYYY',
      'YYYYYYYYYYYY',
      'YYYYYYYYYYYY',
      '.YYYYYYYYYY.',
      '..YYYYYYYY..',
      '....YYYY....',
      '............',
      '............',
      '............',
      '............',
      '............',
    ], { Y: '#FFC20E', W: '#FFF3C4' }),
    star: PX([
      '.......Y......',
      '......YYY.....',
      'YYYYYYYYYYYYYY',
      '.YYYYYYYYYYYY.',
      '..YYYYYYYYYY..',
      '...YYYYYYYY...',
      '..YYYY..YYYY..',
      '.YYY......YYY.',
      '.YY........YY.',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
    ], { Y: '#FFC20E' }),
    heart: PX([
      '.RR....RR.',
      'RRRR..RRRR',
      'RRRRRRRRRR',
      'RRRRRRRRRR',
      '.RRRRRRRR.',
      '..RRRRRR..',
      '...RRRR...',
      '....RR....',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
    ], { R: '#E63946' }),
    key: PX([
      '....KKKK....',
      '..KKKKKKKK..',
      '.KKK....KKK.',
      '.KKK....KKK.',
      '.KKKKKKKKKK.',
      '..KKKKKKKK..',
      '....KKKK....',
      '....KKK.....',
      '....KKK.....',
      '....KKK.....',
      '....KKK.....',
      '....KKK.....',
      '....KKK.....',
      '...KKKKK....',
      '............',
      '............',
    ], { K: '#FFC20E' }),
    chest: PX([
      '............',
      '..KKKKKKKK..',
      '.KYYYYYYYYK.',
      '.KYKYYYYKYK.',
      '.KYYYYYYYYK.',
      'KKKKKKKKKKKK',
      '.KYYYYYYYYK.',
      '.KYYYYYYYYK.',
      '.KYYYYYYYYK.',
      '.KYYYYYYYYK.',
      '.KKKKKKKKKK.',
      '............',
      '............',
      '............',
      '............',
      '............',
    ], { K: '#6B3E1F', Y: '#FFC20E' }),
    sword: PX([
      '........SS..',
      '.......SSS..',
      '......SSS...',
      '.....SSS....',
      '....SSS.....',
      '...SSS......',
      '..SSS.......',
      '.SSSGGGGG...',
      '...GGGGG....',
      '....HHH.....',
      '....HHH.....',
      '....HHH.....',
      '....HHH.....',
      '............',
      '............',
      '............',
    ], { S: '#C7CEDA', G: '#FFC20E', H: '#6B3E1F' }),
    trophy: PX([
      '....YYYY....',
      '..YYYYYYYY..',
      '.YYYYYYYYYY.',
      '.YYYYYYYYYY.',
      '.YYYYYYYYYY.',
      '..YYYYYYYY..',
      '...YYYYYY...',
      '....YYYY....',
      '.....YY.....',
      '....YYYY....',
      '...YYYYYY...',
      '..YYYYYYYY..',
      '............',
      '............',
      '............',
      '............',
    ], { Y: '#FFC20E' }),
    flag: PX([
      'FF..........',
      'FRRRRRRRRR..',
      'FRRRRRRRRRR.',
      'FRRRRRRRRRR.',
      'FRRRRRRRRR..',
      'FF..........',
      'FF..........',
      'FF..........',
      'FF..........',
      'FF..........',
      'FF..........',
      'FF..........',
      'FF..........',
      'FF..........',
      'FF..........',
      'FF..........',
    ], { F: '#8B1015', R: '#C62828' }),
    book: PX([
      '..KKKKKKKK..',
      '.KWWWWWWWWK.',
      '.KWKWWWWKWK.',
      '.KWWWWWWWWK.',
      '.KWKWWWWKWK.',
      '.KWWWWWWWWK.',
      '.KWWWWWWWWK.',
      '.KWKWWWWKWK.',
      '.KWWWWWWWWK.',
      '.KWWWWWWWWK.',
      '.KWWWWWWWWK.',
      '.KWWWWWWWWK.',
      '.KKKKKKKKKK.',
      '............',
      '............',
      '............',
    ], { K: '#3B0A0D', W: '#FDF3E1' }),
    code: PX([
      '............',
      '............',
      '.WWWWWWWWWW.',
      '.W..KK....W.',
      '.W.KK.....W.',
      '.WWWWWWWWWW.',
      '.W......KKW.',
      '.W.....KK.W.',
      '.WWWWWWWWWW.',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
      '............',
    ], { W: '#E8ECF4', K: '#4DA3FF' }),
    bug: PX([
      '............',
      '....RRRR....',
      '..RRRRRRRR..',
      '.RRKRRRRKRR.',
      '.RRRRRRRRRR.',
      '..RRRRRRRR..',
      '....RRRR....',
      '..R.RRRR.R..',
      '.RR.RRRR.RR.',
      '..R.RRRR.R..',
      '....RRRR....',
      '............',
      '............',
      '............',
      '............',
      '............',
    ], { R: '#E63946', K: '#1F2937' }),
    scroll: PX([
      '............',
      '..KKKKKKKK..',
      '.KWWWWWWWWK.',
      '.KWKWWWWKWK.',
      '.KWWWWWWWWK.',
      '.KWWWWWWWWK.',
      '.KWKWWWWKWK.',
      '.KWWWWWWWWK.',
      '.KWWWWWWWWK.',
      '.KWKWWWWKWK.',
      '.KWWWWWWWWK.',
      '.KKKKKKKKKK.',
      '............',
      '............',
      '............',
      '............',
    ], { K: '#8B1015', W: '#FDF3E1' }),
    shield: PX([
      '.....KK.....',
      '....KRRK....',
      '...KRRRRK...',
      '..KRRRRRRK..',
      '..KRRRRRRK..',
      '.KRRRRRRRRK.',
      '.KRRRRRRRRK.',
      '..KRRRRRRK..',
      '..KRRRRRRK..',
      '...KRRRRK...',
      '....KRRK....',
      '.....KK.....',
      '............',
      '............',
      '............',
      '............',
    ], { K: '#3B0A0D', R: '#C62828' }),
    potion: PX([
      '.....PP.....',
      '....PPPP....',
      '...PPPPPP...',
      '..PWWPPPP...',
      '..PWPPPPP...',
      '.PWWPPPPPP..',
      '.PWPPPPPPP..',
      '.PPPPPPPPP..',
      '..PPPPPPP...',
      '...PPPPP....',
      '....PPP.....',
      '.....P......',
      '............',
      '............',
      '............',
      '............',
    ], { P: '#8E44AD', W: '#FFFFFF' }),
    gem: PX([
      '............',
      '.....BB.....',
      '....BBBB....',
      '...BBBBBB...',
      '..BBBWWBBB..',
      '.BBWWBBWWBB.',
      '.BWWBBBBWWB.',
      '..BBBBBBBB..',
      '...BBBBBB...',
      '....BBBB....',
      '.....BB.....',
      '............',
      '............',
      '............',
      '............',
      '............',
    ], { B: '#4DA3FF', W: '#DFF1FF' }),
    ghost: PX([
      '............',
      '...WWWWWW...',
      '..WWWWWWWW..',
      '.WWWKKKKWWW.',
      '.WWKKKKKKWW.',
      '.WWKKKKKKWW.',
      '.WWWWWWWWWW.',
      '.WWWWWWWWWW.',
      '.WW.WW.WW.W.',
      '.WW.WW.WW.W.',
      '.WW.WW.WW.W.',
      '.WW.WW.WW.W.',
      '............',
      '............',
      '............',
      '............',
    ], { W: '#F1F5F9', K: '#1F2937' }),
  };

  CQ.icon = name => {
    const size = 20;
    return `<span class="px-icon" style="display:inline-block;width:${size}px;height:${size}px;flex-shrink:0">${ICONS[name] || ICONS.coin}</span>`;
  };
  CQ.ICONS = ICONS;

  /* Ikon fase (untuk roadmap) */
  CQ.phaseIcon = f => ['🌐','🎨','📜','🧩','⚡','🧪','🧰','⚛️','🧱','🔌','🛠️','🗄️','🔗','🚀','🏗️','🚢'][f - 1] || '📦';

  /* ---------- Maskot pixel (robot programmer) ---------- */
  CQ.mascot = (size = 120) => `
  <svg viewBox="0 0 16 16" width="${size}" height="${size}" shape-rendering="crispEdges" role="img" aria-label="Maskot robot programmer">
    <rect width="16" height="16" fill="#6E0B10"/>
    <rect x="4" y="2" width="8" height="6" fill="#C7CEDA"/>
    <rect x="5" y="3" width="2" height="2" fill="#4DA3FF"/>
    <rect x="9" y="3" width="2" height="2" fill="#4DA3FF"/>
    <rect x="7" y="5" width="2" height="1" fill="#8B1015"/>
    <rect x="3" y="2" width="1" height="3" fill="#C7CEDA"/>
    <rect x="12" y="2" width="1" height="3" fill="#C7CEDA"/>
    <rect x="2" y="8" width="12" height="6" fill="#C7CEDA"/>
    <rect x="4" y="10" width="2" height="2" fill="#4DA3FF"/>
    <rect x="10" y="10" width="2" height="2" fill="#4DA3FF"/>
    <rect x="6" y="11" width="4" height="1" fill="#8B1015"/>
    <rect x="3" y="14" width="3" height="2" fill="#8B1015"/>
    <rect x="10" y="14" width="3" height="2" fill="#8B1015"/>
    <rect x="6" y="14" width="4" height="1" fill="#FFC20E"/>
    <rect x="7" y="15" width="2" height="1" fill="#FFC20E"/>
  </svg>`;

  /* ---------- Awan pixel untuk hero ---------- */
  CQ.cloudSVG = (cls, size = 110) => `
  <svg class="cloud ${cls}" viewBox="0 0 16 16" width="${size}" height="${size / 2}" shape-rendering="crispEdges" aria-hidden="true">
    <rect x="2" y="6" width="12" height="4" fill="#FFFFFF" opacity=".92"/>
    <rect x="4" y="4" width="8" height="2" fill="#FFFFFF" opacity=".92"/>
    <rect x="6" y="3" width="4" height="1" fill="#FFFFFF" opacity=".92"/>
    <rect x="3" y="10" width="10" height="2" fill="#E8D5D0" opacity=".7"/>
  </svg>`;

  /* ---------- Toast ---------- */
  CQ.toast = function (msg, ms = 2400) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    root.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; }, ms);
    setTimeout(() => t.remove(), ms + 350);
  };

  /* ---------- XP melayang ---------- */
  CQ.floatXP = function (text, x, y) {
    if (!CQ.state.animations) return;
    const el = document.createElement('div');
    el.className = 'float-xp';
    el.textContent = text;
    el.style.left = (x || innerWidth / 2 - 30) + 'px';
    el.style.top = (y || innerHeight / 2) + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  };

  /* ---------- Confetti pixel ---------- */
  CQ.confetti = function () {
    if (!CQ.state.animations || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#C62828', '#FFC20E', '#2EC866', '#4DA3FF', '#FFFFFF'];
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:240;overflow:hidden';
    for (let i = 0; i < 60; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
      p.style.animationDelay = Math.random() * .5 + 's';
      p.style.width = p.style.height = (6 + Math.random() * 8) + 'px';
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 4200);
  };

  /* ---------- Overlay FX (LEVEL UP / BOSS CLEARED) ---------- */
  CQ.fxOverlay = function (title, sub, ms = 2200) {
    if (!CQ.state.animations) { CQ.toast(title + ' ' + (sub || '')); return; }
    const root = document.getElementById('overlay-root');
    const ov = document.createElement('div');
    ov.className = 'fx-overlay';
    ov.innerHTML = `<div class="fx-card"><div class="fx-title">${CQ.esc(title)}</div>${sub ? `<div class="fx-sub">${CQ.esc(sub)}</div>` : ''}</div>`;
    root.appendChild(ov);
    setTimeout(() => ov.remove(), ms);
  };

  /* ---------- Suara 8-bit via Web Audio API ---------- */
  let actx = null;
  function ac() {
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (actx.state === 'suspended') actx.resume();
    return actx;
  }
  function beep(freq, dur = .08, type = 'square', vol = .05, when = 0) {
    const ctx = ac(); if (!ctx || !CQ.state.sound) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, ctx.currentTime + when);
    g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + when + dur);
    o.connect(g).connect(ctx.destination);
    o.start(ctx.currentTime + when); o.stop(ctx.currentTime + when + dur + .02);
  }
  CQ.sfx = {
    click: () => beep(660, .05, 'square', .03),
    check: () => { beep(523, .07); beep(784, .09, 'square', .05, .07); },
    coin: () => { beep(988, .06); beep(1319, .12, 'square', .05, .06); },
    levelup: () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .12, 'square', .05, i * .09)),
    daydone: () => [392, 523, 659, 784, 1047].forEach((f, i) => beep(f, .14, 'triangle', .06, i * .1)),
    boss: () => [220, 330, 440, 660, 880].forEach((f, i) => beep(f, .16, 'sawtooth', .04, i * .11)),
    step: () => beep(440, .04, 'square', .025),
    hit: () => { beep(180, .09, 'sawtooth', .05); beep(120, .12, 'sawtooth', .05, .08); },
    select: () => beep(880, .03, 'square', .02),
  };

  /* ---------- Render markdown aman ---------- */
  CQ.renderMD = function (md) {
    if (!md) return '';
    if (window.marked) {
      try { return marked.parse(md); } catch (e) { /* fallback */ }
    }
    return CQ.esc(md).replace(/\n/g, '<br>');
  };

  CQ.highlightAll = function (root) {
    if (!window.hljs) return;
    (root || document).querySelectorAll('pre code:not(.hljs)').forEach(el => {
      try { hljs.highlightElement(el); } catch (e) { /* abaikan */ }
    });
  };

  /* ---------- Util ---------- */
  CQ.copyText = function (text, btn) {
    const done = () => { CQ.toast('Kode disalin!'); CQ.sfx.click(); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallback());
    } else fallback();
    function fallback() {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { CQ.toast('Gagal menyalin'); }
      ta.remove();
    }
    if (btn) { btn.textContent = 'Tersalin!'; setTimeout(() => btn.textContent = 'Salin', 1500); }
  };

  /* Status badge HTML */
  CQ.statusBadge = function (status) {
    const map = {
      selesai: ['selesai', '✔ Selesai'],
      sedang:  ['sedang',  '● Sedang'],
      tersedia:['sedang',  '○ Tersedia'],
      libur:   ['sedang',  '🌴 Libur'],
      terkunci:['',       '○ Belum'],
    };
    const [cls, label] = map[status] || map.terkunci;
    return `<span class="badge ${cls}">${label}</span>`;
  };
})();
