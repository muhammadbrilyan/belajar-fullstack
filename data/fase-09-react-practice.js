/* ============================================================
   FASE 9 — React Practice (Hari 84-100) — konten lengkap
   ============================================================ */
CQ_DAYS(9, [

/* ---------- HARI 84 ---------- */
CQ_DAY({
  hari: 84,
  judul: 'Reusable Components I',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Refactor UI menjadi komponen kecil yang reusable.',
  teori: `
## Refactoring ke Komponen Kecil

Latihan ini: ambil UI besar → pecah jadi komponen reusable. Ini skill paling penting di React.

### Prinsip pemecahan

1. **Satu komponen = satu tanggung jawab**
2. **Reusable** — bisa dipakai di mana saja
3. **Presentational vs Container** — UI vs logic
4. **Naming jelas** — \`ProductCard\` bukan \`Card1\`

### Pola umum

\`\`\`jsx
// ❌ Monolitik — semua dalam satu komponen
function Halaman() {
  return (
    <div>
      <header>...</header>
      <nav>...</nav>
      <main>
        <section>...</section>
        <section>...</section>
      </main>
      <footer>...</footer>
    </div>
  );
}

// ✅ Dipecah — setiap bagian komponen sendiri
function Halaman() {
  return (
    <div>
      <Header />
      <Navbar />
      <Main>
        <SectionSatu />
        <SectionDua />
      </Main>
      <Footer />
    </div>
  );
}
\`\`\`

### Latihan hari ini

Buat komponen-komponen ini dari satu UI besar:
- \`Button\` (variants: primary, secondary, danger)
- \`Card\` (dengan children)
- \`Badge\` (warna via props)
- \`Input\` (label + error)
- \`Avatar\` (gambar + fallback inisial)

> Kerjakan di playground — starter sudah berisi UI "monolitik" untuk dipecah.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Library komponen reusable ===
function Button({ children, variant = "primary", onClick, disabled }) {
  const variants = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    danger: "btn-danger",
  };
  return (
    <button className={"btn " + variants[variant]} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

function Badge({ text, warna = "kuning" }) {
  return <span className={"badge badge-" + warna}>{text}</span>;
}

function Input({ label, error, ...props }) {
  return (
    <div className="input-group">
      <label>{label}</label>
      <input className={error ? "input-error" : ""} {...props} />
      {error && <p className="error">{error}</p>}
    </div>
  );
}

// Pemakaian — deklaratif & reusable
function App() {
  return (
    <div>
      <Button>Simpan</Button>
      <Button variant="secondary">Batal</Button>
      <Button variant="danger">Hapus</Button>
      <Badge text="Baru" warna="merah" />
      <Input label="Nama" error="Wajib diisi" />
    </div>
  );
}`,
      penjelasan: 'Library komponen reusable — dasar semua mini proyek React.'
    }
  ],
  latihan: `**Tugas hari ini (~45 menit):**

1. Buat komponen \`Button\` dengan 3 variants
2. Buat komponen \`Badge\` dengan warna via props
3. Buat komponen \`Card\` dengan children
4. Buat komponen \`Input\` dengan label & error
5. Rakit jadi halaman profil yang rapi
6. (Bonus) Tambah komponen \`Avatar\` dengan fallback inisial

**Target:** library komponen sendiri yang bisa dipakai ulang di proyek berikutnya.`,
  tantangan: 'Buat komponen \`Modal\` yang bisa dibuka/tutup dengan tombol — reusable!',
  subTugas: [
    'Pecah UI besar menjadi komponen kecil',
    'Buat Button dengan variants',
    'Buat Badge dengan warna props',
    'Buat Card dengan children',
    'Buat Input dengan label & error',
  ],
  referensi: [
    { judul: 'React Docs — Components', url: 'https://react.dev/learn/your-first-component' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.btn { border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 700; }
.btn-primary { background: #C62828; color: #fff; }
.btn-secondary { background: #E7E0D2; color: #1F2937; }
.btn-danger { background: #E63946; color: #fff; }
.badge { display: inline-block; padding: 4px 12px; border-radius: 99px; font-size: .8rem; font-weight: 700; }
.badge-merah { background: #FFE5E5; color: #C62828; }
.badge-hijau { background: #E5F9EC; color: #2EC866; }
.badge-kuning { background: #FFF6D6; color: #B8860B; }
.card { border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; margin-bottom: 12px; }
.input-group { margin-bottom: 12px; }
.input-group label { display: block; font-weight: 700; font-size: .85rem; margin-bottom: 4px; }
.input-group input { width: 100%; padding: 10px; border: 2px solid #E7E0D2; border-radius: 8px; box-sizing: border-box; }
.error { color: #E63946; font-size: .8rem; }
`,
    starterJS: `// Latihan: pecah UI ini menjadi komponen reusable!
const { useState } = React;

// Contoh komponen yang sudah dibuat — jadikan referensi
function Button({ children, variant = "primary", onClick }) {
  return <button className={"btn btn-" + variant} onClick={onClick}>{children}</button>;
}

function Badge({ text, warna = "kuning" }) {
  return <span className={"badge badge-" + warna}>{text}</span>;
}

function Card({ judul, children }) {
  return (
    <div className="card">
      {judul && <h3 style={{ color: "#6E0B10", marginTop: 0 }}>{judul}</h3>}
      {children}
    </div>
  );
}

function App() {
  return (
    <div>
      <h2>Reusable Components — Latihan</h2>
      <Card judul="Profil Saya">
        <p>Nama: Raka · Level: 12</p>
        <Badge text="Pro" warna="hijau" />
        <Badge text="Streak 5" warna="kuning" />
        <div style={{ marginTop: 12 }}>
          <Button>Simpan</Button>
          <Button variant="secondary">Batal</Button>
          <Button variant="danger">Hapus</Button>
        </div>
      </Card>
      
      <Card judul="Coba Sendiri">
        <p>Edit kode ini — buat komponen baru, tambah props, eksperimen!</p>
      </Card>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 85 ---------- */
CQ_DAY({
  hari: 85,
  judul: 'Reusable Components II',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Komponen dengan children & composition pattern.',
  teori: `
## Composition Pattern = LEGO tingkat lanjut

Kemarin kamu buat komponen individual. Hari ini: **composition** — merangkai komponen menjadi UI kompleks.

### Children & slots

\`\`\`jsx
function Card({ judul, children }) {
  return (
    <div className="card">
      <h3>{judul}</h3>
      {children}  {/* konten bebas dari parent */}
    </div>
  );
}

<Card judul="Profile">
  <Avatar src="..." />
  <p>Bio...</p>
  <Button>Simpan</Button>
</Card>
\`\`\`

### Compound Components

\`\`\`jsx
// Tabs.Header, Tabs.Panel — satu family komponen
<Tabs>
  <Tabs.Header>
    <Tabs.Tab id="1">Tab 1</Tabs.Tab>
    <Tabs.Tab id="2">Tab 2</Tabs.Tab>
  </Tabs.Header>
  <Tabs.Panel id="1">Konten 1</Tabs.Panel>
  <Tabs.Panel id="2">Konten 2</Tabs.Panel>
</Tabs>
\`\`\`

### Render props / children as function

\`\`\`jsx
function List({ items, renderItem }) {
  return <ul>{items.map(renderItem)}</ul>;
}

<List items={users} renderItem={user => <li key={user.id}>{user.name}</li>} />
\`\`\`

### Layout components

\`\`\`jsx
function Layout({ header, sidebar, children }) {
  return (
    <div className="layout">
      {header}
      <div className="body">
        {sidebar}
        <main>{children}</main>
      </div>
    </div>
  );
}
\`\`\`

> Composition > inheritance — React tidak pakai class inheritance, pakai komposisi.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Layout dengan slots ===
function Layout({ sidebar, children }) {
  return (
    <div className="layout">
      <aside className="sidebar">{sidebar}</aside>
      <main className="content">{children}</main>
    </div>
  );
}

function Sidebar() {
  return (
    <nav>
      <a href="#">Beranda</a>
      <a href="#">Roadmap</a>
      <a href="#">Catatan</a>
    </nav>
  );
}

function App() {
  return (
    <Layout sidebar={<Sidebar />}>
      <h1>Konten utama</h1>
      <p>Ini children — bebas konten apapun!</p>
      <Card judul="Card di dalam Layout">
        <p>Komponen bersarang!</p>
      </Card>
    </Layout>
  );
}`,
      penjelasan: 'Layout dengan sidebar slot dan children composition.'
    }
  ],
  latihan: `**Tugas hari ini (~45 menit):**

1. Buat \`Layout\` dengan sidebar + content slots
2. Buat \`Tabs\` component (Header + Panel + Tab)
3. Buat \`Modal\` dengan header/body/footer slots
4. Buat \`List\` dengan render prop
5. Rangkai menjadi dashboard sederhana

**Target:** paham composition pattern dan compound components.`,
  tantangan: 'Buat \`Accordion\` component — klik header untuk expand/collapse panel.',
  subTugas: [
    'Pahami children & slots pattern',
    'Pahami compound components',
    'Pahami render props / children as function',
    'Buat Layout dengan slots',
    'Buat Tabs atau Accordion',
  ],
  referensi: [
    { judul: 'React Docs — Composition', url: 'https://react.dev/learn/passing-props-to-a-component' },
    { judul: 'React Docs — Children', url: 'https://react.dev/reference/react/Children' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.layout { display: grid; grid-template-columns: 200px 1fr; gap: 20px; min-height: 300px; }
.sidebar { background: #6E0B10; color: #fff; padding: 16px; border-radius: 12px; }
.sidebar a { color: #FFC20E; display: block; padding: 8px; text-decoration: none; border-radius: 6px; }
.sidebar a:hover { background: rgba(255,255,255,.1); }
.content { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 20px; }
.card { border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; margin-top: 12px; }
.tabs-header { display: flex; gap: 8px; border-bottom: 2px solid #E7E0D2; margin-bottom: 16px; }
.tab-btn { background: none; border: none; padding: 10px 16px; cursor: pointer; font-weight: 700; color: #6B7280; }
.tab-btn.active { color: #C62828; border-bottom: 2px solid #C62828; margin-bottom: -2px; }
`,
    starterJS: `// Latihan: composition pattern!
const { useState } = React;

function Layout({ sidebar, children }) {
  return (
    <div className="layout">
      <aside className="sidebar">{sidebar}</aside>
      <main className="content">{children}</main>
    </div>
  );
}

function Sidebar() {
  return (
    <nav>
      <a href="#">🏠 Beranda</a>
      <a href="#">🗺️ Roadmap</a>
      <a href="#">📝 Catatan</a>
      <a href="#">🏆 Lencana</a>
    </nav>
  );
}

function Tabs({ children }) {
  const [active, setActive] = useState(0);
  const tabs = React.Children.toArray(children);
  return (
    <div>
      <div className="tabs-header">
        {tabs.map((tab, i) => (
          <button key={i} className={"tab-btn" + (i === active ? " active" : "")} onClick={() => setActive(i)}>
            {tab.props.label}
          </button>
        ))}
      </div>
      {tabs[active]}
    </div>
  );
}

function TabPanel({ children }) {
  return <div>{children}</div>;
}

function Card({ judul, children }) {
  return (
    <div className="card">
      {judul && <h3 style={{ color: "#6E0B10", marginTop: 0 }}>{judul}</h3>}
      {children}
    </div>
  );
}

function App() {
  return (
    <Layout sidebar={<Sidebar />}>
      <h1>Dashboard</h1>
      <p>Composition pattern — sidebar + content slots!</p>
      
      <Tabs>
        <TabPanel label="Ringkasan">
          <Card judul="XP"><p>Level 12 · 450 XP</p></Card>
        </TabPanel>
        <TabPanel label="Progres">
          <Card judul="Hari Selesai"><p>45 dari 180 hari</p></Card>
        </TabPanel>
        <TabPanel label="Streak">
          <Card judul="Streak"><p>5 hari berturut-turut 🔥</p></Card>
        </TabPanel>
      </Tabs>
    </Layout>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 86 ---------- */
CQ_DAY({
  hari: 86,
  judul: 'State Management Patterns',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Lifting state up & prop drilling vs Context.',
  teori: `
## State Management = di mana state tinggal?

Pertanyaan kunci: **state ini dipakai di mana saja?** Jawabannya menentukan di mana state didefinisikan.

### Pola 1: Local State

\`\`\`jsx
function Counter() {
  const [count, setCount] = useState(0); // hanya dipakai di sini
}
\`\`\`

### Pola 2: Lifting State Up

\`\`\`jsx
// State di parent, di-pass ke children via props
function Parent() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <Display count={count} />
      <Controls count={count} onIncrement={() => setCount(count + 1)} />
    </div>
  );
}
\`\`\`

### Pola 3: Prop Drilling (masalah)

\`\`\`jsx
// user di-pass 5 level — melelahkan!
<App>
  <Layout>
    <Sidebar>
      <UserMenu user={user} />
    </Sidebar>
  </Layout>
</App>
\`\`\`

### Pola 4: Context API (solusi)

\`\`\`jsx
// user di-share via context — akses langsung dari mana saja
const UserContext = createContext();
<UserContext.Provider value={user}>
  <App />
</UserContext.Provider>
\`\`\`

### Kapan pakai apa?

| Situasi | Solusi |
|---------|--------|
| State lokal komponen | useState |
| State dibagi 2-3 komponen berdekatan | Lifting state up |
| State global (theme, user, lang) | Context API |
| State kompleks (cart, filters) | useReducer / Zustand / Redux |

> **Aturan emas:** state paling dekat dengan tempat yang membutuhkannya — naikkan hanya jika perlu.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Lifting state up ===
function TemperatureConverter() {
  const [celsius, setCelsius] = useState(0);
  const fahrenheit = (celsius * 9/5) + 32;
  
  return (
    <div>
      <input 
        type="number" 
        value={celsius} 
        onChange={e => setCelsius(Number(e.target.value))}
      />
      <p>{celsius}°C = {fahrenheit.toFixed(1)}°F</p>
    </div>
  );
}

// === Context untuk global ===
const UserContext = createContext(null);

function App() {
  const [user, setUser] = useState({ nama: "Raka", level: 12 });
  
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Layout>
        <Sidebar />
        <Content />
      </Layout>
    </UserContext.Provider>
  );
}

function Sidebar() {
  const { user } = useContext(UserContext);
  return <div>Halo, {user.nama}!</div>; // akses langsung!
}`,
      penjelasan: 'Lifting state up vs Context API — kapan pakai yang mana.'
    }
  ],
  latihan: `**Tugas hari ini (~40 menit):**

1. Lifting state up: parent hold state, children receive via props
2. Identifikasi prop drilling di contoh kode
3. Refactor prop drilling → Context API
4. Buat "theme toggle" via Context
5. Catat kapan pakai masing-masing pola

**Target:** paham 4 pola state management dan bisa pilih yang tepat.`,
  tantangan: 'Buat "cart context" — tambah/hapus item dari cart yang bisa diakses di mana saja.',
  subTugas: [
    'Pahami local state vs lifted state',
    'Pahami prop drilling problem',
    'Pahami Context API solution',
    'Pilih pola yang tepat per kasus',
    'Tulis catatan: state management decision tree',
  ],
  referensi: [
    { judul: 'React Docs — Lifting state', url: 'https://react.dev/learn/sharing-state-between-components' },
    { judul: 'React Docs — Context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.card { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; margin-bottom: 12px; }
input { padding: 10px; border: 2px solid #E7E0D2; border-radius: 8px; font-size: 1rem; }
button { background: #C62828; color: #fff; border: none; padding: 10px 16px; border-radius: 8px; cursor: pointer; font-weight: 700; margin: 4px; }
`,
    starterJS: `// Latihan: lifting state up + Context!
const { useState, useContext, createContext } = React;

// === Contoh 1: Lifting state ===
function TemperatureConverter() {
  const [celsius, setCelsius] = useState(0);
  const fahrenheit = (celsius * 9/5) + 32;
  
  return (
    <div className="card">
      <h3>Lifting State Up</h3>
      <input type="number" value={celsius} onChange={e => setCelsius(Number(e.target.value))} />
      <p>{celsius}°C = {fahrenheit.toFixed(1)}°F</p>
    </div>
  );
}

// === Contoh 2: Context ===
const UserContext = createContext(null);

function UserProvider({ children }) {
  const [user, setUser] = useState({ nama: "Raka", level: 12 });
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

function UserDisplay() {
  const { user } = useContext(UserContext);
  return <p>Halo, <strong>{user.nama}</strong> — Level {user.level}</p>;
}

function LevelUp() {
  const { user, setUser } = useContext(UserContext);
  return <button onClick={() => setUser({ ...user, level: user.level + 1 })}>Level Up!</button>;
}

function ContextDemo() {
  return (
    <div className="card">
      <h3>Context API</h3>
      <UserDisplay />
      <LevelUp />
    </div>
  );
}

function App() {
  return (
    <UserProvider>
      <div>
        <h2>State Management Patterns</h2>
        <TemperatureConverter />
        <ContextDemo />
      </div>
    </UserProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 87 ---------- */
CQ_DAY({
  hari: 87,
  judul: 'Mini Proyek: Todo App (React) — Setup',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Setup proyek React + struktur komponen Todo.',
  teori: `
## Proyek Pertama di React: Todo App

Sekarang saatnya membangun aplikasi nyata — Todo App dengan React. Mulai dari struktur yang benar.

### Struktur komponen

\`\`\`
TodoApp/
├── App.js              — root component
├── components/
│   ├── TodoInput.js    — input + tombol tambah
│   ├── TodoList.js     — list todos
│   ├── TodoItem.js     — satu todo item
│   └── TodoFilter.js   — filter all/active/done
└── styles.css
\`\`\`

### Data model

\`\`\`jsx
// Setiap todo:
{
  id: 1,
  teks: "Belajar React",
  selesai: false,
  dibuat: Date.now()
}
\`\`\`

### State structure

\`\`\`jsx
const [todos, setTodos] = useState([]);
const [filter, setFilter] = useState("all"); // "all" | "active" | "done"
\`\`\`

### Setup hari ini

1. Buat komponen \`TodoApp\` sebagai container
2. Buat \`TodoInput\` — input + tombol tambah
3. Buat \`TodoList\` — render list
4. Buat \`TodoItem\` — satu item dengan checkbox
5. Styling dasar

> Besok kamu akan tambah fitur: filter, hapus, localStorage!
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Struktur Todo App ===
const { useState } = React;

function TodoInput({ onTambah }) {
  const [input, setInput] = useState("");
  
  function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim()) return;
    onTambah(input);
    setInput("");
  }
  
  return (
    <form onSubmit={handleSubmit} className="todo-input">
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Tambah tugas..." />
      <button type="submit">+</button>
    </form>
  );
}

function TodoItem({ todo, onToggle, onHapus }) {
  return (
    <li className={"todo-item" + (todo.selesai ? " selesai" : "")}>
      <input type="checkbox" checked={todo.selesai} onChange={() => onToggle(todo.id)} />
      <span>{todo.teks}</span>
      <button onClick={() => onHapus(todo.id)}>×</button>
    </li>
  );
}

function TodoList({ todos, onToggle, onHapus }) {
  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onHapus={onHapus} />
      ))}
    </ul>
  );
}

function TodoApp() {
  const [todos, setTodos] = useState([]);
  
  function tambahTodo(teks) {
    setTodos([...todos, { id: Date.now(), teks, selesai: false }]);
  }
  
  function toggleTodo(id) {
    setTodos(todos.map(t => t.id === id ? { ...t, selesai: !t.selesai } : t));
  }
  
  function hapusTodo(id) {
    setTodos(todos.filter(t => t.id !== id));
  }
  
  return (
    <div className="todo-app">
      <h1>Todo App</h1>
      <TodoInput onTambah={tambahTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onHapus={hapusTodo} />
    </div>
  );
}`,
      penjelasan: 'Struktur Todo App React — komponen terpisah dengan props & callbacks.'
    }
  ],
  latihan: `**Tugas hari ini (~45 menit):**

1. Buat komponen \`TodoApp\` sebagai container
2. Buat \`TodoInput\` dengan form submit
3. Buat \`TodoList\` yang map todos
4. Buat \`TodoItem\` dengan checkbox toggle
5. Styling: list rapi, checkbox custom, hover effects

**Target:** Todo App basic yang bisa tambah & toggle todo.`,
  tantangan: 'Buat komponen \`TodoStats\` yang menampilkan jumlah total/selesai/aktif.',
  subTugas: [
    'Setup struktur komponen Todo',
    'Buat TodoInput dengan form',
    'Buat TodoList dengan map + key',
    'Buat TodoItem dengan checkbox',
    'Styling dasar Todo App',
  ],
  referensi: [
    { judul: 'React Docs — Components', url: 'https://react.dev/learn/your-first-component' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.todo-app { max-width: 500px; margin: 0 auto; }
.todo-app h1 { color: #6E0B10; text-align: center; }
.todo-input { display: flex; gap: 8px; margin-bottom: 16px; }
.todo-input input { flex: 1; padding: 12px; border: 2px solid #E7E0D2; border-radius: 8px; font-size: 1rem; }
.todo-input button { background: #C62828; color: #fff; border: none; padding: 12px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; }
.todo-list { list-style: none; padding: 0; }
.todo-item { display: flex; align-items: center; gap: 12px; padding: 12px; background: #fff; border: 2px solid #E7E0D2; border-radius: 8px; margin-bottom: 8px; }
.todo-item.selesai span { text-decoration: line-through; color: #6B7280; }
.todo-item input[type="checkbox"] { width: 20px; height: 20px; }
.todo-item button { background: #E63946; color: #fff; border: none; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; font-size: 1.2rem; line-height: 1; }
.todo-item:hover { border-color: #C62828; }
`,
    starterJS: `const { useState } = React;

function TodoInput({ onTambah }) {
  const [input, setInput] = useState("");
  
  function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim()) return;
    onTambah(input);
    setInput("");
  }
  
  return (
    <form onSubmit={handleSubmit} className="todo-input">
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Tambah tugas..." />
      <button type="submit">+</button>
    </form>
  );
}

function TodoItem({ todo, onToggle, onHapus }) {
  return (
    <li className={"todo-item" + (todo.selesai ? " selesai" : "")}>
      <input type="checkbox" checked={todo.selesai} onChange={() => onToggle(todo.id)} />
      <span style={{ flex: 1 }}>{todo.teks}</span>
      <button onClick={() => onHapus(todo.id)}>×</button>
    </li>
  );
}

function TodoList({ todos, onToggle, onHapus }) {
  if (todos.length === 0) return <p style={{ textAlign: "center", color: "#6B7280" }}>Belum ada tugas — tambah sesuatu!</p>;
  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onHapus={onHapus} />
      ))}
    </ul>
  );
}

function TodoApp() {
  const [todos, setTodos] = useState([]);
  
  function tambahTodo(teks) {
    setTodos([...todos, { id: Date.now(), teks, selesai: false }]);
  }
  
  function toggleTodo(id) {
    setTodos(todos.map(t => t.id === id ? { ...t, selesai: !t.selesai } : t));
  }
  
  function hapusTodo(id) {
    setTodos(todos.filter(t => t.id !== id));
  }
  
  return (
    <div className="todo-app">
      <h1>📝 Todo App</h1>
      <TodoInput onTambah={tambahTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onHapus={hapusTodo} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<TodoApp />);`,
  },
}),

/* ---------- HARI 88 ---------- */
CQ_DAY({
  hari: 88,
  judul: 'Mini Proyek: Todo App (React) — Fitur',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Fitur lengkap: tambah, hapus, toggle, filter.',
  teori: `
## Todo App — Fitur Lengkap

Kemarin kamu setup struktur. Hari ini: lengkapi semua fitur.

### Fitur yang harus ada

1. **Tambah todo** — input + submit
2. **Toggle selesai** — checkbox
3. **Hapus todo** — tombol ×
4. **Filter** — all / active / done
5. **Clear completed** — hapus semua yang selesai
6. **Stats** — jumlah total/aktif/selesai
7. **Edit todo** — double-click untuk edit (bonus)

### Filter logic

\`\`\`jsx
const filtered = todos.filter(todo => {
  if (filter === "active") return !todo.selesai;
  if (filter === "done") return todo.selesai;
  return true; // "all"
});
\`\`\`

### Clear completed

\`\`\`jsx
function clearCompleted() {
  setTodos(todos.filter(t => !t.selesai));
}
\`\`\`

### Stats

\`\`\`jsx
const total = todos.length;
const selesai = todos.filter(t => t.selesai).length;
const aktif = total - selesai;
\`\`\`

### Filter component

\`\`\`jsx
function TodoFilter({ filter, onFilterChange }) {
  return (
    <div className="filter">
      {["all", "active", "done"].map(f => (
        <button 
          key={f} 
          className={filter === f ? "active" : ""}
          onClick={() => onFilterChange(f)}
        >
          {f === "all" ? "Semua" : f === "active" ? "Aktif" : "Selesai"}
        </button>
      ))}
    </div>
  );
}
\`\`\`

> Target: Todo App yang **production-ready** — semua fitur utama berfungsi.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Todo App lengkap ===
function TodoFilter({ filter, onChange }) {
  return (
    <div className="filter">
      {["all", "active", "done"].map(f => (
        <button key={f} className={filter === f ? "active" : ""} onClick={() => onChange(f)}>
          {f === "all" ? "Semua" : f === "active" ? "Aktif" : "Selesai"}
        </button>
      ))}
    </div>
  );
}

function TodoStats({ todos }) {
  const total = todos.length;
  const selesai = todos.filter(t => t.selesai).length;
  return <p className="stats">{total} tugas · {selesai} selesai · {total - selesai} aktif</p>;
}

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  
  const filtered = todos.filter(todo => {
    if (filter === "active") return !todo.selesai;
    if (filter === "done") return todo.selesai;
    return true;
  });
  
  function clearCompleted() {
    setTodos(todos.filter(t => !t.selesai));
  }
  
  return (
    <div className="todo-app">
      <h1>📝 Todo App</h1>
      <TodoInput onTambah={...} />
      <TodoFilter filter={filter} onChange={setFilter} />
      <TodoStats todos={todos} />
      <TodoList todos={filtered} onToggle={...} onHapus={...} />
      {todos.some(t => t.selesai) && (
        <button onClick={clearCompleted}>Clear completed</button>
      )}
    </div>
  );
}`,
      penjelasan: 'Todo App dengan filter, stats, dan clear completed.'
    }
  ],
  latihan: `**Tugas hari ini (~45 menit):**

1. Tambah filter: all / active / done
2. Tambah stats: total/selesai/aktif
3. Clear completed button
4. Empty states untuk setiap filter
5. Styling filter buttons & stats

**Target:** Todo App production-ready dengan semua fitur utama.`,
  tantangan: 'Buat "edit todo" — double-click untuk edit inline dengan input.',
  subTugas: [
    'Tambah filter all/active/done',
    'Tambah stats counter',
    'Tambah clear completed',
    'Handle empty states',
    'Styling filter & stats',
  ],
  referensi: [
    { judul: 'React Docs — Conditional rendering', url: 'https://react.dev/learn/conditional-rendering' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.todo-app { max-width: 500px; margin: 0 auto; }
.todo-app h1 { color: #6E0B10; text-align: center; }
.todo-input { display: flex; gap: 8px; margin-bottom: 12px; }
.todo-input input { flex: 1; padding: 12px; border: 2px solid #E7E0D2; border-radius: 8px; font-size: 1rem; }
.todo-input button { background: #C62828; color: #fff; border: none; padding: 12px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; }
.filter { display: flex; gap: 8px; margin-bottom: 12px; }
.filter button { background: #E7E0D2; color: #1F2937; border: none; padding: 8px 16px; border-radius: 99px; cursor: pointer; font-weight: 700; font-size: .85rem; }
.filter button.active { background: #C62828; color: #fff; }
.stats { color: #6B7280; font-size: .85rem; margin-bottom: 12px; }
.todo-list { list-style: none; padding: 0; }
.todo-item { display: flex; align-items: center; gap: 12px; padding: 12px; background: #fff; border: 2px solid #E7E0D2; border-radius: 8px; margin-bottom: 8px; }
.todo-item.selesai span { text-decoration: line-through; color: #6B7280; }
.todo-item input[type="checkbox"] { width: 20px; height: 20px; }
.todo-item button { background: #E63946; color: #fff; border: none; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; font-size: 1.2rem; line-height: 1; }
.todo-item:hover { border-color: #C62828; }
.clear-btn { background: none; border: none; color: #C62828; cursor: pointer; font-weight: 700; margin-top: 12px; text-decoration: underline; }
`,
    starterJS: `const { useState } = React;

function TodoInput({ onTambah }) {
  const [input, setInput] = useState("");
  function handleSubmit(e) { e.preventDefault(); if (!input.trim()) return; onTambah(input); setInput(""); }
  return (
    <form onSubmit={handleSubmit} className="todo-input">
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Tambah tugas..." />
      <button type="submit">+</button>
    </form>
  );
}

function TodoItem({ todo, onToggle, onHapus }) {
  return (
    <li className={"todo-item" + (todo.selesai ? " selesai" : "")}>
      <input type="checkbox" checked={todo.selesai} onChange={() => onToggle(todo.id)} />
      <span style={{ flex: 1 }}>{todo.teks}</span>
      <button onClick={() => onHapus(todo.id)}>×</button>
    </li>
  );
}

function TodoList({ todos, onToggle, onHapus }) {
  if (todos.length === 0) return <p style={{ textAlign: "center", color: "#6B7280" }}>Tidak ada tugas.</p>;
  return (
    <ul className="todo-list">
      {todos.map(todo => <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onHapus={onHapus} />)}
    </ul>
  );
}

function TodoFilter({ filter, onChange }) {
  return (
    <div className="filter">
      {["all", "active", "done"].map(f => (
        <button key={f} className={filter === f ? "active" : ""} onClick={() => onChange(f)}>
          {f === "all" ? "Semua" : f === "active" ? "Aktif" : "Selesai"}
        </button>
      ))}
    </div>
  );
}

function TodoStats({ todos }) {
  const total = todos.length;
  const selesai = todos.filter(t => t.selesai).length;
  return <p className="stats">{total} tugas · {selesai} selesai · {total - selesai} aktif</p>;
}

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  
  const filtered = todos.filter(todo => {
    if (filter === "active") return !todo.selesai;
    if (filter === "done") return todo.selesai;
    return true;
  });
  
  function tambahTodo(teks) { setTodos([...todos, { id: Date.now(), teks, selesai: false }]); }
  function toggleTodo(id) { setTodos(todos.map(t => t.id === id ? { ...t, selesai: !t.selesai } : t)); }
  function hapusTodo(id) { setTodos(todos.filter(t => t.id !== id)); }
  function clearCompleted() { setTodos(todos.filter(t => !t.selesai)); }
  
  return (
    <div className="todo-app">
      <h1>📝 Todo App</h1>
      <TodoInput onTambah={tambahTodo} />
      <TodoFilter filter={filter} onChange={setFilter} />
      <TodoStats todos={todos} />
      <TodoList todos={filtered} onToggle={toggleTodo} onHapus={hapusTodo} />
      {todos.some(t => t.selesai) && <button className="clear-btn" onClick={clearCompleted}>Clear completed</button>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<TodoApp />);`,
  },
}),

/* ---------- HARI 89 ---------- */
CQ_DAY({
  hari: 89,
  judul: 'Mini Proyek: Weather App — Fetch',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Fetch API cuaca di React dengan loading/error state.',
  teori: `
## Weather App — Fetch Data

Hari ini: fetch data cuaca dari API nyata di React. Pola yang sama seperti Fase 6 tapi dengan React.

### API yang dipakai

**Open-Meteo** — gratis, tanpa API key:
- Geocoding: \`https://geocoding-api.open-meteo.com/v1/search?name=CITY&count=1\`
- Weather: \`https://api.open-meteo.com/v1/forecast?latitude=LAT&longitude=LON&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code\`

### Struktur komponen

\`\`\`
WeatherApp/
├── App.js           — container + state
├── SearchBar.js     — input kota + tombol
├── WeatherCard.js   — tampilkan cuaca
└── Forecast.js      — forecast 7 hari (bonus)
\`\`\`

### State structure

\`\`\`jsx
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
const [weather, setWeather] = useState(null);
const [kota, setKota] = useState("Jakarta");
\`\`\`

### Fetch flow

1. User input kota → \`fetchCuaca(kota)\`
2. Geocoding API → dapat lat/lon
3. Weather API → dapat data cuaca
4. Set state → re-render

> Butuh internet! Playground akan fallback ke data mock jika offline.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Fetch cuaca dengan React ===
async function fetchCuaca(kota) {
  // 1. Geocoding — cari lat/lon
  const geoRes = await fetch(
    \`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(kota)}&count=1&language=id\`
  );
  const geoData = await geoRes.json();
  if (!geoData.results?.length) throw new Error("Kota tidak ditemukan");
  
  const { latitude, longitude, name, country } = geoData.results[0];
  
  // 2. Weather data
  const weatherRes = await fetch(
    \`https://api.open-meteo.com/v1/forecast?latitude=\${latitude}&longitude=\${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto\`
  );
  const weatherData = await weatherRes.json();
}

// Di komponen:
useEffect(() => {
  fetchCuaca(kota).then(setWeather).catch(setError);
}, [kota]);

// Render:
{loading && <p>Loading...</p>}
{error && <p className="error">{error}</p>}
{weather && <WeatherCard data={weather} />}`,
      penjelasan: 'Fetch cuaca: geocoding → weather API → state → render.'
    }
  ],
  latihan: `**Tugas hari ini (~45 menit):**

1. Buat \`SearchBar\` component — input kota + tombol cari
2. Buat \`WeatherCard\` component — tampilkan suhu, kondisi, humidity
3. Fetch geocoding + weather API
4. Loading & error states
5. Default kota: Jakarta

**Target:** Weather App yang fetch data nyata dan handle semua states.`,
  tantangan: 'Buat "forecast 7 hari" — fetch daily data dan tampilkan mini cards.',
  subTugas: [
    'Buat SearchBar component',
    'Fetch geocoding API',
    'Fetch weather API',
    'Buat WeatherCard component',
    'Handle loading/error states',
  ],
  referensi: [
    { judul: 'Open-Meteo API', url: 'https://open-meteo.com/en/docs' },
    { judul: 'React Docs — Fetching', url: 'https://react.dev/learn/synchronizing-with-effects' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.weather-app { max-width: 400px; margin: 0 auto; }
.weather-app h1 { color: #6E0B10; text-align: center; }
.search-bar { display: flex; gap: 8px; margin-bottom: 16px; }
.search-bar input { flex: 1; padding: 12px; border: 2px solid #E7E0D2; border-radius: 8px; font-size: 1rem; }
.search-bar button { background: #C62828; color: #fff; border: none; padding: 12px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; }
.weather-card { background: linear-gradient(135deg, #6E0B10, #C62828); color: #fff; border-radius: 16px; padding: 24px; text-align: center; }
.weather-card .kota { font-size: 1.2rem; font-weight: 700; }
.weather-card .suhu { font-size: 3rem; font-weight: 800; margin: 8px 0; }
.weather-card .detail { display: flex; justify-content: space-around; margin-top: 16px; font-size: .85rem; opacity: .9; }
.loading { text-align: center; color: #6B7280; }
.error { background: #FFE5E5; color: #C62828; padding: 12px; border-radius: 8px; text-align: center; }
`,
    starterJS: `const { useState, useEffect } = React;

// Mock data jika offline
const MOCK_WEATHER = {
  kota: "Jakarta",
  negara: "Indonesia",
  suhu: 31,
  kondisi: "Cerah",
  humidity: 65,
  angin: 10,
};

function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState("");
  function handleSubmit(e) { e.preventDefault(); if (input.trim()) onSearch(input); }
  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Cari kota..." />
      <button type="submit" disabled={loading}>🔍</button>
    </form>
  );
}

function WeatherCard({ data }) {
  return (
    <div className="weather-card">
      <div className="kota">{data.kota}, {data.negara}</div>
      <div className="suhu">{data.suhu}°C</div>
      <div>{data.kondisi}</div>
      <div className="detail">
        <span>💧 {data.humidity}%</span>
        <span>💨 {data.angin} km/h</span>
      </div>
    </div>
  );
}

function WeatherApp() {
  const [weather, setWeather] = useState(MOCK_WEATHER);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  async function fetchCuaca(kota) {
    setLoading(true);
    setError(null);
    try {
      // Coba API nyata dulu
      const geoRes = await fetch(\`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(kota)}&count=1&language=id\`);
      const geoData = await geoRes.json();
      if (!geoData.results?.length) throw new Error("Kota tidak ditemukan");
      
      const { latitude, longitude, name, country } = geoData.results[0];
      const wRes = await fetch(\`https://api.open-meteo.com/v1/forecast?latitude=\${latitude}&longitude=\${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto\`);
      const wData = await wRes.json();
      
      const kodeCuaca = wData.current.weather_code;
      const kondisiMap = { 0: "Cerah", 1: "Cerah Berawan", 2: "Berawan", 3: "Mendung", 45: "Kabut", 61: "Hujan" };
      
      setWeather({
        kota: name,
        negara: country,
        suhu: Math.round(wData.current.temperature_2m),
        kondisi: kondisiMap[kodeCuaca] || "Cerah",
        humidity: wData.current.relative_humidity_2m,
        angin: wData.current.wind_speed_10m,
      });
    } catch (err) {
      // Fallback ke mock jika offline
      console.log("API gagal, pakai mock:", err.message);
      setWeather({ ...MOCK_WEATHER, kota: kota });
      setError("Offline — data mock ditampilkan");
    } finally {
      setLoading(false);
    }
  }
  
  return (
    <div className="weather-app">
      <h1>🌤️ Weather App</h1>
      <SearchBar onSearch={fetchCuaca} loading={loading} />
      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<WeatherApp />);`,
  },
}),

/* ---------- HARI 90 ---------- */
CQ_DAY({
  hari: 90,
  judul: 'Mini Proyek: Weather App — UI',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'UI cuaca: kartu kota, detail, pencarian.',
  teori: `
## Weather App — Polish UI

Kemarin fetch data. Hari ini: percantik UI-nya.

### Yang bisa ditambah

1. **Forecast 7 hari** — mini cards per hari
2. **Search history** — kota yang pernah dicari
3. **Unit toggle** — °C / °F
4. **Background gradient** — berubah sesuai kondisi cuaca
5. **Weather icons** — emoji per kondisi
6. **Auto-refresh** — update tiap 30 menit

### Forecast data

\`\`\`jsx
// Open-Meteo daily forecast
const res = await fetch(
  \`https://api.open-meteo.com/v1/forecast?latitude=\${lat}&longitude=\${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7\`
);
const data = await res.json();
// data.daily.time → array tanggal
// data.daily.weather_code → array kode cuaca
// data.daily.temperature_2m_max → array suhu max
// data.daily.temperature_2m_min → array suhu min
\`\`\`

### Weather icons

\`\`\`jsx
const icons = {
  0: "☀️", 1: "🌤️", 2: "⛅", 3: "☁️",
  45: "🌫️", 61: "🌧️", 63: "🌧️", 65: "🌧️",
  71: "🌨️", 73: "🌨️", 75: "❄️",
  95: "⛈️", 96: "⛈️", 99: "⛈️",
};
\`\`\`

### Unit conversion

\`\`\`jsx
const suhuF = (celsius * 9/5) + 32;
const display = unit === "C" ? \`\${suhu}°C\` : \`\${suhuF.toFixed(0)}°F\`;
\`\`\`

> Target: Weather App yang **indah** — bukan cuma fungsional.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Forecast component ===
function Forecast({ harian }) {
  const icons = { 0: "☀️", 1: "🌤️", 2: "⛅", 3: "☁️", 45: "🌫️", 61: "🌧️", 63: "🌧️", 65: "🌧️", 71: "🌨️", 73: "🌨️", 75: "❄️", 95: "⛈️" };
  const hari = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  
  return (
    <div className="forecast">
      {harian.map((h, i) => (
        <div key={i} className="forecast-day">
          <span>{hari[new Date(h.tanggal).getDay()]}</span>
          <span className="icon">{icons[h.kode] || "🌤️"}</span>
          <span>{h.max}° / {h.min}°</span>
        </div>
      ))}
    </div>
  );
}

// === Unit toggle ===
function WeatherCard({ data, unit, onToggleUnit }) {
  const suhu = unit === "C" ? data.suhu : Math.round((data.suhu * 9/5) + 32);
  return (
    <div className="weather-card">
      <button className="unit-toggle" onClick={onToggleUnit}>
        {unit === "C" ? "°F" : "°C"}
      </button>
      <div className="suhu">{suhu}°{unit}</div>
      {/* ... */}
    </div>
  );
}`,
      penjelasan: 'Forecast 7 hari + unit toggle + weather icons.'
    }
  ],
  latihan: `**Tugas hari ini (~45 menit):**

1. Tambah forecast 7 hari (fetch daily data)
2. Weather icons per kondisi (emoji map)
3. Unit toggle °C/°F
4. Background gradient sesuai kondisi
5. Search history (localStorage)

**Target:** Weather App yang polished dan menyenangkan dipakai.`,
  tantangan: 'Buat "current location" button — pakai navigator.geolocation.',
  subTugas: [
    'Tambah forecast 7 hari',
    'Tambah weather icons',
    'Tambah unit toggle',
    'Styling gradient background',
    'Search history di localStorage',
  ],
  referensi: [
    { judul: 'Open-Meteo — Daily forecast', url: 'https://open-meteo.com/en/docs' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.weather-app { max-width: 450px; margin: 0 auto; }
.weather-app h1 { color: #6E0B10; text-align: center; }
.search-bar { display: flex; gap: 8px; margin-bottom: 16px; }
.search-bar input { flex: 1; padding: 12px; border: 2px solid #E7E0D2; border-radius: 8px; font-size: 1rem; }
.search-bar button { background: #C62828; color: #fff; border: none; padding: 12px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; }
.weather-card { background: linear-gradient(135deg, #6E0B10, #C62828); color: #fff; border-radius: 16px; padding: 24px; text-align: center; position: relative; }
.weather-card .kota { font-size: 1.2rem; font-weight: 700; }
.weather-card .suhu { font-size: 3rem; font-weight: 800; margin: 8px 0; }
.weather-card .detail { display: flex; justify-content: space-around; margin-top: 16px; font-size: .85rem; opacity: .9; }
.unit-toggle { position: absolute; top: 16px; right: 16px; background: rgba(255,255,255,.2); color: #fff; border: none; padding: 6px 12px; border-radius: 99px; cursor: pointer; font-weight: 700; }
.forecast { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; margin-top: 16px; }
.forecast-day { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 12px 8px; text-align: center; font-size: .8rem; }
.forecast-day .icon { font-size: 1.5rem; display: block; margin: 4px 0; }
.loading { text-align: center; color: #6B7280; }
.error { background: #FFE5E5; color: #C62828; padding: 12px; border-radius: 8px; text-align: center; }
`,
    starterJS: `const { useState, useEffect } = React;

const MOCK_WEATHER = {
  kota: "Jakarta", negara: "Indonesia", suhu: 31, kondisi: "Cerah", humidity: 65, angin: 10, kode: 0,
};

const MOCK_FORECAST = [
  { tanggal: "2026-10-19", kode: 0, max: 33, min: 24 },
  { tanggal: "2026-10-20", kode: 1, max: 32, min: 23 },
  { tanggal: "2026-10-21", kode: 2, max: 31, min: 22 },
  { tanggal: "2026-10-22", kode: 3, max: 30, min: 21 },
  { tanggal: "2026-10-23", kode: 61, max: 28, min: 20 },
  { tanggal: "2026-10-24", kode: 61, max: 27, min: 19 },
  { tanggal: "2026-10-25", kode: 0, max: 29, min: 21 },
];

const ICONS = { 0: "☀️", 1: "🌤️", 2: "⛅", 3: "☁️", 45: "🌫️", 61: "🌧️", 63: "🌧️", 65: "🌧️", 71: "🌨️", 73: "🌨️", 75: "❄️", 95: "⛈️" };
const HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState("");
  function handleSubmit(e) { e.preventDefault(); if (input.trim()) onSearch(input); }
  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Cari kota..." />
      <button type="submit" disabled={loading}>🔍</button>
    </form>
  );
}

function WeatherCard({ data, unit, onToggleUnit }) {
  const suhu = unit === "C" ? data.suhu : Math.round((data.suhu * 9/5) + 32);
  return (
    <div className="weather-card">
      <button className="unit-toggle" onClick={onToggleUnit}>{unit === "C" ? "°F" : "°C"}</button>
      <div className="kota">{data.kota}, {data.negara}</div>
      <div style={{ fontSize: "3rem" }}>{ICONS[data.kode] || "🌤️"}</div>
      <div className="suhu">{suhu}°{unit}</div>
      <div>{data.kondisi}</div>
      <div className="detail">
        <span>💧 {data.humidity}%</span>
        <span>💨 {data.angin} km/h</span>
      </div>
    </div>
  );
}

function Forecast({ harian, unit }) {
  return (
    <div className="forecast">
      {harian.map((h, i) => (
        <div key={i} className="forecast-day">
          <span>{HARI[new Date(h.tanggal).getDay()]}</span>
          <span className="icon">{ICONS[h.kode] || "🌤️"}</span>
          <span>{unit === "C" ? h.max : Math.round((h.max*9/5)+32)}° / {unit === "C" ? h.min : Math.round((h.min*9/5)+32)}°</span>
        </div>
      ))}
    </div>
  );
}

function WeatherApp() {
  const [weather, setWeather] = useState(MOCK_WEATHER);
  const [forecast, setForecast] = useState(MOCK_FORECAST);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState("C");
  
  async function fetchCuaca(kota) {
    setLoading(true); setError(null);
    try {
      const geoRes = await fetch(\`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(kota)}&count=1&language=id\`);
      const geoData = await geoRes.json();
      if (!geoData.results?.length) throw new Error("Kota tidak ditemukan");
      const { latitude, longitude, name, country } = geoData.results[0];
      
      const [wRes, fRes] = await Promise.all([
        fetch(\`https://api.open-meteo.com/v1/forecast?latitude=\${latitude}&longitude=\${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto\`),
        fetch(\`https://api.open-meteo.com/v1/forecast?latitude=\${latitude}&longitude=\${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7\`),
      ]);
      
      const wData = await wRes.json();
      const fData = await fRes.json();
      
      setWeather({
        kota: name, negara: country,
        suhu: Math.round(wData.current.temperature_2m),
        kondisi: "Cerah", humidity: wData.current.relative_humidity_2m,
        angin: wData.current.wind_speed_10m, kode: wData.current.weather_code,
      });
      
      setForecast(fData.daily.time.map((t, i) => ({
        tanggal: t, kode: fData.daily.weather_code[i],
        max: Math.round(fData.daily.temperature_2m_max[i]),
        min: Math.round(fData.daily.temperature_2m_min[i]),
      })));
    } catch (err) {
      console.log("API gagal, pakai mock:", err.message);
      setError("Offline — data mock ditampilkan");
    } finally { setLoading(false); }
  }
  
  return (
    <div className="weather-app">
      <h1>🌤️ Weather App</h1>
      <SearchBar onSearch={fetchCuaca} loading={loading} />
      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard data={weather} unit={unit} onToggleUnit={() => setUnit(unit === "C" ? "F" : "C")} />}
      {forecast && <Forecast harian={forecast} unit={unit} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<WeatherApp />);`,
  },
}),

/* ---------- HARI 91 ---------- */
CQ_DAY({
  hari: 91,
  judul: 'Mini Proyek: Notes App — CRUD',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Notes app React: create, read, update, delete.',
  teori: `
## Notes App — CRUD Lengkap

Bangun aplikasi catatan dengan semua operasi CRUD (Create, Read, Update, Delete).

### Struktur komponen

\`\`\`
NotesApp/
├── App.js           — state management
├── NoteForm.js      — form tambah/edit
├── NoteList.js      — list notes
├── NoteCard.js      — satu note card
└── SearchBar.js     — cari notes
\`\`\`

### Data model

\`\`\`jsx
{
  id: 1,
  judul: "Ide Proyek",
  isi: "Buat aplikasi catatan dengan React...",
  warna: "#FFC20E",
  pinned: false,
  dibuat: Date.now(),
  diubah: Date.now()
}
\`\`\`

### CRUD operations

\`\`\`jsx
// Create
function tambahNote(note) {
  setNotes([{ ...note, id: Date.now(), dibuat: Date.now() }, ...notes]);
}

// Read — filter + search
const filtered = notes.filter(n => 
  n.judul.toLowerCase().includes(search.toLowerCase()) ||
  n.isi.toLowerCase().includes(search.toLowerCase())
);

// Update
function updateNote(id, updates) {
  setNotes(notes.map(n => n.id === id ? { ...n, ...updates, diubah: Date.now() } : n));
}

// Delete
function hapusNote(id) {
  setNotes(notes.filter(n => n.id !== id));
}
\`\`\`

### Pin notes

\`\`\`jsx
// Pinned notes di atas
const pinned = filtered.filter(n => n.pinned);
const unpinned = filtered.filter(n => !n.pinned);
const sorted = [...pinned, ...unpinned];
\`\`\`

> Target: Notes App dengan CRUD lengkap + search + pin.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Notes App CRUD ===
function NoteCard({ note, onEdit, onHapus, onPin }) {
  return (
    <div className="note-card" style={{ borderLeftColor: note.warna }}>
      <div className="note-header">
        <h3>{note.judul}</h3>
        <div className="note-actions">
          <button onClick={() => onPin(note.id)}>{note.pinned ? "📌" : "📍"}</button>
          <button onClick={() => onEdit(note)}>✏️</button>
          <button onClick={() => onHapus(note.id)}>×</button>
        </div>
      </div>
      <p>{note.isi}</p>
      <small>{new Date(note.dibuat).toLocaleDateString("id-ID")}</small>
    </div>
  );
}

function NoteForm({ note, onSave, onCancel }) {
  const [form, setForm] = useState(note || { judul: "", isi: "", warna: "#FFC20E" });
  
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.judul.trim() || !form.isi.trim()) return;
    onSave(form);
  }
  
  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input value={form.judul} onChange={e => setForm({ ...form, judul: e.target.value })} placeholder="Judul..." />
      <textarea value={form.isi} onChange={e => setForm({ ...form, isi: e.target.value })} placeholder="Isi catatan..." />
      <div className="warna-picker">
        {["#FFC20E", "#2EC866", "#4A90D9", "#9B59B6", "#E63946"].map(w => (
          <button key={w} type="button" className={form.warna === w ? "selected" : ""} style={{ background: w }} onClick={() => setForm({ ...form, warna: w })} />
        ))}
      </div>
      <button type="submit">{note ? "Update" : "Tambah"}</button>
      {note && <button type="button" onClick={onCancel}>Batal</button>}
    </form>
  );
}`,
      penjelasan: 'Notes App dengan CRUD, pin, warna, dan search.'
    }
  ],
  latihan: `**Tugas hari ini (~45 menit):**

1. Buat \`NoteForm\` — tambah/edit note dengan warna
2. Buat \`NoteCard\` — tampilkan note dengan actions
3. CRUD: tambah, edit, hapus
4. Search notes berdasarkan judul/isi
5. Pin/unpin notes (pinned di atas)

**Target:** Notes App dengan CRUD lengkap dan fitur search/pin.`,
  tantangan: 'Buat "categories" — notes bisa dikategorikan (kerja, pribadi, ide).',
  subTugas: [
    'Buat NoteForm component',
    'Buat NoteCard component',
    'Implement CRUD operations',
    'Tambah search functionality',
    'Tambah pin/unpin feature',
  ],
  referensi: [
    { judul: 'React Docs — Forms', url: 'https://react.dev/learn/manipulating-the-dom-with-refs' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.notes-app { max-width: 600px; margin: 0 auto; }
.notes-app h1 { color: #6E0B10; text-align: center; }
.search-bar { margin-bottom: 16px; }
.search-bar input { width: 100%; padding: 12px; border: 2px solid #E7E0D2; border-radius: 8px; font-size: 1rem; box-sizing: border-box; }
.note-form { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; margin-bottom: 16px; }
.note-form input, .note-form textarea { width: 100%; padding: 10px; border: 2px solid #E7E0D2; border-radius: 8px; margin-bottom: 8px; box-sizing: border-box; font-family: inherit; }
.note-form textarea { height: 80px; resize: vertical; }
.warna-picker { display: flex; gap: 8px; margin-bottom: 12px; }
.warna-picker button { width: 32px; height: 32px; border-radius: 50%; border: 2px solid transparent; cursor: pointer; }
.warna-picker button.selected { border-color: #1F2937; }
.note-form button { background: #C62828; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 700; margin-right: 8px; }
.note-list { display: grid; gap: 12px; }
.note-card { background: #fff; border: 2px solid #E7E0D2; border-left: 4px solid #FFC20E; border-radius: 12px; padding: 16px; }
.note-header { display: flex; justify-content: space-between; align-items: start; }
.note-header h3 { margin: 0; color: #1F2937; }
.note-actions button { background: none; border: none; cursor: pointer; font-size: 1.1rem; margin-left: 4px; }
.note-card p { color: #4B5563; margin: 8px 0; }
.note-card small { color: #6B7280; }
`,
    starterJS: `const { useState } = React;

function NoteForm({ note, onSave, onCancel }) {
  const [form, setForm] = useState(note || { judul: "", isi: "", warna: "#FFC20E" });
  function handleSubmit(e) { e.preventDefault(); if (!form.judul.trim() || !form.isi.trim()) return; onSave(form); }
  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input value={form.judul} onChange={e => setForm({ ...form, judul: e.target.value })} placeholder="Judul..." />
      <textarea value={form.isi} onChange={e => setForm({ ...form, isi: e.target.value })} placeholder="Isi catatan..." />
      <div className="warna-picker">
        {["#FFC20E", "#2EC866", "#4A90D9", "#9B59B6", "#E63946"].map(w => (
          <button key={w} type="button" className={form.warna === w ? "selected" : ""} style={{ background: w }} onClick={() => setForm({ ...form, warna: w })} />
        ))}
      </div>
      <button type="submit">{note ? "Update" : "Tambah"}</button>
      {note && <button type="button" onClick={onCancel}>Batal</button>}
    </form>
  );
}

function NoteCard({ note, onEdit, onHapus, onPin }) {
  return (
    <div className="note-card" style={{ borderLeftColor: note.warna }}>
      <div className="note-header">
        <h3>{note.judul}</h3>
        <div className="note-actions">
          <button onClick={() => onPin(note.id)}>{note.pinned ? "📌" : "📍"}</button>
          <button onClick={() => onEdit(note)}>✏️</button>
          <button onClick={() => onHapus(note.id)}>×</button>
        </div>
      </div>
      <p>{note.isi}</p>
      <small>{new Date(note.dibuat).toLocaleDateString("id-ID")}</small>
    </div>
  );
}

function NotesApp() {
  const [notes, setNotes] = useState([
    { id: 1, judul: "Ide Proyek", isi: "Buat aplikasi catatan dengan React dan localStorage...", warna: "#FFC20E", pinned: true, dibuat: Date.now() - 86400000 },
    { id: 2, judul: "Belajar React", isi: "Pahami useState, useEffect, dan Context API...", warna: "#4A90D9", pinned: false, dibuat: Date.now() - 3600000 },
  ]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  const filtered = notes.filter(n => 
    n.judul.toLowerCase().includes(search.toLowerCase()) || 
    n.isi.toLowerCase().includes(search.toLowerCase())
  );
  const sorted = [...filtered.filter(n => n.pinned), ...filtered.filter(n => !n.pinned)];
  
  function tambahNote(note) {
    setNotes([{ ...note, id: Date.now(), dibuat: Date.now(), pinned: false }, ...notes]);
    setShowForm(false); setEditing(null);
  }
  function updateNote(note) {
    setNotes(notes.map(n => n.id === note.id ? { ...n, ...note, diubah: Date.now() } : n));
    setShowForm(false); setEditing(null);
  }
  function hapusNote(id) { setNotes(notes.filter(n => n.id !== id)); }
  function togglePin(id) { setNotes(notes.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n)); }
  function editNote(note) { setEditing(note); setShowForm(true); }
  
  return (
    <div className="notes-app">
      <h1>📝 Notes App</h1>
      <div className="search-bar">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Cari catatan..." />
      </div>
      {(showForm || editing) && (
        <NoteForm note={editing} onSave={editing ? updateNote : tambahNote} onCancel={() => { setShowForm(false); setEditing(null); }} />
      )}
      {!showForm && !editing && (
        <button onClick={() => setShowForm(true)} style={{ background: "#C62828", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 700, marginBottom: 16 }}>+ Catatan Baru</button>
      )}
      <div className="note-list">
        {sorted.map(note => (
          <NoteCard key={note.id} note={note} onEdit={editNote} onHapus={hapusNote} onPin={togglePin} />
        ))}
        {sorted.length === 0 && <p style={{ textAlign: "center", color: "#6B7280" }}>Tidak ada catatan.</p>}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<NotesApp />);`,
  },
}),

/* ---------- HARI 92 ---------- */
CQ_DAY({
  hari: 92,
  judul: 'Mini Proyek: Notes App — Storage',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Simpan notes ke localStorage + kategorisasi.',
  teori: `
## Notes App — Persistence & Categories

Kemarin CRUD. Hari ini: simpan ke localStorage + kategorisasi notes.

### localStorage untuk notes

\`\`\`jsx
// Load saat mount
const [notes, setNotes] = useState(() => {
  const saved = localStorage.getItem("notes");
  return saved ? JSON.parse(saved) : [];
});

// Save setiap perubahan
useEffect(() => {
  localStorage.setItem("notes", JSON.stringify(notes));
}, [notes]);
\`\`\`

### Categories

\`\`\`jsx
const categories = ["Kerja", "Pribadi", "Ide", "Belajar"];

// Filter by category
const filtered = notes.filter(n => 
  (!category || n.kategori === category) &&
  (n.judul.toLowerCase().includes(search.toLowerCase()) || 
   n.isi.toLowerCase().includes(search.toLowerCase()))
);
\`\`\`

### Category colors

\`\`\`jsx
const categoryColors = {
  "Kerja": "#4A90D9",
  "Pribadi": "#2EC866",
  "Ide": "#FFC20E",
  "Belajar": "#9B59B6",
};
\`\`\`

### Export/Import notes

\`\`\`jsx
// Export
function exportNotes() {
  const blob = new Blob([JSON.stringify(notes, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "notes.json";
  a.click();
}

// Import
function importNotes(file) {
  const reader = new FileReader();
  reader.onload = e => {
    const data = JSON.parse(e.target.result);
    setNotes(data);
  };
  reader.readAsText(file);
}
\`\`\`

> Target: Notes App yang **persistent** — data tidak hilang saat refresh!
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === localStorage + categories ===
function NotesApp() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes-app");
    return saved ? JSON.parse(saved) : [];
  });
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  
  useEffect(() => {
    localStorage.setItem("notes-app", JSON.stringify(notes));
  }, [notes]);
  
  const categories = ["Kerja", "Pribadi", "Ide", "Belajar"];
  const categoryColors = {
    "Kerja": "#4A90D9",
    "Pribadi": "#2EC866",
    "Ide": "#FFC20E",
    "Belajar": "#9B59B6",
  };
  
  const filtered = notes.filter(n => 
    (!category || n.kategori === category) &&
    (n.judul.toLowerCase().includes(search.toLowerCase()) || 
     n.isi.toLowerCase().includes(search.toLowerCase()))
  );
  
  // ... CRUD functions ...
  
  return (
    <div>
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari..." />
      <div className="category-filter">
        <button className={!category ? "active" : ""} onClick={() => setCategory("")}>Semua</button>
        {categories.map(c => (
          <button key={c} className={category === c ? "active" : ""} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>
      {/* ... */}
    </div>
  );
}`,
      penjelasan: 'localStorage persistence + category filtering.'
    }
  ],
  latihan: `**Tugas hari ini (~40 menit):**

1. Load notes dari localStorage saat mount
2. Save notes ke localStorage setiap perubahan
3. Tambah kategori ke note form
4. Filter by category
5. (Bonus) Export/import notes sebagai JSON

**Target:** Notes App persistent dengan kategorisasi.`,
  tantangan: 'Buat "trash" — notes yang dihapus masuk trash dulu, bisa restore.',
  subTugas: [
    'Implement localStorage persistence',
    'Tambah kategori ke notes',
    'Filter by category',
    'Category colors',
    'Export/import notes',
  ],
  referensi: [
    { judul: 'MDN — localStorage', url: 'https://developer.mozilla.org/id/docs/Web/API/Window/localStorage' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.notes-app { max-width: 600px; margin: 0 auto; }
.notes-app h1 { color: #6E0B10; text-align: center; }
.search-bar input { width: 100%; padding: 12px; border: 2px solid #E7E0D2; border-radius: 8px; font-size: 1rem; box-sizing: border-box; margin-bottom: 12px; }
.category-filter { display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap; }
.category-filter button { padding: 6px 14px; border: 2px solid #E7E0D2; border-radius: 99px; background: #fff; cursor: pointer; font-weight: 700; font-size: .8rem; }
.category-filter button.active { background: #C62828; color: #fff; border-color: #C62828; }
.note-form { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; margin-bottom: 16px; }
.note-form input, .note-form textarea, .note-form select { width: 100%; padding: 10px; border: 2px solid #E7E0D2; border-radius: 8px; margin-bottom: 8px; box-sizing: border-box; font-family: inherit; }
.note-form textarea { height: 80px; resize: vertical; }
.note-form button { background: #C62828; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 700; margin-right: 8px; }
.note-list { display: grid; gap: 12px; }
.note-card { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; border-left: 4px solid #FFC20E; }
.note-header { display: flex; justify-content: space-between; align-items: start; }
.note-header h3 { margin: 0; color: #1F2937; }
.note-actions button { background: none; border: none; cursor: pointer; font-size: 1.1rem; margin-left: 4px; }
.note-card p { color: #4B5563; margin: 8px 0; }
.note-card small { color: #6B7280; }
.kategori-badge { display: inline-block; padding: 2px 8px; border-radius: 99px; font-size: .75rem; font-weight: 700; color: #fff; margin-left: 8px; }
`,
    starterJS: `const { useState, useEffect } = React;

const CATEGORIES = ["Kerja", "Pribadi", "Ide", "Belajar"];
const CATEGORY_COLORS = { "Kerja": "#4A90D9", "Pribadi": "#2EC866", "Ide": "#FFC20E", "Belajar": "#9B59B6" };

function NoteForm({ note, onSave, onCancel }) {
  const [form, setForm] = useState(note || { judul: "", isi: "", kategori: "Ide" });
  function handleSubmit(e) { e.preventDefault(); if (!form.judul.trim() || !form.isi.trim()) return; onSave(form); }
  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input value={form.judul} onChange={e => setForm({ ...form, judul: e.target.value })} placeholder="Judul..." />
      <textarea value={form.isi} onChange={e => setForm({ ...form, isi: e.target.value })} placeholder="Isi catatan..." />
      <select value={form.kategori} onChange={e => setForm({ ...form, kategori: e.target.value })}>
        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <button type="submit">{note ? "Update" : "Tambah"}</button>
      {note && <button type="button" onClick={onCancel}>Batal</button>}
    </form>
  );
}

function NoteCard({ note, onEdit, onHapus, onPin }) {
  return (
    <div className="note-card" style={{ borderLeftColor: CATEGORY_COLORS[note.kategori] || "#FFC20E" }}>
      <div className="note-header">
        <h3>{note.judul} <span className="kategori-badge" style={{ background: CATEGORY_COLORS[note.kategori] }}>{note.kategori}</span></h3>
        <div className="note-actions">
          <button onClick={() => onPin(note.id)}>{note.pinned ? "📌" : "📍"}</button>
          <button onClick={() => onEdit(note)}>✏️</button>
          <button onClick={() => onHapus(note.id)}>×</button>
        </div>
      </div>
      <p>{note.isi}</p>
      <small>{new Date(note.dibuat).toLocaleDateString("id-ID")}</small>
    </div>
  );
}

function NotesApp() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes-app");
    return saved ? JSON.parse(saved) : [
      { id: 1, judul: "Ide Proyek", isi: "Buat aplikasi catatan dengan React...", kategori: "Ide", pinned: true, dibuat: Date.now() - 86400000 },
      { id: 2, judul: "Belajar React", isi: "Pahami hooks dan Context API...", kategori: "Belajar", pinned: false, dibuat: Date.now() - 3600000 },
    ];
  });
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  useEffect(() => {
    localStorage.setItem("notes-app", JSON.stringify(notes));
  }, [notes]);
  
  const filtered = notes.filter(n => 
    (!category || n.kategori === category) &&
    (n.judul.toLowerCase().includes(search.toLowerCase()) || n.isi.toLowerCase().includes(search.toLowerCase()))
  );
  const sorted = [...filtered.filter(n => n.pinned), ...filtered.filter(n => !n.pinned)];
  
  function tambahNote(note) { setNotes([{ ...note, id: Date.now(), dibuat: Date.now(), pinned: false }, ...notes]); setShowForm(false); setEditing(null); }
  function updateNote(note) { setNotes(notes.map(n => n.id === note.id ? { ...n, ...note } : n)); setShowForm(false); setEditing(null); }
  function hapusNote(id) { setNotes(notes.filter(n => n.id !== id)); }
  function togglePin(id) { setNotes(notes.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n)); }
  function editNote(note) { setEditing(note); setShowForm(true); }
  
  return (
    <div className="notes-app">
      <h1>📝 Notes App</h1>
      <div className="search-bar"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Cari catatan..." /></div>
      <div className="category-filter">
        <button className={!category ? "active" : ""} onClick={() => setCategory("")}>Semua</button>
        {CATEGORIES.map(c => <button key={c} className={category === c ? "active" : ""} onClick={() => setCategory(c)}>{c}</button>)}
      </div>
      {(showForm || editing) && <NoteForm note={editing} onSave={editing ? updateNote : tambahNote} onCancel={() => { setShowForm(false); setEditing(null); }} />}
      {!showForm && !editing && <button onClick={() => setShowForm(true)} style={{ background: "#C62828", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 700, marginBottom: 16 }}>+ Catatan Baru</button>}
      <div className="note-list">
        {sorted.map(note => <NoteCard key={note.id} note={note} onEdit={editNote} onHapus={hapusNote} onPin={togglePin} />)}
        {sorted.length === 0 && <p style={{ textAlign: "center", color: "#6B7280" }}>Tidak ada catatan.</p>}
      </div>
      <p style={{ textAlign: "center", fontSize: ".75rem", color: "#6B7280", marginTop: 16 }}>💾 Tersimpan di localStorage — refresh untuk test!</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<NotesApp />);`,
  },
}),

/* ---------- HARI 93 ---------- */
CQ_DAY({
  hari: 93,
  judul: 'Component Composition Lanjut',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Compound components & render props pattern.',
  teori: `
## Advanced Composition Patterns

Kemarin kamu belajar children & slots. Hari ini: pattern yang lebih advanced.

### Compound Components

Satu family komponen yang bekerja bersama — seperti \`<Tabs>\`, \`<Modal>\`, \`<Accordion>\`.

\`\`\`jsx
// Cara pakai — deklaratif!
<Accordion>
  <Accordion.Item title="FAQ 1">Jawaban 1</Accordion.Item>
  <Accordion.Item title="FAQ 2">Jawaban 2</Accordion.Item>
</Accordion>
\`\`\`

### Implementasi dengan Context

\`\`\`jsx
const AccordionContext = createContext();

function Accordion({ children }) {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <AccordionContext.Provider value={{ openIndex, setOpenIndex }}>
      <div className="accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

Accordion.Item = function Item({ title, children, index }) {
  const { openIndex, setOpenIndex } = useContext(AccordionContext);
  const isOpen = openIndex === index;
  return (
    <div className="accordion-item">
      <button onClick={() => setOpenIndex(isOpen ? null : index)}>{title}</button>
      {isOpen && <div className="accordion-content">{children}</div>}
    </div>
  );
};
\`\`\`

### Render Props

\`\`\`jsx
function DataFetcher({ url, render }) {
  const [data, setData] = useState(null);
  useEffect(() => { fetch(url).then(r => r.json()).then(setData); }, [url]);
  if (!data) return <p>Loading...</p>;
  return render(data);
}

<DataFetcher url="/api/users" render={users => <ul>{users.map(u => <li>{u.name}</li>)}</ul>} />
\`\`\`

### Children as function

\`\`\`jsx
<MouseTracker>
  {({ x, y }) => <p>Mouse di {x}, {y}</p>}
</MouseTracker>
\`\`\`

> Pattern ini dipakai di library seperti React Router, React Spring, dll.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Compound Components ===
const AccordionContext = createContext();

function Accordion({ children }) {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <AccordionContext.Provider value={{ openIndex, setOpenIndex }}>
      <div className="accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

Accordion.Item = function Item({ title, children, index }) {
  const { openIndex, setOpenIndex } = useContext(AccordionContext);
  const isOpen = openIndex === index;
  return (
    <div className="accordion-item">
      <button className="accordion-header" onClick={() => setOpenIndex(isOpen ? null : index)}>
        {title} {isOpen ? "−" : "+"}
      </button>
      {isOpen && <div className="accordion-content">{children}</div>}
    </div>
  );
};

// === Render Props ===
function DataFetcher({ url, children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(url).then(r => r.json()).then(d => { setData(d); setLoading(false); });
  }, [url]);
  if (loading) return <p>Loading...</p>;
  return children(data);
}

// === Pemakaian ===
function App() {
  return (
    <div>
      <h2>FAQ</h2>
      <Accordion>
        <Accordion.Item title="Apa itu React?" index={0}>
          Library JavaScript untuk membangun UI.
        </Accordion.Item>
        <Accordion.Item title="Apa itu JSX?" index={1}>
          Sintaks HTML di dalam JavaScript.
        </Accordion.Item>
        <Accordion.Item title="Apa itu hooks?" index={2}>
          Functions yang memungkinkan pakai state di function components.
        </Accordion.Item>
      </Accordion>
    </div>
  );
}`,
      penjelasan: 'Compound components (Accordion) + render props (DataFetcher).'
    }
  ],
  latihan: `**Tugas hari ini (~40 menit):**

1. Buat \`Accordion\` compound component
2. Buat \`Tabs\` compound component (dengan Context)
3. Buat \`DataFetcher\` dengan render props
4. Buat \`MouseTracker\` dengan children as function
5. Dokumentasikan pattern yang kamu pakai

**Target:** paham advanced composition patterns.`,
  tantangan: 'Buat \`Modal\` compound component — Modal.Header, Modal.Body, Modal.Footer.',
  subTugas: [
    'Pahami compound components',
    'Pahami render props pattern',
    'Pahami children as function',
    'Buat Accordion atau Tabs',
    'Buat DataFetcher atau MouseTracker',
  ],
  referensi: [
    { judul: 'React Docs — Composition', url: 'https://react.dev/learn/passing-props-to-a-component' },
    { judul: 'React Docs — Children', url: 'https://react.dev/reference/react/Children' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.accordion { max-width: 500px; }
.accordion-item { border: 2px solid #E7E0D2; border-radius: 8px; margin-bottom: 8px; overflow: hidden; }
.accordion-header { width: 100%; padding: 14px 16px; background: #fff; border: none; text-align: left; font-weight: 700; cursor: pointer; font-size: 1rem; }
.accordion-header:hover { background: #FDF3E1; }
.accordion-content { padding: 14px 16px; background: #FDF3E1; border-top: 1px solid #E7E0D2; }
h2 { color: #6E0B10; }
`,
    starterJS: `const { useState, useContext, createContext } = React;

// === Accordion compound component ===
const AccordionContext = createContext();

function Accordion({ children }) {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <AccordionContext.Provider value={{ openIndex, setOpenIndex }}>
      <div className="accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

Accordion.Item = function Item({ title, children, index }) {
  const { openIndex, setOpenIndex } = useContext(AccordionContext);
  const isOpen = openIndex === index;
  return (
    <div className="accordion-item">
      <button className="accordion-header" onClick={() => setOpenIndex(isOpen ? null : index)}>
        {title} <span style={{ float: "right" }}>{isOpen ? "−" : "+"}</span>
      </button>
      {isOpen && <div className="accordion-content">{children}</div>}
    </div>
  );
};

// === Render props demo ===
function Counter({ children }) {
  const [count, setCount] = useState(0);
  return children({ count, increment: () => setCount(count + 1), reset: () => setCount(0) });
}

function App() {
  return (
    <div>
      <h2>Accordion (Compound Component)</h2>
      <Accordion>
        <Accordion.Item title="Apa itu React?" index={0}>
          Library JavaScript untuk membangun UI yang interaktif.
        </Accordion.Item>
        <Accordion.Item title="Apa itu JSX?" index={1}>
          Sintaks yang terlihat seperti HTML tapi sebenarnya JavaScript.
        </Accordion.Item>
        <Accordion.Item title="Apa itu hooks?" index={2}>
          Functions seperti useState dan useEffect untuk state & effects.
        </Accordion.Item>
      </Accordion>
      
      <h2 style={{ marginTop: 30 }}>Render Props (Children as Function)</h2>
      <Counter>
        {({ count, increment, reset }) => (
          <div style={{ padding: 16, background: "#fff", border: "2px solid #E7E0D2", borderRadius: 8 }}>
            <p>Count: <strong>{count}</strong></p>
            <button onClick={increment} style={{ marginRight: 8 }}>+1</button>
            <button onClick={reset}>Reset</button>
          </div>
        )}
      </Counter>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 94 ---------- */
CQ_DAY({
  hari: 94,
  judul: 'Custom Hooks',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'useLocalStorage, useFetch — ekstrak logika ke custom hook.',
  teori: `
## Custom Hooks = reuse logic

Kalau kamu menulis logic yang sama di banyak komponen → jadikan custom hook!

### Aturan custom hooks

- Nama selalu mulai \`use\` (useLocalStorage, useFetch)
- Bisa pakai hooks lain di dalamnya
- Return value apapun yang dibutuhkan

### useLocalStorage

\`\`\`jsx
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  
  return [value, setValue];
}

// Pakai di mana saja:
const [notes, setNotes] = useLocalStorage("notes", []);
const [theme, setTheme] = useLocalStorage("theme", "light");
\`\`\`

### useFetch

\`\`\`jsx
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);
  
  return { data, loading, error };
}

// Pakai:
const { data: users, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");
\`\`\`

### useToggle

\`\`\`jsx
function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue(v => !v);
  return [value, toggle];
}
\`\`\`

> Custom hooks = "functions untuk logic yang reusable" — ini skill advanced React!
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Custom Hooks Library ===
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then(res => { if (!res.ok) throw new Error("HTTP " + res.status); return res.json(); })
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);
  
  return { data, loading, error };
}

function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue(v => !v);
  return [value, toggle];
}

// === Pemakaian ===
function App() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [showModal, toggleModal] = useToggle(false);
  const { data: users, loading } = useFetch("https://jsonplaceholder.typicode.com/users?_limit=3");
  
  return (
    <div style={{ background: theme === "dark" ? "#1a1a2e" : "#fff", color: theme === "dark" ? "#fff" : "#1F2937", padding: 20 }}>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>Toggle Theme</button>
      <button onClick={toggleModal}>Toggle Modal</button>
      {showModal && <div>Modal content!</div>}
      {loading ? <p>Loading...</p> : <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>}
    </div>
  );
}`,
      penjelasan: 'Custom hooks: useLocalStorage, useFetch, useToggle — reusable logic.'
    }
  ],
  latihan: `**Tugas hari ini (~40 menit):**

1. Buat \`useLocalStorage\` hook
2. Buat \`useFetch\` hook dengan loading/error
3. Buat \`useToggle\` hook
4. Refactor proyek sebelumnya pakai custom hooks
5. (Bonus) Buat \`useDebounce\` atau \`useWindowSize\`

**Target:** custom hooks sendiri yang bisa dipakai ulang.`,
  tantangan: 'Buat \`usePrevious\` hook — return value sebelumnya (untuk animasi/transisi).',
  subTugas: [
    'Buat useLocalStorage hook',
    'Buat useFetch hook',
    'Buat useToggle hook',
    'Refactor code pakai custom hooks',
    'Tulis catatan: kapan buat custom hook',
  ],
  referensi: [
    { judul: 'React Docs — Custom Hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `button { background: #C62828; color: #fff; border: none; padding: 10px 16px; border-radius: 8px; cursor: pointer; font-weight: 700; margin: 4px; }
ul { list-style: none; padding: 0; }
li { padding: 8px; border-bottom: 1px solid #E7E0D2; }
.app { padding: 20px; border-radius: 12px; transition: background .3s, color .3s; }
`,
    starterJS: `const { useState, useEffect } = React;

// === Custom Hooks ===
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue(v => !v);
  return [value, toggle];
}

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then(res => { if (!res.ok) throw new Error("HTTP " + res.status); return res.json(); })
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);
  return { data, loading, error };
}

// === Demo ===
function App() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [showInfo, toggleInfo] = useToggle(false);
  const { data: users, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users?_limit=5");
  
  return (
    <div className="app" style={{ background: theme === "dark" ? "#1a1a2e" : "#FDF3E1", color: theme === "dark" ? "#fff" : "#1F2937" }}>
      <h2>Custom Hooks Demo</h2>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>Theme: {theme}</button>
      <button onClick={toggleInfo}>Toggle Info</button>
      {showInfo && <p>Info: custom hooks menyimpan logic reusable!</p>}
      
      <h3>useFetch — Users</h3>
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error.message}</p>}
      {users && (
        <ul>
          {users.map(u => <li key={u.id}>{u.name} — {u.email}</li>)}
        </ul>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 95 ---------- */
CQ_DAY({
  hari: 95,
  judul: 'Mini Proyek: Dashboard — Layout',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Dashboard layout: sidebar, header, grid kartu stat.',
  teori: `
## Dashboard — Layout Proyek

Bangun dashboard admin/analytics — layout kompleks dengan sidebar, header, dan grid kartu.

### Struktur layout

\`\`\`
Dashboard/
├── App.js              — layout container
├── components/
│   ├── Sidebar.js      — navigasi sidebar
│   ├── Header.js       — top bar + user menu
│   ├── StatCard.js     — kartu statistik
│   ├── ChartCard.js    — kartu chart
│   └── ActivityFeed.js — feed aktivitas
└── styles.css
\`\`\`

### Layout CSS Grid

\`\`\`css
.dashboard {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: 60px 1fr;
  height: 100vh;
}
.sidebar { grid-row: 1 / 3; }
.header { grid-column: 2; }
.content { grid-column: 2; padding: 24px; }
\`\`\`

### StatCard component

\`\`\`jsx
function StatCard({ icon, label, value, change, trend }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
        <span className={"stat-change " + trend}>{change}</span>
      </div>
    </div>
  );
}
\`\`\`

### Grid kartu

\`\`\`css
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}
\`\`\`

> Target: Dashboard layout yang rapi dan responsive.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Dashboard Layout ===
function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>⚔️ Code Quest</h2>
      <nav>
        <a href="#" className="active">📊 Dashboard</a>
        <a href="#">🗺️ Roadmap</a>
        <a href="#">📝 Catatan</a>
        <a href="#">🏆 Lencana</a>
      </nav>
    </aside>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Dashboard</h1>
      <div className="user-menu">
        <span>Raka</span>
        <button>Logout</button>
      </div>
    </header>
  );
}

function StatCard({ icon, label, value, change, trend }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
        <span className={"stat-change " + trend}>{change}</span>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <Header />
      <main className="content">
        <div className="stats-grid">
          <StatCard icon="⭐" label="XP" value="1,250" change="+50 hari ini" trend="up" />
          <StatCard icon="🔥" label="Streak" value="12 hari" change="Terbaik: 30" trend="up" />
          <StatCard icon="📅" label="Hari Selesai" value="45" change="+3 minggu ini" trend="up" />
          <StatCard icon="🏆" label="Lencana" value="8" change="+1 baru" trend="up" />
        </div>
        <div className="charts-grid">
          <div className="chart-card">Chart 1</div>
          <div className="chart-card">Chart 2</div>
        </div>
      </main>
    </div>
  );
}`,
      penjelasan: 'Dashboard layout: sidebar, header, stat cards grid.'
    }
  ],
  latihan: `**Tugas hari ini (~45 menit):**

1. Buat \`Sidebar\` component dengan navigasi
2. Buat \`Header\` component dengan user menu
3. Buat \`StatCard\` component (icon, label, value, change)
4. Layout grid: sidebar + header + content
5. Grid kartu statistik responsive

**Target:** Dashboard layout yang rapi dan siap diisi data.`,
  tantangan: 'Buat "collapsible sidebar" — klik untuk minimize/expand.',
  subTugas: [
    'Buat Sidebar component',
    'Buat Header component',
    'Buat StatCard component',
    'Layout grid dashboard',
    'Grid kartu statistik',
  ],
  referensi: [
    { judul: 'CSS Grid — MDN', url: 'https://developer.mozilla.org/id/docs/Web/CSS/CSS_grid_layout' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.dashboard { display: grid; grid-template-columns: 200px 1fr; grid-template-rows: 50px 1fr; height: 100vh; font-family: 'Montserrat', sans-serif; }
.sidebar { grid-row: 1 / 3; background: #6E0B10; color: #fff; padding: 16px; }
.sidebar h2 { font-size: 1rem; margin: 0 0 16px; }
.sidebar a { display: block; color: #FFC20E; text-decoration: none; padding: 8px; border-radius: 6px; margin-bottom: 4px; font-weight: 700; font-size: .85rem; }
.sidebar a.active, .sidebar a:hover { background: rgba(255,255,255,.1); }
.header { grid-column: 2; background: #fff; border-bottom: 2px solid #E7E0D2; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; }
.header h1 { font-size: 1.2rem; color: #1F2937; margin: 0; }
.user-menu { display: flex; align-items: center; gap: 12px; }
.user-menu button { background: #C62828; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-weight: 700; font-size: .8rem; }
.content { grid-column: 2; padding: 24px; background: #F5F1EA; overflow-y: auto; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 24px; }
.stat-card { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; display: flex; align-items: center; gap: 12px; }
.stat-icon { font-size: 2rem; }
.stat-info { display: flex; flex-direction: column; }
.stat-label { font-size: .75rem; color: #6B7280; font-weight: 700; }
.stat-value { font-size: 1.5rem; font-weight: 800; color: #1F2937; }
.stat-change { font-size: .75rem; }
.stat-change.up { color: #2EC866; }
.charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.chart-card { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 24px; min-height: 200px; display: flex; align-items: center; justify-content: center; color: #6B7280; }
`,
    starterJS: `function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>⚔️ Code Quest</h2>
      <nav>
        <a href="#" className="active">📊 Dashboard</a>
        <a href="#">🗺️ Roadmap</a>
        <a href="#">📝 Catatan</a>
        <a href="#">🏆 Lencana</a>
        <a href="#">⚙️ Settings</a>
      </nav>
    </aside>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Dashboard</h1>
      <div className="user-menu">
        <span>Raka · Level 12</span>
        <button>Logout</button>
      </div>
    </header>
  );
}

function StatCard({ icon, label, value, change, trend }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
        <span className={"stat-change " + trend}>{change}</span>
      </div>
    </div>
  );
}

function ChartCard({ title }) {
  return (
    <div className="chart-card">
      <h3 style={{ color: "#6E0B10", marginTop: 0 }}>{title}</h3>
      <p>Chart akan tampil di sini — besok kita fetch data!</p>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <Header />
      <main className="content">
        <div className="stats-grid">
          <StatCard icon="⭐" label="Total XP" value="1,250" change="+50 hari ini" trend="up" />
          <StatCard icon="🔥" label="Streak" value="12 hari" change="Terbaik: 30" trend="up" />
          <StatCard icon="📅" label="Hari Selesai" value="45" change="+3 minggu ini" trend="up" />
          <StatCard icon="🏆" label="Lencana" value="8" change="+1 baru" trend="up" />
        </div>
        <div className="charts-grid">
          <ChartCard title="XP per Minggu" />
          <ChartCard title="Topik Terpopuler" />
        </div>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Dashboard />);`,
  },
}),

/* ---------- HARI 96 ---------- */
CQ_DAY({
  hari: 96,
  judul: 'Mini Proyek: Dashboard — Data',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Data dashboard: fetch stats, chart sederhana (recharts/svg).',
  teori: `
## Dashboard — Data & Charts

Kemarin layout. Hari ini: isi dengan data nyata + charts.

### Fetch stats data

\`\`\`jsx
function useDashboardData() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Fetch dari API atau localStorage
    fetch("/api/stats")
      .then(res => res.json())
      .then(data => { setStats(data); setLoading(false); });
  }, []);
  
  return { stats, loading };
}
\`\`\`

### Chart sederhana dengan SVG

Tanpa library — buat bar chart dengan SVG:

\`\`\`jsx
function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.value));
  return (
    <svg width="100%" height="200">
      {data.map((d, i) => {
        const height = (d.value / max) * 180;
        return (
          <g key={i}>
            <rect x={i * 40 + 10} y={200 - height} width="30" height={height} fill="#C62828" />
            <text x={i * 40 + 25} y="195" textAnchor="middle" fontSize="10">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
\`\`\`

### Data mock untuk development

\`\`\`jsx
const MOCK_STATS = {
  xp: { total: 1250, weekly: [200, 350, 150, 400, 300, 250, 200] },
  streak: { current: 12, best: 30 },
  topics: [
    { name: "HTML", count: 45 },
    { name: "CSS", count: 38 },
    { name: "JavaScript", count: 52 },
    { name: "React", count: 15 },
  ],
};
\`\`\`

> Target: Dashboard dengan data nyata + visualisasi sederhana.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Bar Chart dengan SVG ===
function BarChart({ data, warna = "#C62828" }) {
  const max = Math.max(...data.map(d => d.value));
  const width = 100 / data.length;
  
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ height: 200, width: "100%" }}>
      {data.map((d, i) => {
        const height = (d.value / max) * 80;
        return (
          <g key={i}>
            <rect x={i * width + 2} y={90 - height} width={width - 4} height={height} fill={warna} rx="2" />
            <text x={i * width + width/2} y="95" textAnchor="middle" fontSize="6" fill="#6B7280">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

// === Line Chart sederhana ===
function LineChart({ data, warna = "#C62828" }) {
  const max = Math.max(...data.map(d => d.value));
  const min = Math.min(...data.map(d => d.value));
  const range = max - min || 1;
  
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 90 - ((d.value - min) / range) * 80;
    return \`\${x},\${y}\`;
  }).join(" ");
  
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ height: 200, width: "100%" }}>
      <polyline points={points} fill="none" stroke={warna} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {data.map((d, i) => (
        <circle key={i} cx={(i / (data.length - 1)) * 100} cy={90 - ((d.value - min) / range) * 80} r="2" fill={warna} />
      ))}
    </svg>
  );
}`,
      penjelasan: 'Bar chart dan line chart dengan SVG — tanpa library eksternal.'
    }
  ],
  latihan: `**Tugas hari ini (~45 menit):**

1. Fetch/mock data stats untuk dashboard
2. Buat \`BarChart\` component dengan SVG
3. Buat \`LineChart\` component untuk XP per minggu
4. Buat \`PieChart\` atau "top topics" list
5. Integrasikan ke Dashboard layout

**Target:** Dashboard dengan data + charts yang informatif.`,
  tantangan: 'Buat "heatmap" — grid kalender yang menunjukkan aktivitas per hari.',
  subTugas: [
    'Fetch/mock data stats',
    'Buat BarChart component',
    'Buat LineChart component',
    'Integrasi ke Dashboard',
    'Styling charts yang rapi',
  ],
  referensi: [
    { judul: 'MDN — SVG', url: 'https://developer.mozilla.org/id/docs/Web/SVG' },
    { judul: 'Recharts (opsional)', url: 'https://recharts.org/' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.dashboard { display: grid; grid-template-columns: 200px 1fr; grid-template-rows: 50px 1fr; height: 100vh; font-family: 'Montserrat', sans-serif; }
.sidebar { grid-row: 1 / 3; background: #6E0B10; color: #fff; padding: 16px; }
.sidebar h2 { font-size: 1rem; margin: 0 0 16px; }
.sidebar a { display: block; color: #FFC20E; text-decoration: none; padding: 8px; border-radius: 6px; margin-bottom: 4px; font-weight: 700; font-size: .85rem; }
.sidebar a.active { background: rgba(255,255,255,.1); }
.header { grid-column: 2; background: #fff; border-bottom: 2px solid #E7E0D2; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; }
.header h1 { font-size: 1.2rem; margin: 0; }
.content { grid-column: 2; padding: 24px; background: #F5F1EA; overflow-y: auto; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-bottom: 20px; }
.stat-card { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 14px; }
.stat-label { font-size: .7rem; color: #6B7280; font-weight: 700; display: block; }
.stat-value { font-size: 1.4rem; font-weight: 800; color: #1F2937; }
.charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.chart-card { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 20px; }
.chart-card h3 { margin: 0 0 12px; color: #6E0B10; font-size: .9rem; }
`,
    starterJS: `// === Dashboard dengan data + charts ===
const MOCK_DATA = {
  xp: { total: 1250, weekly: [
    { label: "Sen", value: 200 }, { label: "Sel", value: 350 },
    { label: "Rab", value: 150 }, { label: "Kam", value: 400 },
    { label: "Jum", value: 300 }, { label: "Sab", value: 250 },
    { label: "Min", value: 200 },
  ]},
  topics: [
    { name: "HTML", count: 45, color: "#E34F26" },
    { name: "CSS", count: 38, color: "#1572B6" },
    { name: "JavaScript", count: 52, color: "#F7DF1E" },
    { name: "React", count: 15, color: "#61DAFB" },
  ],
};

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>⚔️ Code Quest</h2>
      <nav>
        <a href="#" className="active">📊 Dashboard</a>
        <a href="#">🗺️ Roadmap</a>
        <a href="#">📝 Catatan</a>
        <a href="#">🏆 Lencana</a>
      </nav>
    </aside>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Dashboard</h1>
      <div style={{ fontSize: ".85rem", color: "#6B7280" }}>Raka · Level 12</div>
    </header>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
    </div>
  );
}

function BarChart({ data, warna = "#C62828" }) {
  const max = Math.max(...data.map(d => d.value));
  const width = 100 / data.length;
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ height: 160, width: "100%" }}>
      {data.map((d, i) => {
        const height = (d.value / max) * 80;
        return (
          <g key={i}>
            <rect x={i * width + 2} y={90 - height} width={width - 4} height={height} fill={warna} rx="2" />
            <text x={i * width + width/2} y="95" textAnchor="middle" fontSize="6" fill="#6B7280">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function LineChart({ data, warna = "#C62828" }) {
  const max = Math.max(...data.map(d => d.value));
  const min = Math.min(...data.map(d => d.value));
  const range = max - min || 1;
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 90 - ((d.value - min) / range) * 80;
    return \`\${x},\${y}\`;
  }).join(" ");
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ height: 160, width: "100%" }}>
      <polyline points={points} fill="none" stroke={warna} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {data.map((d, i) => (
        <circle key={i} cx={(i / (data.length - 1)) * 100} cy={90 - ((d.value - min) / range) * 80} r="2" fill={warna} />
      ))}
    </svg>
  );
}

function TopicList({ topics }) {
  const max = Math.max(...topics.map(t => t.count));
  return (
    <div>
      {topics.map(t => (
        <div key={t.name} style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".8rem", marginBottom: 4 }}>
            <span>{t.name}</span><span>{t.count}</span>
          </div>
          <div style={{ height: 8, background: "#E7E0D2", borderRadius: 99 }}>
            <div style={{ height: "100%", width: (t.count / max * 100) + "%", background: t.color, borderRadius: 99 }}></div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <Header />
      <main className="content">
        <div className="stats-grid">
          <StatCard label="Total XP" value={MOCK_DATA.xp.total.toLocaleString()} />
          <StatCard label="Streak" value="12 hari" />
          <StatCard label="Hari Selesai" value="45" />
          <StatCard label="Lencana" value="8" />
        </div>
        <div className="charts-grid">
          <div className="chart-card">
            <h3>XP per Minggu</h3>
            <BarChart data={MOCK_DATA.xp.weekly} />
          </div>
          <div className="chart-card">
            <h3>XP Trend</h3>
            <LineChart data={MOCK_DATA.xp.weekly} warna="#2EC866" />
          </div>
          <div className="chart-card" style={{ gridColumn: "1 / -1" }}>
            <h3>Topik Terpopuler</h3>
            <TopicList topics={MOCK_DATA.topics} />
          </div>
        </div>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Dashboard />);`,
  },
}),

/* ---------- HARI 97 ---------- */
CQ_DAY({
  hari: 97,
  judul: 'Review & Refactor Proyek',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Review semua mini proyek: rapikan struktur & naming.',
  teori: `
## Code Review & Refactoring

Sebelum lanjut ke proyek akhir — review dan rapikan semua mini proyek yang sudah dibuat.

### Checklist review

1. **Naming** — variabel & komponen jelas?
2. **Struktur** — file terorganisir dengan baik?
3. **DRY** — ada code duplikat?
4. **Performance** — ada re-render yang tidak perlu?
5. **Accessibility** — keyboard navigation, aria labels?
6. **Error handling** — loading/error states?
7. **Edge cases** — empty states, validation?

### Refactoring patterns

\`\`\`jsx
// ❌ Duplikat
function UserCard({ user }) {
  return <div><h3>{user.nama}</h3><p>{user.email}</p></div>;
}
function AdminCard({ admin }) {
  return <div><h3>{admin.nama}</h3><p>{admin.email}</p></div>;
}

// ✅ Extract shared component
function PersonCard({ person }) {
  return <div><h3>{person.nama}</h3><p>{person.email}</p></div>;
}
function UserCard({ user }) { return <PersonCard person={user} />; }
function AdminCard({ admin }) { return <PersonCard person={admin} />; }
\`\`\`

### Optimasi re-render

\`\`\`jsx
// ❌ Re-render setiap parent render
function List({ items }) {
  return items.map(item => <Item item={item} />);
}

// ✅ Memo untuk mencegah re-render
const Item = React.memo(function Item({ item }) {
  return <div>{item.nama}</div>;
});
\`\`\`

### Checklist hari ini

- [ ] Review Todo App — rapikan struktur
- [ ] Review Weather App — tambah error handling
- [ ] Review Notes App — refactor duplicated code
- [ ] Review Dashboard — optimasi re-render
- [ ] Dokumentasikan pattern yang dipakai

> Refactoring = membuat code lebih baik tanpa mengubah fungsionalitas.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Refactoring example ===
// ❌ SEBELUM — duplikat & tidak terorganisir
function TodoItem({ todo }) {
  return (
    <li>
      <input type="checkbox" checked={todo.selesai} onChange={() => {}} />
      <span>{todo.teks}</span>
      <button onClick={() => {}}>×</button>
    </li>
  );
}
function NoteItem({ note }) {
  return (
    <li>
      <input type="checkbox" checked={note.selesai} onChange={() => {}} />
      <span>{note.teks}</span>
      <button onClick={() => {}}>×</button>
    </li>
  );
}

// ✅ SESUDAH — shared component
function CheckboxItem({ item, onToggle, onDelete, children }) {
  return (
    <li className="checkbox-item">
      <input type="checkbox" checked={item.selesai} onChange={() => onToggle(item.id)} />
      <span className={item.selesai ? "selesai" : ""}>{children}</span>
      <button onClick={() => onDelete(item.id)}>×</button>
    </li>
  );
}

function TodoItem({ todo, onToggle, onDelete }) {
  return <CheckboxItem item={todo} onToggle={onToggle} onDelete={onDelete}>{todo.teks}</CheckboxItem>;
}

function NoteItem({ note, onToggle, onDelete }) {
  return <CheckboxItem item={note} onToggle={onToggle} onDelete={onDelete}>{note.teks}</CheckboxItem>;
}`,
      penjelasan: 'Refactoring: extract shared component untuk mengurangi duplikasi.'
    }
  ],
  latihan: `**Tugas hari ini (~40 menit):**

1. Review Todo App — cek naming & struktur
2. Review Weather App — tambah error handling
3. Review Notes App — refactor duplikat
4. Review Dashboard — optimasi re-render (React.memo)
5. Buat README untuk setiap proyek

**Target:** semua proyek rapi, readable, dan maintainable.`,
  tantangan: 'Buat "component library" — kumpulkan semua reusable components ke satu folder.',
  subTugas: [
    'Review naming conventions',
    'Review file structure',
    'Refactor duplicated code',
    'Optimasi re-render',
    'Dokumentasikan patterns',
  ],
  referensi: [
    { judul: 'React Docs — memo', url: 'https://react.dev/reference/react/memo' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.review-app { max-width: 600px; margin: 0 auto; }
.review-app h1 { color: #6E0B10; }
.checklist { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 20px; }
.checklist li { margin: 8px 0; }
.checklist li.done { color: #2EC866; text-decoration: line-through; }
`,
    starterJS: `// === Code Review Checklist ===
const { useState } = React;

function ReviewChecklist() {
  const [items, setItems] = useState([
    { id: 1, text: "Review Todo App — naming & struktur", done: false },
    { id: 2, text: "Review Weather App — error handling", done: false },
    { id: 3, text: "Review Notes App — refactor duplikat", done: false },
    { id: 4, text: "Review Dashboard — optimasi re-render", done: false },
    { id: 5, text: "Buat README untuk setiap proyek", done: false },
    { id: 6, text: "Extract shared components", done: false },
    { id: 7, text: "Tambah loading/error states", done: false },
    { id: 8, text: "Optimasi dengan React.memo", done: false },
  ]);
  
  function toggle(id) {
    setItems(items.map(i => i.id === id ? { ...i, done: !i.done } : i));
  }
  
  const done = items.filter(i => i.done).length;
  
  return (
    <div className="review-app">
      <h1>📝 Code Review Checklist</h1>
      <div className="checklist">
        <p><strong>{done}/{items.length}</strong> selesai</p>
        <ul>
          {items.map(item => (
            <li key={item.id} className={item.done ? "done" : ""} onClick={() => toggle(item.id)} style={{ cursor: "pointer" }}>
              {item.done ? "✅" : "⬜"} {item.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ReviewChecklist />);`,
  },
}),

/* ---------- HARI 98 ---------- */
CQ_DAY({
  hari: 98,
  judul: 'Mini Proyek Pilihan: Blog/Portfolio',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Pilih satu: blog React atau portfolio React interaktif.',
  teori: `
## Proyek Pilihan: Blog atau Portfolio

Pilih satu proyek untuk dikerjakan — blog React atau portfolio interaktif.

### Opsi A: Blog App

**Fitur:**
- List artikel dengan pagination
- Detail artikel (routing)
- Search & filter by kategori
- Create/edit artikel (admin)
- Comments (opsional)

**Komponen:**
\`\`\`
BlogApp/
├── App.js
├── components/
│   ├── Header.js
│   ├── ArticleList.js
│   ├── ArticleCard.js
│   ├── ArticleDetail.js
│   ├── SearchBar.js
│   └── CategoryFilter.js
\`\`\`

### Opsi B: Portfolio Interaktif

**Fitur:**
- Hero section dengan animasi
- Projects grid dengan filter
- Skills timeline
- Contact form
- Dark/light mode

**Komponen:**
\`\`\`
Portfolio/
├── App.js
├── components/
│   ├── Hero.js
│   ├── Projects.js
│   ├── ProjectCard.js
│   ├── Skills.js
│   ├── Timeline.js
│   └── Contact.js
\`\`\`

### Pilih berdasarkan minat

- Suka menulis? → **Blog**
- Suka desain & showcase? → **Portfolio**
- Mau tantangan routing? → **Blog**
- Mau tantangan animasi? → **Portfolio**

> Target: proyek yang **kamu bangun sendiri** — bukan copy-paste.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Blog App skeleton ===
function ArticleCard({ article }) {
  return (
    <article className="article-card">
      <img src={article.gambar} alt={article.judul} />
      <div className="article-body">
        <span className="kategori">{article.kategori}</span>
        <h3>{article.judul}</h3>
        <p>{article.excerpt}</p>
        <small>{article.tanggal} · {article.penulis}</small>
      </div>
    </article>
  );
}

function ArticleList({ articles }) {
  return (
    <div className="article-list">
      {articles.map(article => <ArticleCard key={article.id} article={article} />)}
    </div>
  );
}

// === Portfolio skeleton ===
function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-image" style={{ background: project.warna }}>
        {project.emoji}
      </div>
      <h3>{project.nama}</h3>
      <p>{project.deskripsi}</p>
      <div className="project-tags">
        {project.tech.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
    </div>
  );
}`,
      penjelasan: 'Skeleton untuk Blog App dan Portfolio — pilih salah satu untuk dikerjakan.'
    }
  ],
  latihan: `**Tugas hari ini (~45 menit):**

1. Pilih proyek: Blog atau Portfolio
2. Setup struktur komponen
3. Buat mock data untuk konten
4. Implement fitur utama (list + detail/filter)
5. Styling yang konsisten dengan tema

**Target:** proyek pilihan yang fungsional dan rapi.`,
  tantangan: 'Gabungkan keduanya — Blog dengan portfolio section!',
  subTugas: [
    'Pilih proyek (Blog atau Portfolio)',
    'Setup struktur komponen',
    'Buat mock data',
    'Implement fitur utama',
    'Styling konsisten',
  ],
  referensi: [
    { judul: 'React Docs — Components', url: 'https://react.dev/learn/your-first-component' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.app { max-width: 800px; margin: 0 auto; font-family: 'Montserrat', sans-serif; }
.app h1 { color: #6E0B10; text-align: center; }
.choices { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 24px; }
.choice-card { background: #fff; border: 2px solid #E7E0D2; border-radius: 16px; padding: 24px; text-align: center; cursor: pointer; transition: transform .2s, box-shadow .2s; }
.choice-card:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(110,11,16,.15); }
.choice-card h3 { color: #6E0B10; margin: 12px 0 8px; }
.choice-card p { color: #6B7280; font-size: .85rem; }
.choice-card .emoji { font-size: 3rem; }
`,
    starterJS: `// === Pilih proyekmu! ===
const { useState } = React;

function ChoiceCard({ emoji, title, desc, onClick }) {
  return (
    <div className="choice-card" onClick={onClick}>
      <div className="emoji">{emoji}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

function App() {
  const [selected, setSelected] = useState(null);
  
  if (selected === "blog") {
    return (
      <div className="app">
        <h1>📝 Blog App</h1>
        <p>Fitur: list artikel, detail, search, filter kategori, create/edit.</p>
        <button onClick={() => setSelected(null)}>← Kembali</button>
        <div style={{ marginTop: 20, padding: 20, background: "#fff", border: "2px solid #E7E0D2", borderRadius: 12 }}>
          <p><strong>Komponen yang perlu dibuat:</strong></p>
          <ul>
            <li>ArticleCard — kartu artikel</li>
            <li>ArticleList — list artikel</li>
            <li>ArticleDetail — detail artikel</li>
            <li>SearchBar — cari artikel</li>
            <li>CategoryFilter — filter kategori</li>
          </ul>
        </div>
      </div>
    );
  }
  
  if (selected === "portfolio") {
    return (
      <div className="app">
        <h1>🎨 Portfolio</h1>
        <p>Fitur: hero section, projects grid, skills, contact form.</p>
        <button onClick={() => setSelected(null)}>← Kembali</button>
        <div style={{ marginTop: 20, padding: 20, background: "#fff", border: "2px solid #E7E0D2", borderRadius: 12 }}>
          <p><strong>Komponen yang perlu dibuat:</strong></p>
          <ul>
            <li>Hero — section pembuka</li>
            <li>Projects — grid proyek</li>
            <li>ProjectCard — kartu proyek</li>
            <li>Skills — daftar keahlian</li>
            <li>Contact — form kontak</li>
          </ul>
        </div>
      </div>
    );
  }
  
  return (
    <div className="app">
      <h1>Pilih Proyekmu!</h1>
      <p style={{ textAlign: "center", color: "#6B7280" }}>Pilih salah satu untuk dikerjakan hari ini</p>
      <div className="choices">
        <ChoiceCard emoji="📝" title="Blog App" desc="List artikel, detail, search, filter, create/edit" onClick={() => setSelected("blog")} />
        <ChoiceCard emoji="🎨" title="Portfolio" desc="Hero, projects, skills, contact — showcase interaktif" onClick={() => setSelected("portfolio")} />
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

/* ---------- HARI 99 ---------- */
CQ_DAY({
  hari: 99,
  judul: 'Polish & Dokumentasi',
  jenis: 'latihan',
  durasiMenit: 35,
  tujuan: 'README, komentar kode, dan perbaikan UX mini.',
  teori: `
## Polish & Dokumentasi

Sebelum proyek akhir — rapikan semua yang sudah dibuat.

### README template

\`\`\`markdown
# Nama Proyek

Deskripsi singkat.

## Fitur
- Fitur 1
- Fitur 2

## Tech Stack
- React
- CSS

## Cara Menjalankan
\`\`\`bash
npm install
npm run dev
\`\`\`

## Struktur
\`\`\`
src/
├── components/
├── hooks/
└── App.js
\`\`\`

## Author
Nama — tahun
\`\`\`

### Code comments

\`\`\`jsx
// ✅ Comment yang baik — menjelaskan "kenapa"
// Filter notes yang pinned dulu, lalu unpinned
const sorted = [...pinned, ...unpinned];

// ❌ Comment yang buruk — menjelaskan "apa" (sudah jelas dari kode)
// Map through notes
notes.map(note => ...)
\`\`\`

### UX polish checklist

- [ ] Loading states untuk semua async operations
- [ ] Error messages yang helpful
- [ ] Empty states yang informatif
- [ ] Button disabled saat loading
- [ ] Form validation dengan feedback
- [ ] Responsive design (mobile-friendly)
- [ ] Accessibility: keyboard navigation, aria labels
- [ ] Konsisten spacing & typography

> Target: proyek yang **siap dipamerkan** — bukan cuma jalan.
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === README.md template ===
/*
# 📝 Notes App

Aplikasi catatan dengan React — CRUD, categories, search, dan localStorage.

## ✨ Fitur
- ✅ Create, Read, Update, Delete notes
- ✅ Kategorisasi (Kerja, Pribadi, Ide, Belajar)
- ✅ Search notes
- ✅ Pin/unpin notes
- ✅ localStorage persistence
- ✅ Responsive design

## 🛠️ Tech Stack
- React (hooks)
- CSS3
- localStorage API

## 🚀 Cara Menjalankan
\`\`\`bash
npm install
npm run dev
\`\`\`

## 📁 Struktur
\`\`\`
src/
├── components/
│   ├── NoteForm.js
│   ├── NoteCard.js
│   └── NoteList.js
├── hooks/
│   └── useLocalStorage.js
└── App.js
\`\`\`

## 👤 Author
Raka — 2026
*/`,
      penjelasan: 'README template dan code comments yang baik.'
    }
  ],
  latihan: `**Tugas hari ini (~35 menit):**

1. Buat README.md untuk proyek pilihanmu
2. Tambah komentar kode yang meaningful
3. Polish UX: loading states, error messages
4. Responsive check (mobile-friendly)
5. Accessibility check (keyboard, aria)

**Target:** proyek yang polished dan terdokumentasi dengan baik.`,
  tantangan: 'Buat "changelog" — dokumentasikan fitur yang ditambahkan per hari.',
  subTugas: [
    'Buat README.md',
    'Tambah code comments',
    'Polish UX states',
    'Responsive check',
    'Accessibility check',
  ],
  referensi: [
    { judul: 'MDN — Accessibility', url: 'https://developer.mozilla.org/id/docs/Web/Accessibility' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.polish-app { max-width: 600px; margin: 0 auto; }
.polish-app h1 { color: #6E0B10; }
.checklist { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 20px; }
.checklist li { margin: 8px 0; }
.checklist li.done { color: #2EC866; }
.readme { background: #1a1a2e; color: #fff; padding: 20px; border-radius: 12px; font-family: monospace; font-size: .85rem; white-space: pre-wrap; }
`,
    starterJS: `// === Polish Checklist ===
const { useState } = React;

function PolishChecklist() {
  const [items, setItems] = useState([
    { id: 1, text: "Buat README.md", done: false },
    { id: 2, text: "Tambah code comments", done: false },
    { id: 3, text: "Loading states untuk async", done: false },
    { id: 4, text: "Error messages helpful", done: false },
    { id: 5, text: "Empty states informatif", done: false },
    { id: 6, text: "Button disabled saat loading", done: false },
    { id: 7, text: "Form validation feedback", done: false },
    { id: 8, text: "Responsive design", done: false },
    { id: 9, text: "Keyboard navigation", done: false },
    { id: 10, text: "Konsisten spacing", done: false },
  ]);
  
  function toggle(id) { setItems(items.map(i => i.id === id ? { ...i, done: !i.done } : i)); }
  const done = items.filter(i => i.done).length;
  
  return (
    <div className="polish-app">
      <h1>✨ Polish Checklist</h1>
      <div className="checklist">
        <p><strong>{done}/{items.length}</strong> selesai — {done === items.length ? "🎉 Proyek siap dipamerkan!" : "Lanjutkan polish!"}</p>
        <ul>
          {items.map(item => (
            <li key={item.id} className={item.done ? "done" : ""} onClick={() => toggle(item.id)} style={{ cursor: "pointer" }}>
              {item.done ? "✅" : "⬜"} {item.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<PolishChecklist />);`,
  },
}),

/* ---------- HARI 100 ---------- */
CQ_DAY({
  hari: 100,
  judul: 'PROYEK: Blog App / Dashboard',
  jenis: 'proyek',
  durasiMenit: 60,
  tujuan: 'Proyek Fase 9: aplikasi React lengkap — Blog App (list/detail/create) atau Dashboard (statistik + charts).',
  teori: `
## 🏆 BOSS BATTLE: Proyek React Lengkap

Ini boss terbesar sejauh ini — bangun aplikasi React **production-ready** dalam satu hari.

### Pilihan Proyek

**Opsi A: Blog App**
- List artikel dengan pagination
- Detail artikel (routing)
- Search & filter by kategori
- Create/edit artikel
- Comments (opsional)

**Opsi B: Dashboard**
- Stats cards (XP, streak, dll)
- Charts (bar, line, pie)
- Activity feed
- Dark/light mode
- Responsive layout

### Requirements

- ✅ Minimal 5 komponen reusable
- ✅ State management yang tepat (local/Context)
- ✅ Fetch data (API atau mock)
- ✅ Loading & error states
- ✅ Responsive design
- ✅ README.md
- ✅ Deploy preview (Netlify/Vercel/GitHub Pages)

### Rubrik Penilaian

| Aspek | Poin |
|-------|------|
| Fungsionalitas | 30 |
| UI/UX | 25 |
| Code quality | 20 |
| Dokumentasi | 15 |
| Deploy | 10 |

> **Kamu bebas memilih** — yang penting aplikasi **kamu bangun sendiri** dan **bisa dipamerkan**!
`,
  contohKode: [
    {
      bahasa: 'jsx',
      kode: `// === Proyek Skeleton ===
// Pilih salah satu dan kembangkan!

// BLOG APP
function BlogApp() {
  return (
    <div className="blog-app">
      <Header />
      <SearchBar />
      <CategoryFilter />
      <ArticleList />
      <ArticleDetail />
    </div>
  );
}

// DASHBOARD
function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <Header />
      <StatsGrid />
      <Charts />
      <ActivityFeed />
    </div>
  );
}`,
      penjelasan: 'Skeleton untuk kedua opsi proyek — kembangkan sesuai pilihanmu.'
    }
  ],
  latihan: `**Proyek Boss (~60 menit):**

1. Pilih proyek: Blog App atau Dashboard
2. Setup struktur komponen (minimal 5 komponen)
3. Implement fitur utama sesuai requirements
4. Styling yang konsisten dan responsive
5. Tambah README.md
6. Deploy ke Netlify/Vercel/GitHub Pages

**Target:** aplikasi React production-ready yang bisa dipamerkan!`,
  tantangan: 'Gabungkan keduanya — Dashboard dengan blog section!',
  subTugas: [
    'Pilih ide & setup proyek',
    'Routing multi-halaman',
    'Fetch data (mock/API)',
    'CRUD atau state management',
    'Styling konsisten',
    'README + deploy preview',
  ],
  referensi: [
    { judul: 'React Docs — Your First Component', url: 'https://react.dev/learn/your-first-component' },
    { judul: 'Netlify Drop', url: 'https://app.netlify.com/drop' },
    { judul: 'Vercel', url: 'https://vercel.com/new' },
  ],
  playground: {
    mode: 'react',
    starterHTML: '',
    starterCSS: `.boss-app { max-width: 800px; margin: 0 auto; text-align: center; }
.boss-app h1 { color: #6E0B10; }
.options { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 24px; text-align: left; }
.option { background: #fff; border: 2px solid #E7E0D2; border-radius: 16px; padding: 24px; cursor: pointer; transition: transform .2s, box-shadow .2s; }
.option:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(110,11,16,.15); }
.option h3 { color: #6E0B10; margin: 12px 0 8px; }
.option ul { color: #4B5563; font-size: .85rem; padding-left: 20px; }
.option .emoji { font-size: 3rem; }
.checklist { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 20px; margin-top: 24px; text-align: left; }
.checklist h3 { color: #6E0B10; margin-top: 0; }
.checklist li { margin: 8px 0; }
`,
    starterJS: `// === BOSS BATTLE: Proyek React Lengkap ===
const { useState } = React;

function OptionCard({ emoji, title, desc, features, onClick }) {
  return (
    <div className="option" onClick={onClick}>
      <div className="emoji">{emoji}</div>
      <h3>{title}</h3>
      <p style={{ color: "#6B7280", fontSize: ".85rem" }}>{desc}</p>
      <ul>{features.map(f => <li key={f}>{f}</li>)}</ul>
    </div>
  );
}

function BossChecklist() {
  const [items, setItems] = useState([
    "Pilih ide & setup proyek",
    "Routing multi-halaman",
    "Fetch data (mock/API)",
    "CRUD atau state management",
    "Styling konsisten",
    "README + deploy preview",
  ]);
  const [checked, setChecked] = useState({});
  
  function toggle(i) { setChecked({ ...checked, [i]: !checked[i] }); }
  const done = Object.values(checked).filter(Boolean).length;
  
  return (
    <div className="checklist">
      <h3>📋 Checklist Proyek ({done}/{items.length})</h3>
      <ul>
        {items.map((item, i) => (
          <li key={i} onClick={() => toggle(i)} style={{ cursor: "pointer" }}>
            {checked[i] ? "✅" : "⬜"} {item}
          </li>
        ))}
      </ul>
      {done === items.length && <p style={{ color: "#2EC866", fontWeight: 700 }}>🎉 Boss Cleared! Proyek selesai!</p>}
    </div>
  );
}

function App() {
  const [selected, setSelected] = useState(null);
  
  if (selected) {
    return (
      <div className="boss-app">
        <h1>{selected === "blog" ? "📝 Blog App" : "📊 Dashboard"}</h1>
        <p>Proyek boss — kerjakan di file HTML terpisah atau Vite project!</p>
        <button onClick={() => setSelected(null)} style={{ marginTop: 16 }}>← Pilih Ulang</button>
        <BossChecklist />
      </div>
    );
  }
  
  return (
    <div className="boss-app">
      <h1>🏆 PROYEK BOSS</h1>
      <p>Pilih proyek untuk Fase 9 — kerjakan dengan sungguh-sungguh!</p>
      <div className="options">
        <OptionCard 
          emoji="📝" title="Blog App" desc="Aplikasi blog dengan routing"
          features={["List artikel", "Detail artikel", "Search & filter", "Create/edit", "Comments"]}
          onClick={() => setSelected("blog")}
        />
        <OptionCard 
          emoji="📊" title="Dashboard" desc="Analytics dashboard interaktif"
          features={["Stats cards", "Charts (bar/line)", "Activity feed", "Dark mode", "Responsive"]}
          onClick={() => setSelected("dashboard")}
        />
      </div>
      <BossChecklist />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
  },
}),

]);
