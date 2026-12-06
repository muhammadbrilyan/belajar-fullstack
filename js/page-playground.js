/* ============================================================
   page-playground.js — editor HTML/CSS/JS, JS-only, React
   CodeMirror (lazy) + fallback textarea, draft otomatis
   ============================================================ */
(function () {
  const CQ = window.CQ;

  window.PagePlayground = {
    title: 'Playground',
    render(args, params) {
      const st = CQ.PG.starterForDay(params && params.d, params && params.c != null ? +params.c : null);
      const snippets = CQ.getSnippets();
      const draft = CQ.PG.loadDraft('main');
      const useDraft = draft && (params && !params.d ? true : false);
      const htmlVal = useDraft ? draft.html : st.html;
      const cssVal = useDraft ? draft.css : st.css;
      const jsVal = useDraft ? draft.js : st.js;
      const mode0 = (useDraft && draft.mode) || st.mode;

      return `
<div class="container section" style="padding-top:30px">
  <div class="page-head">
    <h1>🛝 Playground</h1>
    <p class="sub">Tulis kode, lihat hasilnya langsung. Draft tersimpan otomatis di browser. Starter dari materi hari ini termuat via <code>?d=N</code>.</p>
  </div>

  <div class="pg-toolbar">
    <div class="mode-toggle" id="pg-modes">
      <button data-mode="html" class="${mode0 === 'html' ? 'on' : ''}">HTML/CSS/JS</button>
      <button data-mode="js" class="${mode0 === 'js' ? 'on' : ''}">JavaScript</button>
      <button data-mode="react" class="${mode0 === 'react' ? 'on' : ''}">React</button>
    </div>
    <button class="btn btn-sm btn-primary" id="pg-run">▶ Jalankan</button>
    <button class="btn btn-sm btn-outline" id="pg-reset">↺ Reset</button>
    <button class="btn btn-sm btn-outline" id="pg-save">💾 Simpan Snippet</button>
    <button class="btn btn-sm btn-outline" id="pg-back">← Kembali</button>
    <span id="pg-saved" style="font-size:.75rem;color:var(--hijau);font-weight:700;opacity:0;transition:opacity .3s">✓ Draft tersimpan</span>
  </div>

  ${mode0 === 'js' || mode0 === 'react' ? `
  <div class="pg-run-note">
    <b>Mode ${mode0 === 'js' ? 'JavaScript' : 'React'}:</b> kode jalan di browser.
    ${mode0 === 'react' ? 'Butuh internet untuk memuat React & Babel dari CDN.' : 'Pakai <code>console.log()</code> — output tampil di panel console bawah.'}
  </div>` : ''}
  ${mode0 === 'terminal' ? `
  <div class="pg-run-note">🖥️ <b>Hari ini backend!</b> Materi Node.js/Express/MongoDB tidak bisa jalan di browser — lihat panel "Jalankan di Laptop" di halaman materi hari ini.</div>` : ''}

  <div class="pg-split">
    <div>
      <div class="pg-tabs" id="pg-tabs">
        <button class="pg-tab on" data-tab="html">HTML</button>
        <button class="pg-tab" data-tab="css">CSS</button>
        <button class="pg-tab" data-tab="js">JS</button>
      </div>
      <div class="pg-editor-wrap" id="pg-html-pane">
        <textarea id="ed-html" spellcheck="false" aria-label="Editor HTML">${CQ.esc(htmlVal)}</textarea>
      </div>
      <div class="pg-editor-wrap" id="pg-css-pane" hidden>
        <textarea id="ed-css" spellcheck="false" aria-label="Editor CSS">${CQ.esc(cssVal)}</textarea>
      </div>
      <div class="pg-editor-wrap" id="pg-js-pane" hidden>
        <textarea id="ed-js" spellcheck="false" aria-label="Editor JavaScript">${CQ.esc(jsVal)}</textarea>
      </div>
    </div>
    <div>
      <div class="pg-preview"><iframe id="pg-frame" sandbox="allow-scripts" title="Preview hasil kode"></iframe></div>
      <div class="pg-console" id="pg-console">// Console output akan muncul di sini</div>
    </div>
  </div>

  ${snippets.length ? `
  <div class="card" style="margin-top:22px">
    <h3 class="card-title">💾 Snippet Tersimpan (${snippets.length})</h3>
    <div style="display:flex;flex-direction:column;gap:8px">
      ${snippets.slice(0, 8).map(s => `
        <div style="display:flex;gap:10px;align-items:center;border:1px solid var(--border);border-radius:10px;padding:8px 12px">
          <div style="flex:1;min-width:0">
            <b style="font-size:.85rem">${CQ.esc(s.judul)}</b>
            <span style="font-size:.72rem;color:var(--teks-2);margin-left:8px">${s.bahasa} · ${CQ.fmtDate(s.dibuat)}</span>
          </div>
          <button class="btn btn-sm btn-outline" data-load-snippet="${s.id}">Muat</button>
          <button class="btn btn-sm btn-outline" data-del-snippet="${s.id}">✕</button>
        </div>`).join('')}
    </div>
  </div>` : ''}
</div>`;
    },

    mount(root, args, params) {
      const st = CQ.PG.starterForDay(params && params.d, params && params.c != null ? +params.c : null);
      const __draft = CQ.PG.loadDraft('main');
      const __useDraft = __draft && (params && !params.d ? true : false);
      let mode = ((__useDraft && __draft.mode) || st.mode);
      mode = (mode === 'js' || mode === 'react') ? mode : 'html';
      const pgid = 'pg-main';
      const draftName = 'main';

      const edHtml = root.querySelector('#ed-html');
      const edCss = root.querySelector('#ed-css');
      const edJs = root.querySelector('#ed-js');
      const frame = root.querySelector('#pg-frame');
      const consoleEl = root.querySelector('#pg-console');
      const backTo = params && params.d ? '#/hari/' + params.d : (params && params.back ? params.back : '#/roadmap');

      const editors = {};
      const panes = { html: root.querySelector('#pg-html-pane'), css: root.querySelector('#pg-css-pane'), js: root.querySelector('#pg-js-pane') };
      function syncEditors() {
        const isSimple = mode !== 'html';
        root.querySelector('#pg-tabs').style.display = isSimple ? 'none' : '';
        if (isSimple) {
          Object.values(panes).forEach(p => p.hidden = true);
          panes.js.hidden = false;
          edJs.setAttribute('aria-label', mode === 'react' ? 'Editor React JSX' : 'Editor JavaScript');
        } else {
          const active = root.querySelector('#pg-tabs .pg-tab.on') || root.querySelector('#pg-tabs .pg-tab');
          Object.entries(panes).forEach(([k, p]) => { p.hidden = k !== active.dataset.tab; });
        }
        Object.values(editors).forEach(e => { try { e.refresh && e.refresh(); } catch (err) {} });
      }

      /* mode switch */
      root.querySelectorAll('#pg-modes button').forEach(b => b.addEventListener('click', () => {
        mode = b.dataset.mode;
        root.querySelectorAll('#pg-modes button').forEach(x => x.classList.toggle('on', x === b));
        syncEditors(); run();
      }));

      /* tab switch */
      root.querySelectorAll('#pg-tabs .pg-tab').forEach(b => b.addEventListener('click', () => {
        const t = b.dataset.tab;
        root.querySelectorAll('#pg-tabs .pg-tab').forEach(x => x.classList.toggle('on', x === b));
        root.querySelector('#pg-html-pane').hidden = t !== 'html';
        root.querySelector('#pg-css-pane').hidden = t !== 'css';
        root.querySelector('#pg-js-pane').hidden = t !== 'js';
        Object.values(editors).forEach(e => { try { e.refresh && e.refresh(); } catch (err) {} });
      }));

      /* console */
      CQ.PG.registerConsole(pgid, consoleEl);

      function run() {
        consoleEl.innerHTML = '// Menjalankan...';
        const doc = CQ.PG.buildDoc(
          editors.html ? editors.html.getValue() : edHtml.value,
          editors.css ? editors.css.getValue() : edCss.value,
          editors.js ? editors.js.getValue() : edJs.value,
          mode, pgid
        );
        setTimeout(() => {
          frame.srcdoc = doc;
          setTimeout(() => { if (consoleEl.innerHTML === '// Menjalankan...') consoleEl.innerHTML = '// (tidak ada output)'; }, 700);
        }, 30);
      }

      /* draft autosave */
      const savedEl = root.querySelector('#pg-saved');
      let draftTimer = null;
      function saveDraft() {
        CQ.PG.saveDraft(draftName, {
          html: editors.html ? editors.html.getValue() : edHtml.value,
          css: editors.css ? editors.css.getValue() : edCss.value,
          js: editors.js ? editors.js.getValue() : edJs.value,
          mode,
        });
        if (savedEl) { savedEl.style.opacity = 1; setTimeout(() => savedEl.style.opacity = 0, 1200); }
      }
      function queueDraft() {
        clearTimeout(draftTimer);
        draftTimer = setTimeout(() => { saveDraft(); CQ.PG.persistDrafts(); }, 800);
      }

      /* init editors: coba CodeMirror, fallback textarea */
      CQ.PG.loadCM(() => {
        editors.html = CQ.PG.makeEditor(edHtml, 'htmlmixed', { height: '300px' });
        editors.css = CQ.PG.makeEditor(edCss, 'css', { height: '300px' });
        editors.js = CQ.PG.makeEditor(edJs, 'javascript', { height: '300px' });
        [edHtml, edCss, edJs].forEach(ta => ta.style.display = 'none');
      });
      // fallback listeners pada textarea (jika CM belum termuat)
      [edHtml, edCss, edJs].forEach(ed => ed.addEventListener('input', () => { clearTimeout(draftTimer); draftTimer = setTimeout(() => { saveDraft(); CQ.PG.persistDrafts(); run(); }, 800); }));

      // hook change pada CodeMirror setelah termuat
      const hookCM = () => {
        Object.values(editors).forEach(e => {
          if (e.cm) e.cm.on('change', () => { clearTimeout(draftTimer); draftTimer = setTimeout(() => { saveDraft(); CQ.PG.persistDrafts(); run(); }, 800); });
        });
      };
      const tryHook = () => { if (editors.html && editors.html.cm) hookCM(); else setTimeout(tryHook, 300); };
      setTimeout(tryHook, 400);

      root.querySelector('#pg-run').addEventListener('click', () => { run(); CQ.sfx.click(); });
      root.querySelector('#pg-reset').addEventListener('click', () => {
        const s = CQ.PG.starterForDay(params && params.d, params && params.c != null ? +params.c : null);
        if (editors.html) editors.html.setValue(s.html); else edHtml.value = s.html;
        if (editors.css) editors.css.setValue(s.css); else edCss.value = s.css;
        if (editors.js) editors.js.setValue(s.js); else edJs.value = s.js;
        syncEditors(); run();
        CQ.toast('Kode direset ke starter');
      });
      root.querySelector('#pg-back').addEventListener('click', () => CQ.navigate(backTo));
      root.querySelector('#pg-save').addEventListener('click', () => {
        const kode = editors.js && mode !== 'html' ? editors.js.getValue() : editors.html ? editors.html.getValue() : edHtml.value;
        const judul = (mode === 'html' ? 'HTML/CSS/JS' : mode === 'js' ? 'JavaScript' : 'React') + ' — ' + new Date().toLocaleDateString('id-ID');
        CQ.saveSnippet(judul, kode, mode);
        CQ.toast('Snippet disimpan! 💾');
        CQ.router.render();
      });

      root.querySelectorAll('[data-load-snippet]').forEach(b => b.addEventListener('click', () => {
        const s = CQ.getSnippets().find(x => x.id === +b.dataset.loadSnippet);
        if (!s) return;
        if (s.bahasa === 'html') { if (editors.html) editors.html.setValue(s.kode); else edHtml.value = s.kode; }
        else { if (editors.js) editors.js.setValue(s.kode); else edJs.value = s.kode; }
        run(); CQ.toast('Snippet dimuat');
      }));
      root.querySelectorAll('[data-del-snippet]').forEach(b => b.addEventListener('click', () => {
        CQ.deleteSnippet(+b.dataset.delSnippet);
        CQ.router.render();
      }));

      syncEditors();
      run();
    },
  };
})();
