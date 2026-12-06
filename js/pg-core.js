/* ============================================================
   pg-core.js — inti playground bersama:
   starter per hari, buildDoc iframe, console forwarding,
   loader CodeMirror (lazy), editor wrapper, draft lokal
   ============================================================ */
(function () {
  const CQ = (window.CQ = window.CQ || {});

  const DEFAULT_HTML = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Playground</title>
<style>
  body { font-family: system-ui, sans-serif; padding: 24px; margin: 0; background: #FDF3E1; color: #1F2937; }
  button { padding: 8px 16px; border-radius: 8px; border: 3px solid #3B0A0D; background: #C62828; color: #fff; font-weight: 700; cursor: pointer; }
  button:active { transform: translate(2px,2px); }
</style>
</head>
<body>
  <h1>Hello, Code Quest!</h1>
  <p>Edit kode HTML/CSS/JS di sebelah kiri, lihat hasilnya di sini.</p>
  <button id="btn">Klik aku!</button>
  <p id="out"></p>
  <script>
    document.getElementById('btn').addEventListener('click', () => {
      document.getElementById('out').textContent = 'Kamu berhasil! Coba ubah kodenya.';
    });
  <\/script>
</body>
</html>`;

  const DEFAULT_JS = `// Mode JavaScript — output console.log tampil di panel bawah
console.log('Halo dari JavaScript!');

const angka = [1, 2, 3, 4, 5];
const total = angka.reduce((a, b) => a + b, 0);
console.log('Total:', total);

// Coba: buat array nama lalu loop dengan for...of
`;

  const DEFAULT_REACT = `function App() {
  const [count, setCount] = React.useState(0);
  return (
    <div style={{ fontFamily: 'system-ui', padding: 24 }}>
      <h1>Counter React</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)} style={{ padding: '8px 16px' }}>
        Tambah
      </button>
      <button onClick={() => setCount(count - 1)} style={{ padding: '8px 16px', marginLeft: 8 }}>
        Kurang
      </button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);`;

  const CONSOLE_SNIPPET = pgid => `
<script>
(function(){
  var pgid = ${JSON.stringify(pgid || 'pg')};
  var send = function(level, args){
    try { parent.postMessage({type:'cq-console', pgid: pgid, level: level, text: args.map(function(x){
      if (x instanceof Error) return x.name + ': ' + x.message;
      if (typeof x === 'object') { try { return JSON.stringify(x); } catch(e){ return String(x); } }
      return String(x);
    }).join(' ')}, '*'); } catch(e) {}
  };
  ['log','info','warn','error','debug'].forEach(function(k){
    var orig = console[k] ? console[k].bind(console) : function(){};
    console[k] = function(){ send(k === 'warn' ? 'warn' : (k === 'error' ? 'error' : 'log'), Array.prototype.slice.call(arguments)); orig.apply(null, arguments); };
  });
  window.addEventListener('error', function(e){ send('error', [e.message + (e.lineno ? ' (baris ' + e.lineno + ')' : '')]); });
  window.addEventListener('unhandledrejection', function(e){ send('error', ['Promise error: ' + (e.reason && e.reason.message || e.reason)]); });
})();
<\/script>`;

  function starterForDay(dayNum, exampleIdx) {
    const d = dayNum ? CQ.day(+dayNum) : null;
    if (d && d.playground && (d.playground.starterHTML || d.playground.starterJS || d.playground.starterCSS || d.playground.mode)) {
      const pg = d.playground;
      const mode = pg.mode || 'html';
      if (exampleIdx != null && (d.contohKode || [])[exampleIdx]) {
        const cb = d.contohKode[exampleIdx];
        if (cb.bahasa === 'javascript' || cb.bahasa === 'js') {
          return { html: DEFAULT_HTML, css: '', js: cb.kode, mode: 'js' };
        }
        if (cb.bahasa === 'css') {
          return { html: DEFAULT_HTML, css: cb.kode, js: '', mode: 'html' };
        }
        return { html: cb.kode, css: '', js: '', mode: 'html' };
      }
      return {
        html: pg.starterHTML || (mode === 'html' ? DEFAULT_HTML : '<div id="root"></div>'),
        css: pg.starterCSS || '',
        js: pg.starterJS || (mode === 'js' ? DEFAULT_JS : mode === 'react' ? DEFAULT_REACT : ''),
        mode,
      };
    }
    if (exampleIdx != null && d && (d.contohKode || [])[exampleIdx]) {
      const cb = d.contohKode[exampleIdx];
      if (cb.bahasa === 'javascript' || cb.bahasa === 'js') return { html: DEFAULT_HTML, css: '', js: cb.kode, mode: 'js' };
      if (cb.bahasa === 'css') return { html: DEFAULT_HTML, css: cb.kode, js: '', mode: 'html' };
      return { html: cb.kode, css: '', js: '', mode: 'html' };
    }
    return { html: DEFAULT_HTML, css: '', js: '', mode: 'html' };
  }

  CQ.PG = {
    starterForDay,
    DEFAULT_HTML, DEFAULT_JS, DEFAULT_REACT,

    buildDoc(html, css, js, mode, pgid) {
      const fwd = CONSOLE_SNIPPET(pgid || 'pg');
      if (mode === 'js') {
        return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
body{font-family:'JetBrains Mono',monospace;padding:16px;background:#14141F;color:#9FE8B0;margin:0}
.err{color:#FF8A80}.warn{color:#FFD54F}
<\/style></head>
<body><div id="out"></div>${fwd}<script>
var __out = document.getElementById('out');
var __log = function(){ __out.innerHTML += Array.prototype.map.call(arguments, function(x){
  return (x instanceof Error) ? (x.name + ': ' + x.message) : (typeof x === 'object' ? JSON.stringify(x, null, 2) : String(x));
}).join(' ') + '<br>'; };
try {\n${js}\n} catch(e) { __log('ERROR: ' + e.message); }
<\/script></body></html>`;
      }
      if (mode === 'react') {
        return `<!DOCTYPE html><html><head><meta charset="UTF-8">
<script crossorigin src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"><\/script>
<script crossorigin src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"><\/script>
<script src="https://unpkg.com/@babel/standalone@7.26.4/babel.min.js"><\/script>
<style>body{font-family:system-ui;padding:16px;margin:0}</style></head>
<body><div id="root"></div>${fwd}
<script type="text/babel">
${js || 'function App(){return <h1>Hello React!</h1>}\nReactDOM.createRoot(document.getElementById("root")).render(<App/>);'}
<\/script></body></html>`;
      }
      let h = html, c = css, j = js;
      const styleM = h.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
      if (styleM && !c.trim()) { c = styleM[1]; h = h.replace(styleM[0], ''); }
      const scriptM = h.match(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/i);
      if (scriptM && !j.trim()) { j = scriptM[1]; h = h.replace(scriptM[0], ''); }
      return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${c}</style></head>
<body>${h}${fwd}
<script>try {\n${j}\n} catch(e) { console.error('Error: ' + e.message); }<\/script>
</body></html>`;
    },

    /* ---------- Console sink registry ---------- */
    _sinks: {},
    _listenerBound: false,
    registerConsole(pgid, el) {
      this._sinks[pgid] = el;
      if (!this._listenerBound) {
        this._listenerBound = true;
        window.addEventListener('message', e => {
          const d = e.data;
          if (!d || d.type !== 'cq-console') return;
          const el = this._sinks[d.pgid];
          if (!el) return;
          const cls = d.level === 'error' ? 'err' : d.level === 'warn' ? 'warn' : '';
          el.innerHTML += `<div class="${cls}">${CQ.esc(d.text)}</div>`;
          el.scrollTop = el.scrollHeight;
        });
      }
      return () => { delete this._sinks[pgid]; };
    },

    /* ---------- CodeMirror lazy loader ---------- */
    _cmLoading: false,
    _cmCallbacks: [],
    loadCM(cb) {
      if (window.CodeMirror) { cb && cb(); return; }
      this._cmCallbacks.push(cb);
      if (this._cmLoading) return;
      this._cmLoading = true;
      const done = () => {
        this._cmLoading = false;
        const cbs = this._cmCallbacks.splice(0);
        cbs.forEach(f => { try { f(); } catch (e) { console.warn(e); } });
      };
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/codemirror.min.css';
      document.head.appendChild(link);
      const files = [
        'https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/codemirror.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/xml/xml.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/javascript/javascript.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/css/css.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/mode/htmlmixed/htmlmixed.min.js',
      ];
      let i = 0;
      const next = () => {
        if (i >= files.length) return done();
        const s = document.createElement('script');
        s.src = files[i++];
        s.onload = next; s.onerror = next;
        document.body.appendChild(s);
      };
      next();
    },

    /* ---------- Editor wrapper (CodeMirror atau textarea fallback) ---------- */
    makeEditor(ta, lang, opts) {
      opts = opts || {};
      if (window.CodeMirror) {
        const cm = CodeMirror.fromTextArea(ta, {
          mode: lang || 'htmlmixed',
          lineNumbers: true,
          indentUnit: 2,
          tabSize: 2,
          lineWrapping: !!opts.wrap,
          viewportMargin: 14,
          extraKeys: { 'Ctrl-Space': 'autocomplete' },
        });
        cm.setSize('100%', opts.height || null);
        return {
          cm,
          getValue: () => cm.getValue(),
          setValue: v => cm.setValue(v),
          refresh: () => cm.refresh(),
          focus: () => cm.focus(),
        };
      }
      return {
        getValue: () => ta.value,
        setValue: v => { ta.value = v; },
        refresh: () => {},
        focus: () => ta.focus(),
      };
    },

    /* ---------- Draft kode per halaman (localStorage via state) ---------- */
    draftKey(name) { return 'pg:' + name; },
    saveDraft(name, data) {
      try {
        CQ.state.pgDrafts = CQ.state.pgDrafts || {};
        CQ.state.pgDrafts[this.draftKey(name)] = { ...data, t: Date.now() };
        // simpan tanpa langsung save() tiap ketukan — debounce di pemanggil
      } catch (e) {}
    },
    loadDraft(name) {
      try { return (CQ.state.pgDrafts || {})[this.draftKey(name)] || null; } catch (e) { return null; }
    },
    persistDrafts() { CQ.save(); },
  };
})();
