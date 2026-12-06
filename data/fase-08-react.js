/* ============================================================
   FASE 8 — React JS (Hari 71-83) — konten lengkap
   ============================================================ */
CQ_DAYS(8, [

/* ---------- HARI 71 ---------- */
CQ_DAY({
  hari: 71,
  judul: 'React Intro & Setup',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Apa itu React, kenapa dipakai, dan cara setup pertama (CDN/Vite).',
  teori: `
## React = library untuk membangun UI modern

Setelah vanilla JS (Fase 3-6), sekarang kamu belajar **React** — library JavaScript paling populer untuk membangun user interface.

### Kenapa React?

- **Komponen** — pecah UI jadi bagian-bagian kecil yang reusable
- **Declarative** — kamu bilang "ingin apa", React yang urus "cara mencapainya"
- **Virtual DOM** — update UI hanya yang berubah (cepat!)
- **Ekosistem besar** — Next.js, React Native, dll

### Konsep inti: Component

\`\`\`jsx
function Sapaan() {
  return <h1>Halo, Petualang!</h1>;
}

function App() {
  return (
    <div>
      <Sapaan />
      <p>Selamat datang di React!</p>
    </div>
  );
}
\`\`\`

### Setup React

**Cara 1: CDN (untuk latihan cepat — dipakai di playground ini!)**

\`\`\`html
<script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
\`\`\`

**Cara 2: Vite (cara profesional — untuk proyek nyata)**

\`\`\`bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
\`\`\`

### JSX: HTML di dalam JavaScript

React pakai **JSX** — sintaks yang terlihat seperti HTML tapi sebenarnya JavaScript:

\`\`\`jsx
const elemen = <h1 className="judul">Halo!</h1>;
// Bukan HTML biasa — ini JavaScript expression!
\`\`\`

Perbedaan dengan HTML:
- \`className\` bukan \`class\`
- \`htmlFor\` bukan \`for\`
- Self-closing: \`<img />\` bukan \`<img>\`
- Satu parent element per return

> **Playground ini pakai React via CDN + Babel** — kamu bisa langsung coba JSX tanpa install apa pun!
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `function Sapaan({ nama }) {
  return <h1>Halo, {nama}!</h1>;
}

function Kartu({ judul, deskripsi }) {
  return (
    <div className="kartu">
      <h3>{judul}</h3>
      <p>{deskripsi}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Sapaan nama="Raka" />
      <Kartu judul="Dunia 1" deskripsi="HTML — Hari 1-10" />
      <Kartu judul="Dunia 2" deskripsi="CSS — Hari 11-25" />
      <Kartu judul="Dunia 3" deskripsi="JavaScript — Hari 26-37" />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'Contoh komponen React pertama: function components + JSX + render.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Coba playground React — lihat contoh kerja
2. Ubah teks "Halo" menjadi namamu
3. Tambah komponen baru \`Footer\` dengan copyright
4. Tambah 2 kartu lagi dengan judul berbeda
5. Coba ubah warna via className + CSS

**Target:** paham struktur komponen React dan JSX basics.`,
  tantangan: 'Buat komponen \`Badge\` yang menerima prop warna dan menampilkan label — reusable!',
  subTugas: [
    'Pahami apa itu React dan kenapa dipakai',
    'Pahami konsep komponen',
    'Pahami JSX vs HTML biasa',
    'Coba edit komponen di playground',
    'Tulis catatan: React vs vanilla JS — kapan pakai mana',
  ],
  referensi: [
    { judul: 'React Docs — Getting Started', url: 'https://react.dev/learn' },
    { judul: 'React Docs — JSX', url: 'https://react.dev/learn/writing-markup-with-jsx' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.kartu { border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; margin-bottom: 12px; background: #fff; }
.kartu h3 { color: #6E0B10; margin-top: 0; }
.kartu p { color: #6B7280; margin: 0; }
h1 { color: #6E0B10; }
`,
    starterJS: `function Sapaan({ nama }) {
  return <h1>Halo, {nama}!</h1>;
}

function Kartu({ judul, deskripsi }) {
  return (
    <div className="kartu">
      <h3>{judul}</h3>
      <p>{deskripsi}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Sapaan nama="Petualang" />
      <Kartu judul="Dunia 1" deskripsi="HTML — Hari 1-10 ✓" />
      <Kartu judul="Dunia 2" deskripsi="CSS — Hari 11-25 ✓" />
      <Kartu judul="Dunia 3" deskripsi="JavaScript — Hari 26-37 ✓" />
      <Kartu judul="Dunia 4" deskripsi="Practice — Hari 38-45 ✓" />
      <Kartu judul="Dunia 5" deskripsi="Advanced JS — Hari 46-55 ✓" />
      <Kartu judul="Dunia 6" deskripsi="Mini Apps — Hari 56-65 ✓" />
      <Kartu judul="Dunia 7" deskripsi="Tools + Git — Hari 66-70 ✓" />
      <Kartu judul="Dunia 8" deskripsi="React — Hari 71-83 🔄" />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 72 ---------- */
CQ_DAY({
  hari: 72,
  judul: 'JSX',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Sintaks JSX: menulis HTML di dalam JavaScript.',
  teori: `
## JSX = HTML yang hidup di JavaScript

JSX adalah sintaks React untuk menulis UI — terlihat seperti HTML tapi sebenarnya JavaScript expression.

### Aturan JSX

1. **Satu parent element** — setiap return harus punya satu wrapper
2. **className** bukan \`class\`
3. **htmlFor** bukan \`for\`
4. **Self-closing tags** — \`<img />\` bukan \`<img>\`
5. **Expressions dalam {}** — \`{variable}\`, \`{1+1}\`, \`{kondisi && <div/>}\`

### JSX expressions

\`\`\`jsx
function App() {
  const nama = "Raka";
  const umur = 20;
  
  return (
    <div>
      <h1>Halo, {nama}!</h1>
      <p>Umur: {umur} tahun</p>
      <p>Umur dobel: {umur * 2}</p>
      <p>Ternary: {umur >= 17 ? "Dewasa" : "Anak"}</p>
    </div>
  );
}
\`\`\`

### Fragment: \`<>\` untuk multiple elements

\`\`\`jsx
function App() {
  return (
    <>
      <h1>Judul</h1>
      <p>Paragraf</p>
    </>
  );
}
\`\`\`

\`<></>\` adalah shorthand untuk \`<React.Fragment>\` — wrapper tanpa DOM element.

### Inline styles

\`\`\`jsx
<div style={{ color: "red", fontSize: "20px" }}>Teks merah</div>
// Perhatikan DOUBLE curly braces: {{ }}
\`\`\`

### Comments

\`\`\`jsx
{/* Ini comment JSX */}
// Bukan <!-- seperti HTML -->
\`\`\`

> **JSX bukan HTML** — ia di-compile menjadi \`React.createElement()\` calls. Pahami ini = paham React lebih dalam.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `function App() {
  const nama = "Raka";
  const umur = 20;
  const skills = ["HTML", "CSS", "JS", "React"];
  
  return (
    <div className="profil">
      <h1>Halo, {nama}!</h1>
      <p>Umur: {umur} tahun</p>
      <p>Umur dobel: {umur * 2}</p>
      <p>Status: {umur >= 17 ? "Dewasa" : "Anak"}</p>
      
      <h3>Skills:</h3>
      <ul>
        {skills.map(skill => <li key={skill}>{skill}</li>)}
      </ul>
      
      {/* Comment JSX */}
      <button onClick={() => alert("Klik!")}>Klik saya</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'JSX lengkap: expressions, ternary, map, comment, inline event.'
    },
    {
      bahasa: 'jsx',
      kode: `// === Fragment & conditional ===
function App() {
  const login = true;
  const notifications = 3;
  
  return (
    <>
      <h1>Dashboard</h1>
      {login ? <p>Selamat datang!</p> : <p>Silakan login</p>}
      {notifications > 0 && <span className="badge">{notifications}</span>}
      {!login && <button>Login</button>}
    </>
  );
}`,
      penjelasan: 'Fragment + conditional rendering dengan && dan ternary.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. JSX expressions: \`{variable}\`, \`{1+1}\`, \`{kondisi && <div/>}\`
2. Fragment \`<>\` untuk multiple elements
3. Inline styles dengan double curly braces
4. Comment JSX \`{/* */}\`
5. Coba map array ke JSX elements

**Target:** paham JSX syntax dan bisa menulis UI deklaratif.`,
  tantangan: 'Buat komponen \`Profil\` yang menampilkan nama, umur, dan skills — semua via JSX expressions.',
  subTugas: [
    'Pahami JSX = HTML di JavaScript',
    'Pahami expressions dalam {}',
    'Pahami Fragment <></>',
    'Pahami inline styles {{ }}',
    'Tulis catatan: JSX vs HTML biasa',
  ],
  referensi: [
    { judul: 'React Docs — JSX', url: 'https://react.dev/learn/writing-markup-with-jsx' },
    { judul: 'React Docs — Expressions', url: 'https://react.dev/learn/javascript-in-jsx-with-curly-braces' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.profil { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 20px; max-width: 400px; }
h1 { color: #6E0B10; }
ul { padding-left: 20px; }
li { margin: 4px 0; }
button { background: #C62828; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; }
`,
    starterJS: `function App() {
  const nama = "Raka";
  const umur = 20;
  const skills = ["HTML", "CSS", "JavaScript", "React"];
  
  return (
    <div className="profil">
      <h1>Halo, {nama}!</h1>
      <p>Umur: {umur} tahun</p>
      <p>Umur dobel: {umur * 2}</p>
      <p>Status: {umur >= 17 ? "Dewasa" : "Anak"}</p>
      
      <h3>Skills saya:</h3>
      <ul>
        {skills.map(skill => <li key={skill}>{skill}</li>)}
      </ul>
      
      {/* Comment JSX */}
      <button onClick={() => alert("Halo " + nama + "!")}>Sapa saya</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 73 ---------- */
CQ_DAY({
  hari: 73,
  judul: 'Components',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Fungsi komponen, komposisi, dan pemecahan UI.',
  teori: `
## Components = LEGO untuk UI

Component adalah fungsi JavaScript yang mengembalikan JSX. UI dipecah jadi bagian-bagian kecil yang bisa dipakai ulang.

### Function Component

\`\`\`jsx
function Tombol({ label, onClick }) {
  return <button onClick={onClick}>{label}</button>;
}

function Kartu({ judul, children }) {
  return (
    <div className="kartu">
      <h3>{judul}</h3>
      {children}
    </div>
  );
}

function App() {
  return (
    <Kartu judul="Selamat Datang">
      <p>Ini konten kartu</p>
      <Tombol label="Klik saya" onClick={() => alert("Hai!")} />
    </Kartu>
  );
}
\`\`\`

### Komposisi: children

\`children\` adalah prop khusus — konten di antara opening & closing tag:

\`\`\`jsx
<Kartu>
  <h1>Judul</h1>
  <p>Paragraf</p>
</Kartu>
// children = [<h1>, <p>]
\`\`\`

### Pemecahan UI yang baik

- **Satu komponen = satu tanggung jawab**
- **Kecil & fokus** — mudah di-test & di-reuse
- **Naming jelas** — \`Header\`, \`Sidebar\`, \`ProductCard\`

### Contoh komposisi kompleks

\`\`\`jsx
function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Sidebar />
        <Content />
      </main>
      <Footer />
    </div>
  );
}
\`\`\`

> **Component thinking** adalah skill utama React — ubah cara pandang dari "halaman" ke "blok bangunan".
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Komponen dasar ===
function Tombol({ label, onClick, warna = "merah" }) {
  const warnaClass = warna === "merah" ? "btn-merah" : "btn-hijau";
  return <button className={warnaClass} onClick={onClick}>{label}</button>;
}

function Kartu({ judul, children }) {
  return (
    <div className="kartu">
      <h3 className="kartu-judul">{judul}</h3>
      <div className="kartu-body">{children}</div>
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>⚔️ Code Quest</h1>
      <nav>
        <a href="#">Beranda</a>
        <a href="#">Roadmap</a>
      </nav>
    </header>
  );
}

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Kartu judul="Dunia 1: HTML">
          <p>Hari 1-10 · Fondasi web</p>
          <Tombol label="Buka" onClick={() => alert("Membuka...")} />
        </Kartu>
        <Kartu judul="Dunia 2: CSS">
          <p>Hari 11-25 · Styling & layout</p>
          <Tombol label="Buka" warna="hijau" onClick={() => alert("Membuka...")} />
        </Kartu>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'Komponen dengan props, children, dan komposisi kompleks.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Buat komponen \`Tombol\` dengan props label & onClick
2. Buat komponen \`Kartu\` dengan children
3. Komposisi: \`<Kartu><Tombol /></Kartu>\`
4. Buat \`Header\` dan \`Footer\` komponen
5. App yang merangkai semua komponen

**Target:** paham component composition dan children prop.`,
  tantangan: 'Buat komponen \`Avatar\` yang menerima src & nama — tampilkan gambar + fallback inisial.',
  subTugas: [
    'Pahami function component',
    'Pahami props & children',
    'Pahami komposisi komponen',
    'Pecah UI menjadi komponen kecil',
    'Tulis catatan: kapan pecah komponen',
  ],
  referensi: [
    { judul: 'React Docs — Components', url: 'https://react.dev/learn/your-first-component' },
    { judul: 'React Docs — Composition', url: 'https://react.dev/learn/passing-props-to-a-component' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.app { max-width: 600px; margin: 0 auto; font-family: 'Montserrat', sans-serif; }
.header { background: #6E0B10; color: #fff; padding: 16px 24px; border-radius: 12px; margin-bottom: 20px; }
.header h1 { margin: 0; font-size: 1.2rem; }
.header nav a { color: #F3DDD8; text-decoration: none; margin-right: 16px; }
.kartu { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; margin-bottom: 12px; }
.kartu-judul { color: #6E0B10; margin-top: 0; }
.kartu-body { margin-top: 8px; }
.btn-merah { background: #C62828; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 700; }
.btn-hijau { background: #2EC866; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 700; }
footer { text-align: center; color: #6B7280; font-size: .85rem; margin-top: 24px; }
`,
    starterJS: `function Tombol({ label, onClick, warna = "merah" }) {
  const warnaClass = warna === "merah" ? "btn-merah" : "btn-hijau";
  return <button className={warnaClass} onClick={onClick}>{label}</button>;
}

function Kartu({ judul, children }) {
  return (
    <div className="kartu">
      <h3 className="kartu-judul">{judul}</h3>
      <div className="kartu-body">{children}</div>
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>⚔️ Code Quest</h1>
      <nav><a href="#">Beranda</a><a href="#">Roadmap</a><a href="#">Catatan</a></nav>
    </header>
  );
}

function Footer() {
  return <footer>© 2026 Code Quest — 180 Hari Full Stack</footer>;
}

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Kartu judul="Dunia 1: HTML">
          <p>Hari 1-10 · Fondasi web ✓</p>
          <Tombol label="Buka" onClick={() => alert("Membuka HTML...")} />
        </Kartu>
        <Kartu judul="Dunia 2: CSS">
          <p>Hari 11-25 · Styling & layout ✓</p>
          <Tombol label="Buka" warna="hijau" onClick={() => alert("Membuka CSS...")} />
        </Kartu>
        <Kartu judul="Dunia 3: JavaScript">
          <p>Hari 26-37 · Interaktivitas ✓</p>
          <Tombol label="Buka" onClick={() => alert("Membuka JS...")} />
        </Kartu>
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 74 ---------- */
CQ_DAY({
  hari: 74,
  judul: 'Props',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Mengoper data ke komponen lewat props.',
  teori: `
## Props = "parameter" untuk komponen

Props (properties) adalah cara mengoper data dari parent ke child component — membuat komponen reusable.

### Cara kerja props

\`\`\`jsx
function Sapaan({ nama, umur }) {
  return <p>Halo {nama}, umur {umur}</p>;
}

// Pakai komponen dengan props
<Sapaan nama="Raka" umur={20} />
\`\`\`

### Props types

\`\`\`jsx
// String
<Badge text="Baru" />

// Number
<Progress value={75} />

// Boolean
<Button disabled={true} />

// Function
<Button onClick={() => alert("Klik!")} />

// Object
<User user={{ nama: "Raka", level: 5 }} />

// Array
<List items={["a", "b", "c"]} />
\`\`\`

### Props dengan default value

\`\`\`jsx
function Tombol({ label = "Klik", warna = "merah" }) {
  return <button className={warna}>{label}</button>;
}

<Tombol />                    // label="Klik", warna="merah"
<Tombol label="Simpan" />     // label="Simpan"
<Tombol warna="hijau" />      // warna="hijau"
\`\`\`

### Props adalah read-only!

\`\`\`jsx
function Komponen({ nilai }) {
  // ❌ Jangan ubah props!
  // nilai = 100; // Error!
  return <p>{nilai}</p>;
}
\`\`\`

> **Props down, events up** — data mengalir dari parent ke child via props, perubahan dikirim via callback functions.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Props examples ===
function Badge({ text, warna = "kuning" }) {
  const warnaClass = {
    kuning: "badge-kuning",
    hijau: "badge-hijau",
    merah: "badge-merah",
    abu: "badge-abu",
  }[warna] || "badge-kuning";
  
  return <span className={"badge " + warnaClass}>{text}</span>;
}

function Progress({ value, max = 100, label }) {
  const percent = Math.min(100, (value / max) * 100);
  return (
    <div className="progress">
      {label && <span className="progress-label">{label}</span>}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: percent + "%" }}></div>
      </div>
      <span className="progress-text">{value}/{max}</span>
    </div>
  );
}

function App() {
  return (
    <div>
      <h2>Badges</h2>
      <Badge text="Baru!" warna="merah" />
      <Badge text="Pro" warna="hijau" />
      <Badge text="Beta" warna="kuning" />
      <Badge text="Old" warna="abu" />
      
      <h2>Progress</h2>
      <Progress value={75} label="HTML" />
      <Progress value={45} label="CSS" />
      <Progress value={20} label="JavaScript" />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'Props dengan berbagai tipe: string, number, boolean, object, function.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Komponen \`Badge\` dengan props text & warna
2. Komponen \`Progress\` dengan props value & max
3. Props dengan default value
4. Pass function sebagai prop (onClick)
5. Coba pass object/array sebagai props

**Target:** paham props dan bisa membuat komponen reusable.`,
  tantangan: 'Buat komponen \`UserCard\` yang menerima user object — tampilkan avatar, nama, level.',
  subTugas: [
    'Pahami props sebagai parameter komponen',
    'Pahami berbagai tipe props',
    'Pahami default props',
    'Pahami props read-only',
    'Tulis catatan: props vs state',
  ],
  referensi: [
    { judul: 'React Docs — Props', url: 'https://react.dev/learn/passing-props-to-a-component' },
    { judul: 'React Docs — Props default', url: 'https://react.dev/reference/react/Component#props' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.badge { display: inline-block; padding: 4px 12px; border-radius: 99px; font-size: .8rem; font-weight: 700; margin: 4px; }
.badge-kuning { background: #FFC20E; color: #3A0A0C; }
.badge-hijau { background: #2EC866; color: #fff; }
.badge-merah { background: #C62828; color: #fff; }
.badge-abu { background: #6B7280; color: #fff; }
.progress { margin: 12px 0; }
.progress-label { font-weight: 700; font-size: .85rem; }
.progress-bar { height: 12px; background: #E7E0D2; border-radius: 99px; overflow: hidden; margin: 4px 0; }
.progress-fill { height: 100%; background: #C62828; transition: width .3s; }
.progress-text { font-size: .8rem; color: #6B7280; }
h2 { color: #6E0B10; margin-top: 24px; }
`,
    starterJS: `function Badge({ text, warna = "kuning" }) {
  const warnaClass = { kuning: "badge-kuning", hijau: "badge-hijau", merah: "badge-merah", abu: "badge-abu" }[warna] || "badge-kuning";
  return <span className={"badge " + warnaClass}>{text}</span>;
}

function Progress({ value, max = 100, label }) {
  const percent = Math.min(100, (value / max) * 100);
  return (
    <div className="progress">
      {label && <span className="progress-label">{label}</span>}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: percent + "%" }}></div>
      </div>
      <span className="progress-text">{value}/{max}</span>
    </div>
  );
}

function App() {
  return (
    <div>
      <h2>Badges</h2>
      <Badge text="Baru!" warna="merah" />
      <Badge text="Pro" warna="hijau" />
      <Badge text="Beta" warna="kuning" />
      <Badge text="Old" warna="abu" />
      
      <h2>Progress</h2>
      <Progress value={75} label="HTML" />
      <Progress value={45} label="CSS" />
      <Progress value={20} label="JavaScript" />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 75 ---------- */
CQ_DAY({
  hari: 75,
  judul: 'State: useState',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'State lokal komponen dan re-render otomatis.',
  teori: `
## useState = memori komponen

Props = data dari luar (read-only). **State** = data internal komponen yang bisa berubah — dan UI auto-update!

### useState basics

\`\`\`jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>−</button>
    </div>
  );
}
\`\`\`

### Cara kerja

1. \`useState(0)\` → return \`[value, setter]\`
2. \`count\` = nilai saat ini
3. \`setCount\` = function untuk update
4. Setiap \`setCount\` → React re-render komponen!

### State dengan berbagai tipe

\`\`\`jsx
const [nama, setNama] = useState("Raka");        // string
const [umur, setUmur] = useState(20);            // number
const [aktif, setAktif] = useState(true);        // boolean
const [items, setItems] = useState([]);          // array
const [user, setUser] = useState(null);          // object/null
\`\`\`

### Update state dengan array/object

\`\`\`jsx
// ❌ SALAH — mutate langsung
items.push("baru");  // tidak trigger re-render!

// ✅ BENAR — immutable update
setItems([...items, "baru"]);
setUser({ ...user, nama: "Baru" });
\`\`\`

### Multiple state

\`\`\`jsx
function Form() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  
  return (
    <form>
      <input value={nama} onChange={e => setNama(e.target.value)} />
      <input value={email} onChange={e => setEmail(e.target.value)} />
      {error && <p className="error">{error}</p>}
    </form>
  );
}
\`\`\`

> **State adalah jantung React** — setiap interaksi UI = update state → re-render → UI baru.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div className="counter">
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>−1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  
  function tambahTodo() {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), teks: input, selesai: false }]);
    setInput("");
  }
  
  function toggleTodo(id) {
    setTodos(todos.map(t => 
      t.id === id ? { ...t, selesai: !t.selesai } : t
    ));
  }
  
  return (
    <div>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={tambahTodo}>Tambah</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} onClick={() => toggleTodo(todo.id)}>
            <span style={{ textDecoration: todo.selesai ? "line-through" : "none" }}>
              {todo.teks}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <div>
      <Counter />
      <TodoList />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'useState untuk counter dan todo list — state management dasar React.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Counter dengan useState (increment, decrement, reset)
2. Input dengan useState (controlled input)
3. Todo list dengan useState (tambah, toggle)
4. Multiple state dalam satu komponen
5. Immutable update untuk array/object

**Target:** paham useState dan re-render otomatis React.`,
  tantangan: 'Buat "like button" — klik untuk tambah like, tampilkan jumlah dengan animasi.',
  subTugas: [
    'Pahami useState hook',
    'Pahami [value, setter] pattern',
    'Pahami re-render otomatis',
    'Pahami immutable updates',
    'Tulis catatan: state vs props',
  ],
  referensi: [
    { judul: 'React Docs — useState', url: 'https://react.dev/reference/react/useState' },
    { judul: 'React Docs — State', url: 'https://react.dev/learn/state-a-components-memory' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.counter { text-align: center; margin-bottom: 30px; }
.counter h2 { color: #6E0B10; }
.counter button { background: #C62828; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; margin: 4px; cursor: pointer; font-weight: 700; }
.todo { max-width: 400px; }
.todo input { padding: 10px; border: 2px solid #E7E0D2; border-radius: 8px; width: 200px; }
.todo button { background: #C62828; color: #fff; border: none; padding: 10px 16px; border-radius: 8px; cursor: pointer; font-weight: 700; }
.todo li { padding: 8px; cursor: pointer; border-bottom: 1px solid #E7E0D2; }
.todo li:hover { background: #FDF3E1; }
`,
    starterJS: `const { useState } = React;

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div className="counter">
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>−1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  
  function tambahTodo() {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), teks: input, selesai: false }]);
    setInput("");
  }
  
  function toggleTodo(id) {
    setTodos(todos.map(t => 
      t.id === id ? { ...t, selesai: !t.selesai } : t
    ));
  }
  
  function hapusTodo(id) {
    setTodos(todos.filter(t => t.id !== id));
  }
  
  return (
    <div className="todo">
      <input 
        value={input} 
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && tambahTodo()}
        placeholder="Tambah tugas..."
      />
      <button onClick={tambahTodo}>Tambah</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} onClick={() => toggleTodo(todo.id)}>
            <span style={{ textDecoration: todo.selesai ? "line-through" : "none", flex: 1 }}>
              {todo.teks}
            </span>
            <button onClick={(e) => { e.stopPropagation(); hapusTodo(todo.id); }} style={{ background: "#E63946", marginLeft: 8 }}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <div>
      <Counter />
      <TodoList />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 76 ---------- */
CQ_DAY({
  hari: 76,
  judul: 'Events di React',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'onClick, onChange, form handling — perbedaan dengan vanilla JS.',
  teori: `
## Events di React = lebih deklaratif

React pakai **synthetic events** — wrapper untuk browser events yang lebih konsisten.

### Perbedaan dengan vanilla JS

| Vanilla JS | React |
|------------|-------|
| \`addEventListener("click", fn)\` | \`onClick={fn}\` |
| \`getElementById("btn")\` | Tidak perlu! |
| \`e.target.value\` | \`e.target.value\` (sama) |
| \`preventDefault()\` | \`e.preventDefault()\` (sama) |

### Event handlers

\`\`\`jsx
function App() {
  function handleClick() {
    alert("Diklik!");
  }
  
  function handleChange(e) {
    console.log("Value:", e.target.value);
  }
  
  return (
    <div>
      <button onClick={handleClick}>Klik</button>
      <input onChange={handleChange} />
      <button onClick={() => alert("Inline!")}>Inline</button>
    </div>
  );
}
\`\`\`

### Form handling

\`\`\`jsx
function Form() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  
  function handleSubmit(e) {
    e.preventDefault();  // cegah reload!
    console.log("Submit:", { nama, email });
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={nama} 
        onChange={e => setNama(e.target.value)}
        placeholder="Nama"
      />
      <input 
        value={email} 
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
      />
      <button type="submit">Submit</button>
    </form>
  );
}
\`\`\`

### Event types umum

\`onClick\`, \`onChange\`, \`onSubmit\`, \`onKeyDown\`, \`onMouseEnter\`, \`onFocus\`, \`onBlur\`

> **Controlled components** — input value selalu dari state, onChange update state. Ini membuat form predictable.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `const { useState } = React;

function App() {
  const [count, setCount] = useState(0);
  const [nama, setNama] = useState("");
  const [hovered, setHovered] = useState(false);
  
  function handleClick() {
    setCount(count + 1);
    console.log("Clicked! Count:", count + 1);
  }
  
  function handleSubmit(e) {
    e.preventDefault();
    alert("Form submitted: " + nama);
  }
  
  return (
    <div>
      <h2>Events di React</h2>
      
      {/* onClick */}
      <button onClick={handleClick}>Klik saya ({count})</button>
      
      {/* onChange */}
      <input 
        value={nama}
        onChange={e => setNama(e.target.value)}
        placeholder="Ketik nama..."
      />
      <p>Kamu mengetik: {nama}</p>
      
      {/* onSubmit */}
      <form onSubmit={handleSubmit}>
        <input placeholder="Form input" />
        <button type="submit">Submit</button>
      </form>
      
      {/* onMouseEnter/Leave */}
      <div 
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ padding: 20, background: hovered ? "#FFE5E5" : "#FDF3E1", borderRadius: 8 }}
      >
        {hovered ? "Hovered!" : "Hover saya"}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'Event handling React: onClick, onChange, onSubmit, onMouseEnter/Leave.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. onClick: tombol counter dengan event handler
2. onChange: input controlled dengan state
3. onSubmit: form dengan preventDefault
4. onKeyDown: deteksi Enter untuk submit
5. onMouseEnter/Leave: hover effects

**Target:** paham event handling React dan controlled components.`,
  tantangan: 'Buat "keyboard shortcuts" — tekan "n" untuk next, "p" untuk prev (seperti website ini!).',
  subTugas: [
    'Pahami event handlers di React',
    'Pahami controlled components',
    'Pahami onSubmit + preventDefault',
    'Pahami keyboard events',
    'Tulis catatan: React events vs vanilla JS',
  ],
  referensi: [
    { judul: 'React Docs — Events', url: 'https://react.dev/learn/responding-to-events' },
    { judul: 'React Docs — Forms', url: 'https://react.dev/learn/manipulating-the-dom-with-refs' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `button { background: #C62828; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 700; margin: 4px; }
input { padding: 10px; border: 2px solid #E7E0D2; border-radius: 8px; font-size: 1rem; margin: 4px; }
form { margin: 12px 0; }
.hover-box { transition: background .2s; border-radius: 8px; }
h2 { color: #6E0B10; }
`,
    starterJS: `const { useState } = React;

function App() {
  const [count, setCount] = useState(0);
  const [nama, setNama] = useState("");
  const [hovered, setHovered] = useState(false);
  
  function handleSubmit(e) {
    e.preventDefault();
    alert("Halo, " + nama + "!");
  }
  
  return (
    <div>
      <h2>Events di React</h2>
      
      <button onClick={() => setCount(count + 1)}>Klik: {count}</button>
      <button onClick={() => setCount(0)}>Reset</button>
      
      <p>Ketik nama: <input value={nama} onChange={e => setNama(e.target.value)} placeholder="Nama..." /></p>
      <p>Halo, {nama || "..."}!</p>
      
      <form onSubmit={handleSubmit}>
        <input placeholder="Form input" />
        <button type="submit">Submit</button>
      </form>
      
      <div 
        className="hover-box"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ padding: 20, background: hovered ? "#FFE5E5" : "#FDF3E1", cursor: "pointer" }}
      >
        {hovered ? "🎉 Hovered!" : "🖱️ Hover saya"}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 77 ---------- */
CQ_DAY({
  hari: 77,
  judul: 'Conditional Rendering',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Menampilkan elemen berdasarkan kondisi: &&, ternary, early return.',
  teori: `
## Conditional Rendering = UI berdasarkan kondisi

React bisa menampilkan/menyembunyikan elemen berdasarkan state — declarative dan clean.

### Tiga cara utama

**1. Ternary operator \`? :\`**

\`\`\`jsx
{isLoggedIn ? <Dashboard /> : <LoginForm />}
\`\`\`

**2. Logical AND \`&&\`**

\`\`\`jsx
{notifications > 0 && <Badge count={notifications} />}
{error && <p className="error">{error}</p>}
\`\`\`

**3. Early return**

\`\`\`jsx
function UserProfile({ user }) {
  if (!user) return <p>Loading...</p>;
  if (user.error) return <p>Error!</p>;
  return <div>Profil {user.nama}</div>;
}
\`\`\`

### Contoh lengkap

\`\`\`jsx
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [count, setCount] = useState(0);
  
  return (
    <div>
      {isLoggedIn ? (
        <div>
          <h1>Dashboard</h1>
          <p>Selamat datang!</p>
          <button onClick={() => setIsLoggedIn(false)}>Logout</button>
        </div>
      ) : (
        <div>
          <h1>Login</h1>
          <button onClick={() => setIsLoggedIn(true)}>Login</button>
        </div>
      )}
      
      {count > 0 && <p>Ada {count} notifikasi</p>}
      {count === 0 && <p>Tidak ada notifikasi</p>}
    </div>
  );
}
\`\`\`

### Tips

- \`&&\` untuk "tampilkan jika true" (tapi hati-hati dengan 0!)
- \`? :\` untuk "pilih antara dua"
- Early return untuk loading/error states

> **0 && <div/>** = 0 (bukan false!) — pakai \`count > 0 &&\` bukan \`count &&\`
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `const { useState } = React;

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  
  return (
    <div>
      {/* Auth toggle */}
      {isLoggedIn ? (
        <div className="card">
          <h2>Dashboard</h2>
          <p>Selamat datang kembali!</p>
          <button onClick={() => setIsLoggedIn(false)}>Logout</button>
        </div>
      ) : (
        <div className="card">
          <h2>Login</h2>
          <button onClick={() => setIsLoggedIn(true)}>Login</button>
        </div>
      )}
      
      {/* Notifications */}
      {count > 0 && <p className="notif">🔔 {count} notifikasi baru</p>}
      {count === 0 && <p className="no-notif">Tidak ada notifikasi</p>}
      
      {/* Loading state */}
      {loading ? <p>Loading...</p> : <p>Data siap</p>}
      
      <button onClick={() => setCount(count + 1)}>+ Notif</button>
      <button onClick={() => setCount(0)}>Clear</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'Conditional rendering: ternary, &&, dan early return patterns.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Ternary: \`{kondisi ? <A /> : <B />}\`
2. Logical AND: \`{kondisi && <div />}\`
3. Early return untuk loading state
4. Toggle login/logout dengan conditional
5. Badge notifikasi dengan \`count > 0 &&\`

**Target:** paham 3 cara conditional rendering dan kapan pakai masing-masing.`,
  tantangan: 'Buat "accordion" — klik untuk expand/collapse konten dengan conditional rendering.',
  subTugas: [
    'Pahami ternary operator',
    'Pahami logical AND &&',
    'Pahami early return pattern',
    'Pahami gotcha: 0 && <div/>',
    'Tulis catatan: conditional rendering patterns',
  ],
  referensi: [
    { judul: 'React Docs — Conditional rendering', url: 'https://react.dev/learn/conditional-rendering' },
    { judul: 'React Docs — Logical AND', url: 'https://react.dev/learn/conditional-rendering#logical-and-operator-' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.card { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 20px; margin-bottom: 16px; }
h2 { color: #6E0B10; margin-top: 0; }
button { background: #C62828; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 700; margin: 4px; }
.notif { background: #FFF6D6; padding: 10px; border-radius: 8px; }
.no-notif { color: #6B7280; }
`,
    starterJS: `const { useState } = React;

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  
  return (
    <div>
      {isLoggedIn ? (
        <div className="card">
          <h2>Dashboard</h2>
          <p>Selamat datang kembali!</p>
          <button onClick={() => setIsLoggedIn(false)}>Logout</button>
        </div>
      ) : (
        <div className="card">
          <h2>Login</h2>
          <button onClick={() => setIsLoggedIn(true)}>Login</button>
        </div>
      )}
      
      {count > 0 && <p className="notif">🔔 {count} notifikasi baru</p>}
      {count === 0 && <p className="no-notif">Tidak ada notifikasi</p>}
      
      <button onClick={() => setCount(count + 1)}>+ Notif</button>
      <button onClick={() => setCount(0)}>Clear</button>
      <button onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Simulasi Loading</button>
      
      {loading ? <p>Loading...</p> : <p>Data siap</p>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 78 ---------- */
CQ_DAY({
  hari: 78,
  judul: 'Lists & Keys',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Render array data dengan .map() dan pentingnya key.',
  teori: `
## Lists = render array data

React bisa render array menjadi list UI — dengan \`.map()\` dan \`key\` prop.

### Basic list rendering

\`\`\`jsx
function List() {
  const items = ["Apel", "Jeruk", "Mangga"];
  
  return (
    <ul>
      {items.map(item => <li>{item}</li>)}
    </ul>
  );
}
\`\`\`

### Key prop — WAJIB!

\`\`\`jsx
// ❌ SALAH — tidak ada key
{items.map(item => <li>{item}</li>)}

// ✅ BENAR — dengan key unik
{items.map((item, index) => <li key={index}>{item}</li>)}
{items.map(item => <li key={item.id}>{item.nama}</li>)}
\`\`\`

**Kenapa key penting?** React pakai key untuk tracking element — tanpa key, React bingung mana yang berubah → bug & performa buruk.

### Key yang baik

- ✅ ID unik dari data (database id, uuid)
- ✅ Index array (hanya jika list statis/tidak berubah)
- ❌ Random number (berubah setiap render!)
- ❌ Index jika list bisa reorder/filter

### List dengan objects

\`\`\`jsx
const products = [
  { id: 1, nama: "Keyboard", harga: 500000 },
  { id: 2, nama: "Mouse", harga: 250000 },
  { id: 3, nama: "Monitor", harga: 1500000 },
];

function ProductList() {
  return (
    <div>
      {products.map(product => (
        <div key={product.id} className="product">
          <h3>{product.nama}</h3>
          <p>Rp {product.harga.toLocaleString("id-ID")}</p>
        </div>
      ))}
    </div>
  );
}
\`\`\`

### Conditional list

\`\`\`jsx
{items.length === 0 ? <p>Belum ada item</p> : items.map(...) }
\`\`\`

> **Key adalah aturan #1 React** — selalu tambahkan key untuk list elements. Warning di console = bug!
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `const { useState } = React;

function App() {
  const [items, setItems] = useState([
    { id: 1, nama: "Apel", harga: 5000 },
    { id: 2, nama: "Jeruk", harga: 8000 },
    { id: 3, nama: "Mangga", harga: 12000 },
  ]);
  const [input, setInput] = useState("");
  
  function tambahItem() {
    if (!input.trim()) return;
    setItems([...items, { id: Date.now(), nama: input, harga: 0 }]);
    setInput("");
  }
  
  function hapusItem(id) {
    setItems(items.filter(item => item.id !== id));
  }
  
  return (
    <div>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Tambah item..." />
      <button onClick={tambahItem}>Tambah</button>
      
      {items.length === 0 ? (
        <p>Belum ada item</p>
      ) : (
        <ul>
          {items.map(item => (
            <li key={item.id}>
              <span>{item.nama} — Rp {item.harga.toLocaleString("id-ID")}</span>
              <button onClick={() => hapusItem(item.id)}>×</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'List rendering dengan key, tambah/hapus item, conditional empty state.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Render array items dengan \`.map()\`
2. Tambahkan key prop (index atau id)
3. List dengan objects: nama, harga, id
4. Conditional: empty state jika array kosong
5. Tambah/hapus item dengan key yang stabil

**Target:** paham list rendering dan pentingnya key prop.`,
  tantangan: 'Buat "sortable list" — tombol up/down untuk reorder items (key harus stabil!).',
  subTugas: [
    'Pahami .map() untuk render list',
    'Pahami key prop dan kenapa penting',
    'Pahami key yang baik vs buruk',
    'Pahami conditional list rendering',
    'Tulis catatan: key rules',
  ],
  referensi: [
    { judul: 'React Docs — Lists', url: 'https://react.dev/learn/rendering-lists' },
    { judul: 'React Docs — Keys', url: 'https://react.dev/learn/preserving-and-resetting-state' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `input { padding: 10px; border: 2px solid #E7E0D2; border-radius: 8px; }
button { background: #C62828; color: #fff; border: none; padding: 10px 16px; border-radius: 8px; cursor: pointer; font-weight: 700; margin-left: 8px; }
ul { list-style: none; padding: 0; }
li { display: flex; justify-content: space-between; align-items: center; padding: 10px; border-bottom: 1px solid #E7E0D2; }
li span { flex: 1; }
li button { background: #E63946; margin: 0; }
.empty { color: #6B7280; font-style: italic; }
`,
    starterJS: `const { useState } = React;

function App() {
  const [items, setItems] = useState([
    { id: 1, nama: "Apel", harga: 5000 },
    { id: 2, nama: "Jeruk", harga: 8000 },
    { id: 3, nama: "Mangga", harga: 12000 },
  ]);
  const [input, setInput] = useState("");
  
  function tambahItem() {
    if (!input.trim()) return;
    setItems([...items, { id: Date.now(), nama: input, harga: Math.floor(Math.random() * 10000) + 1000 }]);
    setInput("");
  }
  
  function hapusItem(id) {
    setItems(items.filter(item => item.id !== id));
  }
  
  return (
    <div>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Tambah item..." />
      <button onClick={tambahItem}>Tambah</button>
      
      {items.length === 0 ? (
        <p className="empty">Belum ada item — tambah sesuatu!</p>
      ) : (
        <ul>
          {items.map(item => (
            <li key={item.id}>
              <span>{item.nama} — Rp {item.harga.toLocaleString("id-ID")}</span>
              <button onClick={() => hapusItem(item.id)}>×</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 79 ---------- */
CQ_DAY({
  hari: 79,
  judul: 'Forms di React',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Controlled components, onSubmit, validasi form React.',
  teori: `
## Forms di React = controlled components

Setiap input terhubung ke state — value dari state, onChange update state. Form jadi predictable.

### Controlled input

\`\`\`jsx
function Form() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  
  return (
    <form>
      <input 
        value={nama} 
        onChange={e => setNama(e.target.value)}
        placeholder="Nama"
      />
      <input 
        value={email} 
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
      />
    </form>
  );
}
\`\`\`

### Form submit

\`\`\`jsx
function Form() {
  const [nama, setNama] = useState("");
  const [error, setError] = useState("");
  
  function handleSubmit(e) {
    e.preventDefault();  // cegah reload!
    if (!nama.trim()) {
      setError("Nama wajib diisi!");
      return;
    }
    setError("");
    alert("Halo, " + nama);
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={nama} 
        onChange={e => setNama(e.target.value)}
        placeholder="Nama"
      />
      {error && <p className="error">{error}</p>}
      <button type="submit">Submit</button>
    </form>
  );
}
\`\`\`

### Multiple inputs

\`\`\`jsx
function Form() {
  const [form, setForm] = useState({ nama: "", email: "", pesan: "" });
  
  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }
  
  return (
    <form>
      <input name="nama" value={form.nama} onChange={handleChange} />
      <input name="email" value={form.email} onChange={handleChange} />
      <textarea name="pesan" value={form.pesan} onChange={handleChange} />
    </form>
  );
}
\`\`\`

### Checkbox & select

\`\`\`jsx
<input type="checkbox" checked={setuju} onChange={e => setSetuju(e.target.checked)} />
<select value={warna} onChange={e => setWarna(e.target.value)}>
  <option value="merah">Merah</option>
  <option value="hijau">Hijau</option>
</select>
\`\`\`

> **Controlled components** adalah pola React — semua input state-driven, validation mudah, data selalu sync.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `const { useState } = React;

function Form() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    pesan: "",
    setuju: false,
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
    // Clear error saat user mengetik
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  }
  
  function validate() {
    const newErrors = {};
    if (!form.nama.trim()) newErrors.nama = "Nama wajib diisi";
    if (!form.email.includes("@")) newErrors.email = "Email tidak valid";
    if (!form.pesan.trim()) newErrors.pesan = "Pesan wajib diisi";
    if (!form.setuju) newErrors.setuju = "Harus menyetujui";
    return newErrors;
  }
  
  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      console.log("Form valid:", form);
    }
  }
  
  if (submitted) {
    return <div className="success">✅ Terima kasih, {form.nama}!</div>;
  }
  
  return (
    <form onSubmit={handleSubmit} className="form">
      <div>
        <label>Nama</label>
        <input name="nama" value={form.nama} onChange={handleChange} />
        {errors.nama && <p className="error">{errors.nama}</p>}
      </div>
      <div>
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>
      <div>
        <label>Pesan</label>
        <textarea name="pesan" value={form.pesan} onChange={handleChange} />
        {errors.pesan && <p className="error">{errors.pesan}</p>}
      </div>
      <div>
        <label>
          <input type="checkbox" name="setuju" checked={form.setuju} onChange={handleChange} />
          Saya setuju
        </label>
        {errors.setuju && <p className="error">{errors.setuju}</p>}
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Form />);`,
      penjelasan: 'Form lengkap dengan validasi, error handling, dan success state.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Controlled input dengan useState
2. Multiple inputs dengan satu state object
3. Form submit dengan preventDefault
4. Validasi sederhana (required fields)
5. Error messages per field
6. Success state setelah submit

**Target:** form React yang validated dan user-friendly.`,
  tantangan: 'Buat "multi-step form" — step 1 (nama), step 2 (email), step 3 (review) dengan next/back buttons.',
  subTugas: [
    'Pahami controlled components',
    'Pahami form state management',
    'Pahami validation patterns',
    'Pahami error display',
    'Tulis catatan: controlled vs uncontrolled',
  ],
  referensi: [
    { judul: 'React Docs — Forms', url: 'https://react.dev/learn/manipulating-the-dom-with-refs' },
    { judul: 'React Docs — Controlled inputs', url: 'https://react.dev/reference/react-dom/components/input' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.form { max-width: 400px; }
.form label { display: block; font-weight: 700; margin: 12px 0 4px; color: #1F2937; }
.form input, .form textarea { width: 100%; padding: 10px; border: 2px solid #E7E0D2; border-radius: 8px; font-size: 1rem; box-sizing: border-box; }
.form textarea { height: 80px; resize: vertical; }
.form button { margin-top: 16px; background: #C62828; color: #fff; border: none; padding: 12px 24px; border-radius: 8px; font-weight: 700; cursor: pointer; }
.error { color: #E63946; font-size: .85rem; margin: 4px 0; }
.success { background: #E5F9EC; color: #2EC866; padding: 20px; border-radius: 12px; text-align: center; font-weight: 700; }
`,
    starterJS: `const { useState } = React;

function Form() {
  const [form, setForm] = useState({ nama: "", email: "", pesan: "", setuju: false });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  }
  
  function validate() {
    const newErrors = {};
    if (!form.nama.trim()) newErrors.nama = "Nama wajib diisi";
    if (!form.email.includes("@")) newErrors.email = "Email tidak valid";
    if (!form.pesan.trim()) newErrors.pesan = "Pesan wajib diisi";
    if (!form.setuju) newErrors.setuju = "Harus menyetujui";
    return newErrors;
  }
  
  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) setSubmitted(true);
  }
  
  if (submitted) return <div className="success">✅ Terima kasih, {form.nama}!</div>;
  
  return (
    <form onSubmit={handleSubmit} className="form">
      <div>
        <label>Nama</label>
        <input name="nama" value={form.nama} onChange={handleChange} />
        {errors.nama && <p className="error">{errors.nama}</p>}
      </div>
      <div>
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>
      <div>
        <label>Pesan</label>
        <textarea name="pesan" value={form.pesan} onChange={handleChange} />
        {errors.pesan && <p className="error">{errors.pesan}</p>}
      </div>
      <div>
        <label>
          <input type="checkbox" name="setuju" checked={form.setuju} onChange={handleChange} />
          Saya setuju
        </label>
        {errors.setuju && <p className="error">{errors.setuju}</p>}
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Form />);`,
  },
}),

/* ---------- HARI 80 ---------- */
CQ_DAY({
  hari: 80,
  judul: 'useEffect',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Side effect: fetch data, timer, cleanup function.',
  teori: `
## useEffect = "efek samping" komponen

React components harus pure (hanya render UI). Tapi kadang kita butuh side effects: fetch data, timer, DOM manipulation — itu tugas \`useEffect\`.

### useEffect basics

\`\`\`jsx
import { useEffect } from "react";

function App() {
  useEffect(() => {
    console.log("Component mounted!");
    // Cleanup (opsional)
    return () => console.log("Component unmounted!");
  }, []);  // dependency array
  
  return <h1>Hello!</h1>;
}
\`\`\`

### Dependency array

\`\`\`jsx
useEffect(() => { ... }, []);        // sekali saat mount
useEffect(() => { ... });            // setiap render
useEffect(() => { ... }, [count]);   // saat count berubah
\`\`\`

### Contoh: timer

\`\`\`jsx
function Clock() {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    // Cleanup: stop interval saat unmount
    return () => clearInterval(interval);
  }, []);
  
  return <p>{time.toLocaleTimeString()}</p>;
}
\`\`\`

### Contoh: fetch data

\`\`\`jsx
function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);  // sekali saat mount
  
  if (loading) return <p>Loading...</p>;
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
\`\`\`

### Rules of Hooks

- Hanya dipanggil di top-level component/function
- Tidak di dalam conditions/loops
- Nama selalu mulai \`use\` (useState, useEffect, dll)

> **useEffect adalah cara React "keluar" dari pure rendering** — untuk integrasi dengan dunia luar.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `const { useState, useEffect } = React;

function Clock() {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval); // cleanup!
  }, []);
  
  return (
    <div>
      <h2>Jam</h2>
      <p style={{ fontSize: "2rem", fontFamily: "monospace" }}>
        {time.toLocaleTimeString("id-ID")}
      </p>
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);
  
  // Effect saat count berubah
  useEffect(() => {
    console.log("Count berubah:", count);
    document.title = \`Count: \${count}\`;
  }, [count]);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}

function App() {
  return (
    <div>
      <Clock />
      <Counter />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'useEffect untuk timer, cleanup function, dan dependency array.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. useEffect dengan [] — jalan sekali saat mount
2. useEffect dengan [dependency] — jalan saat dependency berubah
3. Timer dengan setInterval + cleanup clearInterval
4. Fetch data dengan useEffect + loading state
5. Update document.title saat state berubah

**Target:** paham useEffect lifecycle dan cleanup pattern.`,
  tantangan: 'Buat "window resize listener" — useEffect untuk listen resize event dengan cleanup.',
  subTugas: [
    'Pahami useEffect hook',
    'Pahami dependency array',
    'Pahami cleanup function',
    'Pahami rules of hooks',
    'Tulis catatan: useEffect vs useLayoutEffect',
  ],
  referensi: [
    { judul: 'React Docs — useEffect', url: 'https://react.dev/reference/react/useEffect' },
    { judul: 'React Docs — Synchronizing', url: 'https://react.dev/learn/synchronizing-with-effects' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.clock { text-align: center; margin-bottom: 20px; }
.clock p { font-size: 2rem; font-family: monospace; color: #6E0B10; }
.counter { text-align: center; }
.counter button { background: #C62828; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 700; }
`,
    starterJS: `const { useState, useEffect } = React;

function Clock() {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="clock">
      <h2>🕐 Jam</h2>
      <p>{time.toLocaleTimeString("id-ID")}</p>
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    console.log("Count:", count);
    document.title = \`Count: \${count}\`;
  }, [count]);
  
  return (
    <div className="counter">
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

function App() {
  return (
    <div>
      <Clock />
      <Counter />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 81 ---------- */
CQ_DAY({
  hari: 81,
  judul: 'Fetching Data di React',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'useEffect + fetch/axios untuk data API.',
  teori: `
## Fetching Data = useEffect + async

Pola paling umum di React: fetch data dari API saat component mount.

### Pattern standar

\`\`\`jsx
function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);  // sekali saat mount
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
\`\`\`

### Fetch dengan dependency

\`\`\`jsx
function UserDetail({ userId }) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    fetch(\`https://jsonplaceholder.typicode.com/users/\${userId}\`)
      .then(res => res.json())
      .then(setUser);
  }, [userId]);  // re-fetch saat userId berubah!
  
  if (!user) return <p>Loading...</p>;
  return <div>{user.name} — {user.email}</div>;
}
\`\`\`

### Loading & error states

Selalu handle 3 state:
1. **Loading** — data belum datang
2. **Error** — fetch gagal
3. **Success** — data tersedia

### AbortController (cleanup)

\`\`\`jsx
useEffect(() => {
  const controller = new AbortController();
  
  fetch(url, { signal: controller.signal })
    .then(res => res.json())
    .then(setData);
  
  return () => controller.abort();  // cancel fetch saat unmount
}, [url]);
\`\`\`

> **Fetch di React** adalah pola yang akan kamu pakai di Fase 14 (Full Stack Integration).
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `const { useState, useEffect } = React;

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        setUsers(data.slice(0, 5)); // ambil 5 saja
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);
  
  if (loading) return <p>Loading users...</p>;
  if (error) return <p className="error">Error: {error}</p>;
  
  return (
    <div>
      <h2>Users ({users.length})</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return <Users />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'Fetch data dengan loading/error states — pattern standar React.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Fetch users dari JSONPlaceholder
2. Loading state saat fetch
3. Error handling jika fetch gagal
4. Render list users dengan map + key
5. (Bonus) Fetch posts juga dengan Promise.all

**Target:** paham fetching pattern dan 3 states (loading/error/success).`,
  tantangan: 'Buat "search users" — input yang filter users berdasarkan nama.',
  subTugas: [
    'Pahami fetching pattern di React',
    'Pahami loading/error/success states',
    'Pahami dependency array untuk re-fetch',
    'Pahami AbortController untuk cleanup',
    'Tulis catatan: fetch vs axios',
  ],
  referensi: [
    { judul: 'React Docs — Fetching data', url: 'https://react.dev/learn/synchronizing-with-effects' },
    { judul: 'MDN — Fetch API', url: 'https://developer.mozilla.org/id/docs/Web/API/Fetch_API' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `ul { list-style: none; padding: 0; }
li { padding: 10px; border-bottom: 1px solid #E7E0D2; }
li:hover { background: #FDF3E1; }
.error { color: #E63946; }
.loading { color: #6B7280; }
h2 { color: #6E0B10; }
`,
    starterJS: `const { useState, useEffect } = React;

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        setUsers(data.slice(0, 5));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);
  
  if (loading) return <p className="loading">Loading users...</p>;
  if (error) return <p className="error">Error: {error}</p>;
  
  return (
    <div>
      <h2>Users ({users.length})</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Users />);`,
  },
}),

/* ---------- HARI 82 ---------- */
CQ_DAY({
  hari: 82,
  judul: 'React Router',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Navigasi multi-halaman dalam SPA: BrowserRouter, Routes, Link.',
  teori: `
## React Router = navigasi untuk SPA

Single Page Application (SPA) tidak reload halaman — React Router mengubah URL tanpa reload.

### Setup

\`\`\`bash
npm install react-router-dom
\`\`\`

### Basic routing

\`\`\`jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Beranda</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
\`\`\`

### Dynamic routes

\`\`\`jsx
<Route path="/user/:id" element={<UserDetail />} />
// Akses via useParams()
function UserDetail() {
  const { id } = useParams();
  return <p>User ID: {id}</p>;
}
\`\`\`

### Link vs navigate

\`\`\`jsx
<Link to="/about">About</Link>  // link biasa
const navigate = useNavigate();
navigate("/about");              // programmatic navigation
\`\`\`

### Nested routes

\`\`\`jsx
<Route path="/dashboard" element={<Dashboard />}>
  <Route index element={<DashboardHome />} />
  <Route path="settings" element={<Settings />} />
</Route>
\`\`\`

> **React Router** adalah standar untuk SPA navigation — dipakai di hampir semua React app.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from "react-router-dom";

function Home() {
  return <h1>🏠 Beranda</h1>;
}

function About() {
  return <h1>ℹ️ About</h1>;
}

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  return (
    <div>
      <h1>User #{id}</h1>
      <button onClick={() => navigate("/")}>Kembali</button>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 16, background: "#6E0B10", color: "#fff" }}>
        <Link to="/" style={{ color: "#FFC20E", marginRight: 16 }}>Beranda</Link>
        <Link to="/about" style={{ color: "#FFC20E", marginRight: 16 }}>About</Link>
        <Link to="/user/1" style={{ color: "#FFC20E" }}>User 1</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user/:id" element={<UserDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'React Router: routes, dynamic params, navigation.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Setup BrowserRouter + Routes
2. 3 routes: Home, About, Contact
3. Link component untuk navigasi
4. Dynamic route /user/:id dengan useParams
5. useNavigate untuk programmatic navigation

**Target:** paham routing dasar dan bisa buat multi-page SPA.`,
  tantangan: 'Buat "protected route" — halaman yang hanya bisa diakses jika logged in.',
  subTugas: [
    'Pahami BrowserRouter & Routes',
    'Pahami Route & Link',
    'Pahami dynamic routes & useParams',
    'Pahami useNavigate',
    'Tulis catatan: router vs state-based navigation',
  ],
  referensi: [
    { judul: 'React Router Docs', url: 'https://reactrouter.com/' },
    { judul: 'React Router — Routing', url: 'https://reactrouter.com/en/main/start/declaring-routes' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `nav { padding: 16px; background: #6E0B10; margin-bottom: 20px; }
nav a { color: #FFC20E; text-decoration: none; margin-right: 16px; font-weight: 700; }
nav a:hover { text-decoration: underline; }
.card { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 24px; }
h1 { color: #6E0B10; }
button { background: #C62828; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 700; margin-top: 12px; }
`,
    starterJS: `// NOTE: React Router butuh react-router-dom package
// Di playground ini kita simulasi routing dengan state
const { useState } = React;

function Home() {
  return <div className="card"><h1>🏠 Beranda</h1><p>Selamat datang di Code Quest!</p></div>;
}

function About() {
  return <div className="card"><h1>ℹ️ About</h1><p>180 hari petualangan full stack.</p></div>;
}

function Contact() {
  return <div className="card"><h1>📧 Contact</h1><p>Hubungi kami untuk info lebih lanjut.</p></div>;
}

function UserDetail({ id }) {
  return <div className="card"><h1>User #{id}</h1><p>Detail user akan tampil di sini.</p></div>;
}

function App() {
  const [page, setPage] = useState("home");
  const [userId, setUserId] = useState(1);
  
  function navigate(p) {
    setPage(p);
    window.scrollTo(0, 0);
  }
  
  return (
    <div>
      <nav>
        <a href="#" onClick={(e) => { e.preventDefault(); navigate("home"); }}>Beranda</a>
        <a href="#" onClick={(e) => { e.preventDefault(); navigate("about"); }}>About</a>
        <a href="#" onClick={(e) => { e.preventDefault(); navigate("contact"); }}>Contact</a>
        <a href="#" onClick={(e) => { e.preventDefault(); navigate("user"); }}>User</a>
      </nav>
      
      {page === "home" && <Home />}
      {page === "about" && <About />}
      {page === "contact" && <Contact />}
      {page === "user" && <UserDetail id={userId} />}
      
      {page === "user" && (
        <div style={{ marginTop: 12 }}>
          {[1,2,3].map(id => (
            <button key={id} onClick={() => setUserId(id)} style={{ marginRight: 8 }}>User {id}</button>
          ))}
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 83 ---------- */
CQ_DAY({
  hari: 83,
  judul: 'Context API',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Berbagi state tanpa prop drilling: createContext, useContext.',
  teori: `
## Context API = share state tanpa prop drilling

Bayangkan passing props melalui 5 level komponen — "prop drilling" yang melelahkan. Context API menyelesaikan ini.

### Masalah: Prop Drilling

\`\`\`jsx
<App>
  <Layout>
    <Sidebar>
      <UserMenu user={user} />  {/* user di-pass 3 level! */}
    </Sidebar>
  </Layout>
</App>
\`\`\`

### Solusi: Context

\`\`\`jsx
// 1. Buat context
const ThemeContext = createContext("light");

// 2. Provider di atas
function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Layout />
    </ThemeContext.Provider>
  );
}

// 3. Consumer di bawah — akses langsung!
function Button() {
  const { theme, setTheme } = useContext(ThemeContext);
  return <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>Toggle</button>;
}
\`\`\`

### useContext hook

\`\`\`jsx
const theme = useContext(ThemeContext);
// theme = value yang di-pass ke Provider
\`\`\`

### Context untuk global state

\`\`\`jsx
// ThemeContext.js
export const ThemeContext = createContext();

// App.js
<ThemeContext.Provider value={{ theme, setTheme, user, logout }}>
  {children}
</ThemeContext.Provider>

// AnyComponent.js
const { theme, setTheme, user } = useContext(ThemeContext);
\`\`\`

### Kapan pakai Context?

- ✅ Theme (dark/light mode)
- ✅ User authentication
- ✅ Language/i18n
- ✅ Global settings
- ❌ Data yang sering berubah (pakai state lifting atau Redux)

> **Context API** adalah "poor man's Redux" — cukup untuk banyak kasus, tanpa library tambahan.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `const { useState, useContext, createContext } = React;

// 1. Buat context
const ThemeContext = createContext();

// 2. Provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  
  const value = {
    theme,
    toggleTheme: () => setTheme(theme === "light" ? "dark" : "light"),
  };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Consumer component
function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <button onClick={toggleTheme}>
      {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}

// 4. Deep nested component — akses context tanpa props!
function DeepChild() {
  const { theme } = useContext(ThemeContext);
  return <p>Current theme: {theme}</p>;
}

function Intermediate() {
  return (
    <div>
      <p>Intermediate level</p>
      <DeepChild />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <div className="app" style={{ background: theme === "dark" ? "#1a1a2e" : "#fff", color: theme === "dark" ? "#fff" : "#1F2937", padding: 20, minHeight: "100vh" }}>
        <h1>Context API Demo</h1>
        <ThemeButton />
        <Intermediate />
      </div>
    </ThemeProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
      penjelasan: 'Context API lengkap: createContext, Provider, useContext, theme toggle.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Buat ThemeContext dengan createContext
2. ThemeProvider dengan state theme
3. useContext untuk akses theme di komponen dalam
4. Toggle button untuk ganti theme
5. Apply theme ke style komponen

**Target:** paham Context API dan bisa share state tanpa prop drilling.`,
  tantangan: 'Buat "AuthContext" — user login/logout state yang bisa diakses di mana saja.',
  subTugas: [
    'Pahami prop drilling problem',
    'Pahami createContext & Provider',
    'Pahami useContext hook',
    'Pahami kapan pakai Context',
    'Tulis catatan: Context vs Redux vs Zustand',
  ],
  referensi: [
    { judul: 'React Docs — Context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
    { judul: 'React Docs — useContext', url: 'https://react.dev/reference/react/useContext' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.app { font-family: 'Montserrat', sans-serif; transition: background .3s, color .3s; }
button { background: #C62828; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 700; }
h1 { margin-top: 0; }
`,
    starterJS: `const { useState, useContext, createContext } = React;

// 1. Buat context
const ThemeContext = createContext();

// 2. Provider
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  
  const value = {
    theme,
    toggleTheme: () => setTheme(theme === "light" ? "dark" : "light"),
  };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Consumer
function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <button onClick={toggleTheme}>
      {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
    </button>
  );
}

// 4. Deep child — akses context langsung!
function DeepChild() {
  const { theme } = useContext(ThemeContext);
  return <p>Current theme: <strong>{theme}</strong></p>;
}

function Intermediate() {
  return (
    <div>
      <p>Intermediate component (tidak perlu props!)</p>
      <DeepChild />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

function AppContent() {
  const { theme } = useContext(ThemeContext);
  
  return (
    <div className="app" style={{ 
      background: theme === "dark" ? "#1a1a2e" : "#FDF3E1", 
      color: theme === "dark" ? "#fff" : "#1F2937",
      padding: 24,
      minHeight: "100vh",
      borderRadius: 12,
    }}>
      <h1>Context API Demo</h1>
      <ThemeButton />
      <Intermediate />
      <p style={{ marginTop: 20, fontSize: ".85rem", opacity: 0.7 }}>
        Theme di-share via Context — tidak ada prop drilling!
      </p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

]);
