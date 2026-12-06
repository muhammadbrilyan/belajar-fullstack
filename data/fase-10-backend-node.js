/* ============================================================
   FASE 10 — Backend Node.js (Hari 101-110) — konten lengkap
   Materi backend: terminal/laptop, bukan browser.
   ============================================================ */
CQ_DAYS(10, [

/* ---------- HARI 101 ---------- */
CQ_DAY({
  hari: 101,
  judul: 'Node.js Intro',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Runtime JavaScript di server: console, process, event loop.',
  teori: `
## Node.js = JavaScript di luar browser

Selama ini kamu pakai JavaScript di **browser** (frontend). Node.js adalah **runtime** yang menjalankan JavaScript di **laptop/server** — tanpa browser sama sekali.

### Kenapa Node.js?

- **Satu bahasa untuk frontend & backend** — JavaScript di mana-mana!
- **Non-blocking I/O** — handle ribuan koneksi bersamaan
- **Ekosistem npm** — jutaan package siap pakai
- **Real-time** — WebSocket, chat, game server

### Perbedaan browser vs Node

| Browser | Node.js |
|---------|---------|
| Ada DOM, window | Tidak ada DOM — pakai module |
| \`document.getElementById()\` | \`require()\` / \`import\` |
| \`alert()\` | \`console.log()\` |
| Event loop browser | Event loop Node (libuv) |
| Storage: localStorage | File system / database |

### Hello World pertama

\`\`\`javascript
// hello.js
console.log("Hello dari Node.js!");
console.log("Versi Node:", process.version);
console.log("Platform:", process.platform);
console.log("Argumen:", process.argv);
\`\`\`

Jalankan:
\`\`\`bash
node hello.js
\`\`\`

### REPL (Read-Eval-Print Loop)

\`\`\`bash
node
> 1 + 1
2
> const nama = "Raka"
> console.log("Halo " + nama)
Halo Raka
> .exit
\`\`\`

### process object

\`\`\`javascript
process.argv      // argumen command line
process.env       // environment variables
process.cwd()     // working directory
process.exit(0)   // keluar dengan kode
\`\`\`

> **Node.js bukan framework** — dia runtime. Express (besok) adalah framework di atasnya.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Node.js basics ===
console.log("=== Node.js Info ===");
console.log("Versi Node:", process.version);
console.log("Platform:", process.platform);
console.log("Arsitektur:", process.arch);
console.log("Working dir:", process.cwd());
console.log("Argumen:", process.argv.slice(2));

// Environment variable
console.log("NODE_ENV:", process.env.NODE_ENV || "development");

// Simulasi "server"
const server = {
  start(port) {
    console.log(\`Server berjalan di port \${port}\`);
    console.log("Tekan Ctrl+C untuk berhenti");
  },
  stop() {
    console.log("Server berhenti");
    process.exit(0);
  }
};

server.start(3000);

// Handle Ctrl+C
process.on("SIGINT", () => {
  console.log("\\nMenerima sinyal berhenti...");
  server.stop();
});`,
      penjelasan: 'Node.js basics: process object, console, event handling.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Install Node.js dari nodejs.org (LTS version)
2. Cek versi: \`node -v\` dan \`npm -v\`
3. Buat file \`hello.js\` dengan console.log
4. Jalankan: \`node hello.js\`
5. Coba REPL: ketik \`node\` lalu \`1+1\` lalu \`.exit\`
6. Eksplorasi \`process.argv\` dan \`process.env\`

**Target:** paham Node.js sebagai runtime JavaScript di server.`,
  tantangan: 'Buat "mini server" tanpa Express — HTTP server manual pakai \`http\` module.',
  subTugas: [
    'Install Node.js LTS',
    'Jalankan file JavaScript dengan node',
    'Pahami process object',
    'Coba REPL mode',
    'Tulis catatan: browser vs Node.js',
  ],
  referensi: [
    { judul: 'Node.js Docs — Getting Started', url: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs' },
    { judul: 'Node.js — process', url: 'https://nodejs.org/api/process.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Cek versi Node.js
node -v
npm -v

# Buat file hello.js
cat > hello.js << 'EOF'
console.log("Hello dari Node.js!");
console.log("Versi:", process.version);
console.log("Platform:", process.platform);
console.log("Argumen:", process.argv);
EOF

# Jalankan
node hello.js

# Coba REPL (ketik node lalu .exit untuk keluar)
node`,
    title: 'Node.js Intro',
    note: 'Materi Node.js butuh laptop dengan Node.js terinstall. Install dari nodejs.org (pilih LTS).',
    steps: [
      'Install Node.js LTS dari <a href="https://nodejs.org/" target="_blank">nodejs.org</a>.',
      'Buka terminal/PowerShell di folder project.',
      'Jalankan perintah di bawah satu per satu.',
      'Coba REPL dengan mengetik <code>node</code> lalu <code>1+1</code>.',
    ],
    checklist: [
      'node -v menampilkan versi',
      'npm -v menampilkan versi',
      'node hello.js berjalan tanpa error',
      'process.argv dan process.env bisa diakses',
    ],
  },
}),

/* ---------- HARI 102 ---------- */
CQ_DAY({
  hari: 102,
  judul: 'Modules & File System',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'require/import, fs module — baca/tulis file dari Node.',
  teori: `
## Modules = cara Node.js mengorganisir kode

Node.js punya dua sistem module:
1. **CommonJS** — \`require()\` (classic, masih banyak dipakai)
2. **ES Modules** — \`import\` (modern, ES6+)

### CommonJS (require)

\`\`\`javascript
// math.js — export
function tambah(a, b) { return a + b; }
function kali(a, b) { return a * b; }
module.exports = { tambah, kali };

// app.js — import
const { tambah, kali } = require("./math");
console.log(tambah(2, 3)); // 5
console.log(kali(4, 5));   // 20
\`\`\`

### ES Modules (import)

\`\`\`javascript
// math.mjs
export function tambah(a, b) { return a + b; }
export function kali(a, b) { return a * b; }
export default function { return "default"; }

// app.mjs
import { tambah, kali } from "./math.mjs";
import defaultFunc from "./math.mjs";
\`\`\`

**Catatan:** untuk ES Modules, file harus \`.mjs\` atau package.json punya \`"type": "module"\`.

### File System (fs)

\`\`\`javascript
const fs = require("fs");
const path = require("path");

// Baca file
const data = fs.readFileSync("data.txt", "utf8");
console.log(data);

// Tulis file
fs.writeFileSync("output.txt", "Hello World!");

// Append (tambah ke akhir)
fs.appendFileSync("log.txt", new Date().toISOString() + "\\n");

// List directory
const files = fs.readdirSync(".");
console.log(files);

// Cek file exists
if (fs.existsSync("data.txt")) {
  console.log("File ada!");
}

// Path manipulation
const fullPath = path.join(__dirname, "data", "file.txt");
console.log(fullPath);
\`\`\`

### Async fs (lebih baik untuk production)

\`\`\`javascript
fs.readFile("data.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

// Atau dengan promises
const { promises: fs } = require("fs");
async function readData() {
  const data = await fs.readFile("data.txt", "utf8");
  return data;
}
\`\`\`

> **Modules** adalah fondasi Node.js — kamu akan pakai terus di semua project backend.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === modules.js ===
// Export beberapa function
function tambah(a, b) { return a + b; }
function kali(a, b) { return a * b; }
function bagi(a, b) { return b !== 0 ? a / b : "Error: bagi 0"; }

module.exports = { tambah, kali, bagi };

// === app.js ===
const { tambah, kali, bagi } = require("./modules");

console.log("2 + 3 =", tambah(2, 3));
console.log("4 * 5 =", kali(4, 5));
console.log("10 / 2 =", bagi(10, 2));

// === fs-demo.js ===
const fs = require("fs");
const path = require("path");

// Buat folder
const dir = path.join(__dirname, "data");
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir);
  console.log("Folder 'data' dibuat");
}

// Tulis file
const filePath = path.join(dir, "users.json");
const users = [
  { id: 1, nama: "Raka", email: "raka@example.com" },
  { id: 2, nama: "Sari", email: "sari@example.com" },
];

fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
console.log("File users.json ditulis");

// Baca file
const data = fs.readFileSync(filePath, "utf8");
const parsed = JSON.parse(data);
console.log("Users:", parsed.length);
parsed.forEach(u => console.log(\`- \${u.nama} (\${u.email})\`));`,
      penjelasan: 'Modules (require/export) dan File System (fs) — baca/tulis file.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Buat file \`math.js\` dengan 3 function export
2. Buat file \`app.js\` yang require dan pakai function
3. Buat file \`data/users.json\` dengan data dummy
4. Buat script yang baca users.json dan tampilkan
5. Tambah script yang tulis data baru ke file
6. (Bonus) Coba ES Modules dengan \`.mjs\`

**Target:** paham modules dan file system di Node.js.`,
  tantangan: 'Buat "JSON database" sederhana — baca/tulis JSON file sebagai database.',
  subTugas: [
    'Pahami CommonJS require/module.exports',
    'Pahami ES Modules import/export',
    'Pakai fs module untuk baca/tulis file',
    'Pakai path module untuk path manipulation',
    'Tulis catatan: sync vs async fs',
  ],
  referensi: [
    { judul: 'Node.js — Modules', url: 'https://nodejs.org/en/learn/modules/introduction-to-modules' },
    { judul: 'Node.js — fs', url: 'https://nodejs.org/api/fs.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Buat folder project
mkdir node-basics && cd node-basics

# Buat math.js
cat > math.js << 'EOF'
function tambah(a, b) { return a + b; }
function kali(a, b) { return a * b; }
function bagi(a, b) { return b !== 0 ? a / b : "Error"; }
module.exports = { tambah, kali, bagi };
EOF

# Buat app.js
cat > app.js << 'EOF'
const { tambah, kali, bagi } = require("./math");
console.log("2 + 3 =", tambah(2, 3));
console.log("4 * 5 =", kali(4, 5));
console.log("10 / 2 =", bagi(10, 2));
EOF

# Jalankan
node app.js

# Buat data folder dan file
mkdir data
cat > data/users.json << 'EOF'
[
  {"id": 1, "nama": "Raka", "email": "raka@example.com"},
  {"id": 2, "nama": "Sari", "email": "sari@example.com"}
]
EOF

# Baca file
cat data/users.json`,
    title: 'Modules & File System',
    note: 'Materi Node.js modules butuh laptop. Buat file dan jalankan dengan node.',
    steps: [
      'Buat folder project baru.',
      'Buat file math.js dengan module.exports.',
      'Buat file app.js dengan require().',
      'Jalankan: node app.js',
      'Buat data/users.json dan baca dengan fs.',
    ],
    checklist: [
      'math.js berhasil di-require',
      'app.js menampilkan hasil kalkulasi',
      'users.json bisa dibaca',
      'File baru bisa ditulis dengan fs',
    ],
  },
}),

/* ---------- HARI 103 ---------- */
CQ_DAY({
  hari: 103,
  judul: 'NPM & Packages',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Install package (express, nodemon), package.json, dependencies.',
  teori: `
## NPM = Node Package Manager

NPM adalah "app store" untuk Node.js — install jutaan package siap pakai.

### Setup project

\`\`\`bash
# Buat project baru
mkdir my-api && cd my-api
npm init -y          # buat package.json otomatis

# Install package
npm install express  # dependency utama
npm install nodemon --save-dev  # dev dependency

# Install semua dependencies
npm install
\`\`\`

### package.json

\`\`\`json
{
  "name": "my-api",
  "version": "1.0.0",
  "description": "API saya",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
\`\`\`

### Dependencies vs devDependencies

- **dependencies** — dibutuhkan di production (express, mongoose)
- **devDependencies** — hanya untuk development (nodemon, jest, eslint)

### Scripts yang berguna

\`\`\`bash
npm start        # jalankan script "start"
npm run dev      # jalankan script "dev"
npm test         # jalankan test
npm list         # lihat packages terinstall
npm outdated     # cek update tersedia
npm update       # update packages
\`\`\`

### .gitignore

\`\`\`
node_modules/
.env
*.log
.DS_Store
\`\`\`

> **Jangan commit node_modules!** — terlalu besar. Selalu \`npm install\` di komputer lain.
`,
  contohKode: [
    {
      bahasa: 'bash',
      kode: `# === Setup project Node.js ===
mkdir my-api && cd my-api
npm init -y

# Install express (production dependency)
npm install express

# Install nodemon (dev dependency — auto-restart)
npm install nodemon --save-dev

# Buat .gitignore
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore

# Lihat package.json
cat package.json

# Lihat dependencies terinstall
npm list

# Jalankan script
npm start
npm run dev`,
      penjelasan: 'Setup project Node.js dengan npm, package.json, dan .gitignore.'
    },
    {
      bahasa: 'json',
      kode: `{
  "name": "code-quest-api",
  "version": "1.0.0",
  "description": "Backend API untuk Code Quest",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "node test.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}`,
      penjelasan: 'Contoh package.json lengkap dengan scripts dan dependencies.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Buat folder project baru: \`mkdir my-api && cd my-api\`
2. \`npm init -y\` untuk buat package.json
3. \`npm install express\` — install dependency
4. \`npm install nodemon --save-dev\` — install dev dependency
5. Buat \`.gitignore\` dengan node_modules
6. Cek \`package.json\` — lihat dependencies
7. Coba \`npm list\` untuk lihat packages

**Target:** paham npm workflow dan package.json.`,
  tantangan: 'Install package lain: \`mongoose\`, \`bcrypt\`, \`jsonwebtoken\` — lihat cara kerjanya.',
  subTugas: [
    'npm init untuk buat package.json',
    'npm install untuk install dependencies',
    'Pahami dependencies vs devDependencies',
    'Buat .gitignore untuk node_modules',
    'Tulis catatan: kenapa tidak commit node_modules',
  ],
  referensi: [
    { judul: 'NPM Docs', url: 'https://docs.npmjs.com/' },
    { judul: 'package.json guide', url: 'https://docs.npmjs.com/cli/v10/configuring-npm/package-json' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Setup project
mkdir my-api && cd my-api
npm init -y

# Install dependencies
npm install express
npm install cors --save-dev

# Buat .gitignore
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore

# Lihat package.json
cat package.json

# Lihat dependencies
npm list

# Cek outdated
npm outdated`,
    title: 'NPM & Packages',
    note: 'Materi npm butuh laptop dengan Node.js terinstall.',
    steps: [
      'Buat folder project baru.',
      'Jalankan npm init -y untuk buat package.json.',
      'Install express: npm install express.',
      'Install nodemon: npm install nodemon --save-dev.',
      'Buat .gitignore dengan node_modules.',
    ],
    checklist: [
      'package.json terbuat dengan benar',
      'express terinstall di dependencies',
      'nodemon terinstall di devDependencies',
      '.gitignore berisi node_modules',
      'npm list menampilkan packages',
    ],
  },
}),

/* ---------- HARI 104 ---------- */
CQ_DAY({
  hari: 104,
  judul: 'Express Basics',
  jenis: 'materi',
  durasiMenit: 50,
  tujuan: 'Server Express pertama: app.get, app.listen, response JSON.',
  teori: `
## Express = framework web untuk Node.js

Express adalah framework paling populer untuk backend Node.js — routing, middleware, dan HTTP handling jadi mudah.

### Server pertama

\`\`\`javascript
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware untuk parse JSON
app.use(express.json());

// Route: GET /
app.get("/", (req, res) => {
  res.json({ pesan: "Hello dari Express!", status: "OK" });
});

// Route: GET /api/hello
app.get("/api/hello", (req, res) => {
  res.json({ pesan: "Hello API!", waktu: new Date() });
});

// Start server
app.listen(PORT, () => {
  console.log(\`Server berjalan di http://localhost:\${PORT}\`);
});
\`\`\`

Jalankan:
\`\`\`bash
node index.js
# atau dengan nodemon (auto-restart)
nodemon index.js
\`\`\`

Test di browser:
- \`http://localhost:3000\`
- \`http://localhost:3000/api/hello\`

### Response types

\`\`\`javascript
res.json({ data: "JSON response" });        // JSON
res.send("Plain text");                      // Text
res.sendStatus(200);                         // Status code
res.status(404).json({ error: "Not found" }); // Error
\`\`\`

### Request object

\`\`\`javascript
app.get("/api/user", (req, res) => {
  console.log(req.method);        // GET
  console.log(req.url);           // /api/user
  console.log(req.headers);       // headers
  console.log(req.query);         // query params ?name=Raka
  console.log(req.params);        // route params /user/:id
  console.log(req.body);          // body (POST/PUT)
});
\`\`\`

> **Express** adalah fondasi backend — besok kita belajar routing lebih detail.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Route dasar
app.get("/", (req, res) => {
  res.json({ pesan: "Selamat datang di API Code Quest!" });
});

app.get("/api/hello", (req, res) => {
  res.json({ 
    pesan: "Hello World!",
    waktu: new Date().toISOString(),
    method: req.method,
    url: req.url
  });
});

// Route dengan query params
app.get("/api/echo", (req, res) => {
  res.json({ 
    query: req.query,
    pesan: \`Kamu mencari: \${req.query.q || "tidak ada"}\`
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route tidak ditemukan" });
});

app.listen(PORT, () => {
  console.log(\`🚀 Server berjalan di http://localhost:\${PORT}\`);
});`,
      penjelasan: 'Express server pertama: routes, JSON response, query params, 404 handler.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat project: \`mkdir api && cd api && npm init -y\`
2. \`npm install express\`
3. Buat \`index.js\` dengan Express server
4. Tambah route \`/\` dan \`/api/hello\`
5. Jalankan: \`node index.js\` atau \`nodemon index.js\`
6. Test di browser: \`http://localhost:3000\`
7. Tambah route dengan query params: \`/api/echo?q=test\`

**Target:** Express server pertama yang berjalan dan respond JSON.`,
  tantangan: 'Buat "echo server" — route yang mengembalikan semua data request.',
  subTugas: [
    'Install express via npm',
    'Buat Express app',
    'Tambah routes GET',
    'Response JSON',
    'Jalankan server dengan listen',
  ],
  referensi: [
    { judul: 'Express Docs — Hello World', url: 'https://expressjs.com/en/starter/hello-world.html' },
    { judul: 'Express — API Reference', url: 'https://expressjs.com/en/4x/api.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Setup project
mkdir my-api && cd my-api
npm init -y
npm install express
npm install nodemon --save-dev

# Buat index.js
cat > index.js << 'EOF'
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ pesan: "Hello dari Express!" });
});

app.get("/api/hello", (req, res) => {
  res.json({ pesan: "Hello API!", waktu: new Date() });
});

app.get("/api/echo", (req, res) => {
  res.json({ query: req.query, method: req.method });
});

app.listen(PORT, () => {
  console.log("Server di http://localhost:" + PORT);
});
EOF

# Jalankan
node index.js
# Test di browser: http://localhost:3000`,
    title: 'Express Basics',
    note: 'Butuh Node.js + npm. Install express lalu jalankan server.',
    steps: [
      'Buat folder project dan npm init.',
      'Install express: npm install express.',
      'Buat index.js dengan server Express.',
      'Jalankan: node index.js atau nodemon index.js.',
      'Test di browser: http://localhost:3000',
    ],
    checklist: [
      'express terinstall tanpa error',
      'Server berjalan di port 3000',
      'http://localhost:3000 menampilkan JSON',
      'Route /api/hello berfungsi',
      'Query params bisa diakses',
    ],
  },
}),

/* ---------- HARI 105 ---------- */
CQ_DAY({
  hari: 105,
  judul: 'Routing',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Route parameters, query strings, multiple HTTP methods.',
  teori: `
## Routing = URL ke function

Routing menentukan endpoint mana yang handle request tertentu.

### HTTP Methods

| Method | Fungsi | Contoh |
|--------|--------|--------|
| GET | Ambil data | \`GET /users\` |
| POST | Buat data baru | \`POST /users\` |
| PUT | Update semua data | \`PUT /users/1\` |
| PATCH | Update sebagian | \`PATCH /users/1\` |
| DELETE | Hapus data | \`DELETE /users/1\` |

### Route parameters

\`\`\`javascript
// /users/:id → /users/123, /users/456
app.get("/users/:id", (req, res) => {
  const userId = req.params.id;  // "123"
  res.json({ userId, pesan: "Detail user" });
});

// Multiple params
app.get("/users/:userId/posts/:postId", (req, res) => {
  const { userId, postId } = req.params;
  res.json({ userId, postId });
});
\`\`\`

### Query strings

\`\`\`javascript
// /users?limit=10&sort=name
app.get("/users", (req, res) => {
  const { limit, sort } = req.query;
  res.json({ limit, sort, pesan: "List users" });
});
\`\`\`

### Multiple methods untuk resource yang sama

\`\`\`javascript
app.route("/users/:id")
  .get((req, res) => res.json({ action: "get", id: req.params.id }))
  .put((req, res) => res.json({ action: "update", id: req.params.id }))
  .delete((req, res) => res.json({ action: "delete", id: req.params.id }));
\`\`\`

### Wildcard & regex

\`\`\`javascript
app.get("/files/*", (req, res) => {
  res.json({ path: req.params[0] });  // semua setelah /files/
});

app.get(/.*fly$/, (req, res) => {
  res.json({ pesan: "Regex route!" });
});
\`\`\`

> **Routing** adalah jantung API — setiap endpoint adalah route.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `const express = require("express");
const app = express();
app.use(express.json());

// GET /users — list users
app.get("/users", (req, res) => {
  const { limit = 10, page = 1 } = req.query;
  res.json({ 
    users: [], 
    pagination: { limit: Number(limit), page: Number(page) },
    pesan: "List users"
  });
});

// GET /users/:id — detail user
app.get("/users/:id", (req, res) => {
  res.json({ id: req.params.id, nama: "Raka", email: "raka@example.com" });
});

// POST /users — create user
app.post("/users", (req, res) => {
  const { nama, email } = req.body;
  res.status(201).json({ id: Date.now(), nama, email, pesan: "User dibuat" });
});

// PUT /users/:id — update user
app.put("/users/:id", (req, res) => {
  res.json({ id: req.params.id, ...req.body, pesan: "User diupdate" });
});

// DELETE /users/:id — delete user
app.delete("/users/:id", (req, res) => {
  res.json({ id: req.params.id, pesan: "User dihapus" });
});

// Multiple methods
app.route("/posts/:id")
  .get((req, res) => res.json({ action: "get post", id: req.params.id }))
  .patch((req, res) => res.json({ action: "patch post", id: req.params.id }))
  .delete((req, res) => res.json({ action: "delete post", id: req.params.id }));

app.listen(3000, () => console.log("Server di :3000"));`,
      penjelasan: 'Routing lengkap: params, query, multiple methods, CRUD endpoints.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Tambah route \`GET /users\` dengan query params (limit, page)
2. Tambah route \`GET /users/:id\` dengan route params
3. Tambah route \`POST /users\` — baca req.body
4. Tambah route \`PUT /users/:id\` — update data
5. Tambah route \`DELETE /users/:id\` — hapus data
6. Test semua dengan browser/Postman

**Target:** CRUD endpoints lengkap dengan Express routing.`,
  tantangan: 'Buat "nested resources" — /users/:id/posts/:postId.',
  subTugas: [
    'Pahami HTTP methods',
    'Pakai route params :id',
    'Pakai query strings',
    'Multiple methods untuk satu route',
    'Tulis catatan: REST vs RPC',
  ],
  referensi: [
    { judul: 'Express — Routing', url: 'https://expressjs.com/en/guide/routing.html' },
    { judul: 'Express — Router', url: 'https://expressjs.com/en/4x/api.html#router' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd my-api

# Update index.js dengan routes lengkap
cat > index.js << 'EOF'
const express = require("express");
const app = express();
app.use(express.json());

// GET /users
app.get("/users", (req, res) => {
  const { limit = 10, page = 1 } = req.query;
  res.json({ users: [], pagination: { limit, page } });
});

// GET /users/:id
app.get("/users/:id", (req, res) => {
  res.json({ id: req.params.id, nama: "Raka" });
});

// POST /users
app.post("/users", (req, res) => {
  res.status(201).json({ id: Date.now(), ...req.body });
});

// PUT /users/:id
app.put("/users/:id", (req, res) => {
  res.json({ id: req.params.id, ...req.body });
});

// DELETE /users/:id
app.delete("/users/:id", (req, res) => {
  res.json({ id: req.params.id, deleted: true });
});

app.listen(3000, () => console.log("Server di :3000"));
EOF

# Jalankan dan test
node index.js
# Test: http://localhost:3000/users?limit=5&page=1
# Test: http://localhost:3000/users/123`,
    title: 'Routing',
    note: 'Lanjutkan dari project Express kemarin. Update index.js dengan routes baru.',
    steps: [
      'Update index.js dengan routes CRUD.',
      'Jalankan server: node index.js.',
      'Test GET /users dengan query params.',
      'Test GET /users/:id dengan route params.',
      'Test POST/PUT/DELETE dengan Postman.',
    ],
    checklist: [
      'GET /users menampilkan query params',
      'GET /users/:id menampilkan route params',
      'POST /users membaca req.body',
      'PUT /users/:id update data',
      'DELETE /users/:id hapus data',
    ],
  },
}),

/* ---------- HARI 106 ---------- */
CQ_DAY({
  hari: 106,
  judul: 'Middleware',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Middleware: fungsi yang memproses request sebelum route.',
  teori: `
## Middleware = "satpam" request

Middleware adalah function yang berjalan **sebelum** route handler — untuk logging, auth, parsing, error handling.

### Cara kerja

\`\`\`javascript
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next();  // lanjut ke middleware/route berikutnya
});
\`\`\`

### Jenis middleware

**1. Application-level** — berlaku untuk semua route
\`\`\`javascript
app.use((req, res, next) => {
  console.log("Semua request lewat sini");
  next();
});
\`\`\`

**2. Router-level** — untuk route tertentu
\`\`\`javascript
const router = express.Router();
router.use((req, res, next) => {
  console.log("Hanya untuk /api routes");
  next();
});
app.use("/api", router);
\`\`\`

**3. Error-handling** — 4 parameter!
\`\`\`javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});
\`\`\`

### Middleware bawaan Express

\`\`\`javascript
app.use(express.json());        // parse JSON body
app.use(express.urlencoded());  // parse form data
app.use(express.static("public")); // serve static files
\`\`\`

### Custom middleware

\`\`\`javascript
// Logger middleware
function logger(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    const durasi = Date.now() - start;
    console.log(\`\${req.method} \${req.url} - \${res.statusCode} - \${durasi}ms\`);
  });
  next();
}

// Auth middleware (contoh)
function auth(req, res, next) {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  // Verifikasi token...
  next();
}

app.use(logger);
app.use("/api/protected", auth);
\`\`\`

> **Middleware** adalah konsep paling penting di Express — semua hal terjadi di sini.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `const express = require("express");
const app = express();
app.use(express.json());

// === Custom middleware ===
// Logger
function logger(req, res, next) {
  const start = Date.now();
  console.log(\`→ \${req.method} \${req.url}\`);
  res.on("finish", () => {
    const durasi = Date.now() - start;
    console.log(\`← \${res.statusCode} - \${durasi}ms\`);
  });
  next();
}

// Request ID
function requestId(req, res, next) {
  req.id = Math.random().toString(36).slice(2);
  res.set("X-Request-ID", req.id);
  next();
}

// Auth (contoh sederhana)
function auth(req, res, next) {
  const token = req.headers.authorization;
  if (!token || token !== "Bearer secret123") {
    return res.status(401).json({ error: "Unauthorized" });
  }
  req.user = { id: 1, nama: "Raka" };
  next();
}

// Error handler
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({ error: err.message || "Internal error" });
});

// Pakai middleware
app.use(logger);
app.use(requestId);

// Public routes
app.get("/", (req, res) => res.json({ pesan: "Public" }));

// Protected routes
app.get("/api/protected", auth, (req, res) => {
  res.json({ pesan: "Protected!", user: req.user });
});

app.listen(3000, () => console.log("Server di :3000"));`,
      penjelasan: 'Middleware: logger, request ID, auth, error handler — semua di Express.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Buat logger middleware yang log method, url, status, duration
2. Buat request ID middleware
3. Buat auth middleware sederhana (cek header)
4. Tambah error-handling middleware (4 parameter)
5. Test: akses route protected tanpa token → 401
6. Test: akses dengan token → 200

**Target:** paham middleware dan bisa buat custom middleware.`,
  tantangan: 'Buat "rate limiter" middleware — batasi 100 request per menit.',
  subTugas: [
    'Pahami konsep middleware',
    'Buat logger middleware',
    'Buat auth middleware',
    'Buat error-handling middleware',
    'Pakai next() dengan benar',
  ],
  referensi: [
    { judul: 'Express — Middleware', url: 'https://expressjs.com/en/guide/using-middleware.html' },
    { judul: 'Express — Error handling', url: 'https://expressjs.com/en/guide/error-handling.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd my-api

# Update index.js dengan middleware
cat > index.js << 'EOF'
const express = require("express");
const app = express();
app.use(express.json());

// Logger middleware
function logger(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    console.log(req.method, req.url, "-", res.statusCode, Date.now() - start + "ms");
  });
  next();
}

// Auth middleware
function auth(req, res, next) {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  req.user = { id: 1, nama: "Raka" };
  next();
}

app.use(logger);

app.get("/", (req, res) => res.json({ pesan: "Public" }));
app.get("/api/protected", auth, (req, res) => {
  res.json({ pesan: "Protected!", user: req.user });
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

app.listen(3000, () => console.log("Server di :3000"));
EOF

node index.js
# Test: http://localhost:3000/
# Test: http://localhost:3000/api/protected (tanpa token → 401)
# Test dengan Postman + header Authorization: Bearer token`,
    title: 'Middleware',
    note: 'Update index.js dengan middleware custom. Test dengan dan tanpa auth.',
    steps: [
      'Update index.js dengan logger middleware.',
      'Tambah auth middleware untuk protected routes.',
      'Jalankan server dan test public route.',
      'Test protected route tanpa token → 401.',
      'Test dengan Postman + Authorization header.',
    ],
    checklist: [
      'Logger middleware mencatat setiap request',
      'Auth middleware memblokir tanpa token',
      'Protected route bisa diakses dengan token',
      'Error handler berfungsi',
    ],
  },
}),

/* ---------- HARI 107 ---------- */
CQ_DAY({
  hari: 107,
  judul: 'REST APIs',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Prinsip REST: resource, HTTP methods, status codes.',
  teori: `
## REST = Resource-oriented API

REST (Representational State Transfer) adalah arsitektur API paling populer — resource-based, stateless, pakai HTTP methods.

### Prinsip REST

1. **Resources** — semuanya adalah resource (/users, /posts, /comments)
2. **HTTP methods** — GET (read), POST (create), PUT/PATCH (update), DELETE (delete)
3. **Stateless** — server tidak simpan session, setiap request independen
4. **Status codes** — response HTTP yang bermakna

### Resource naming

\`\`\`
GET    /users          → list users
GET    /users/1        → detail user 1
POST   /users          → create user
PUT    /users/1        → update user 1 (full)
PATCH  /users/1        → update user 1 (partial)
DELETE /users/1        → delete user 1

GET    /users/1/posts  → posts milik user 1
GET    /posts/1/comments → comments post 1
\`\`\`

### Status codes penting

| Code | Arti | Kapan |
|------|------|-------|
| 200 | OK | Sukses |
| 201 | Created | Resource baru dibuat |
| 204 | No Content | Sukses tapi tidak ada response |
| 400 | Bad Request | Request salah |
| 401 | Unauthorized | Belum login |
| 403 | Forbidden | Login tapi tidak punya akses |
| 404 | Not Found | Resource tidak ada |
| 500 | Server Error | Error di server |

### Contoh REST API

\`\`\`javascript
// GET /api/users — list dengan pagination
app.get("/api/users", (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  res.json({
    data: users,
    pagination: { page: Number(page), limit: Number(limit), total: users.length }
  });
});

// GET /api/users/:id — detail
app.get("/api/users/:id", (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: "User tidak ditemukan" });
  res.json(user);
});

// POST /api/users — create
app.post("/api/users", (req, res) => {
  const { nama, email } = req.body;
  if (!nama || !email) return res.status(400).json({ error: "nama & email wajib" });
  const user = { id: Date.now(), nama, email };
  users.push(user);
  res.status(201).json(user);
});

// DELETE /api/users/:id
app.delete("/api/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "User tidak ditemukan" });
  users.splice(index, 1);
  res.status(204).send();
});
\`\`\`

> **REST** adalah standar industri — pelajari ini baik-baik!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `const express = require("express");
const app = express();
app.use(express.json());

// Mock database
let users = [
  { id: 1, nama: "Raka", email: "raka@example.com" },
  { id: 2, nama: "Sari", email: "sari@example.com" },
];
let nextId = 3;

// GET /api/users — list
app.get("/api/users", (req, res) => {
  const { page = 1, limit = 10, search } = req.query;
  let filtered = users;
  if (search) filtered = users.filter(u => u.nama.toLowerCase().includes(search.toLowerCase()));
  const start = (page - 1) * limit;
  res.json({
    data: filtered.slice(start, start + Number(limit)),
    pagination: { page: Number(page), limit: Number(limit), total: filtered.length }
  });
});

// GET /api/users/:id
app.get("/api/users/:id", (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: "User tidak ditemukan" });
  res.json(user);
});

// POST /api/users
app.post("/api/users", (req, res) => {
  const { nama, email } = req.body;
  if (!nama || !email) return res.status(400).json({ error: "nama & email wajib" });
  if (users.find(u => u.email === email)) return res.status(409).json({ error: "Email sudah dipakai" });
  const user = { id: nextId++, nama, email };
  users.push(user);
  res.status(201).json(user);
});

// PUT /api/users/:id — full update
app.put("/api/users/:id", (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: "User tidak ditemukan" });
  Object.assign(user, req.body);
  res.json(user);
});

// PATCH /api/users/:id — partial update
app.patch("/api/users/:id", (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: "User tidak ditemukan" });
  Object.assign(user, req.body);
  res.json(user);
});

// DELETE /api/users/:id
app.delete("/api/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "User tidak ditemukan" });
  users.splice(index, 1);
  res.status(204).send();
});

app.listen(3000, () => console.log("REST API di :3000"));`,
      penjelasan: 'REST API lengkap: CRUD dengan status codes, pagination, search, validation.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat mock database (array users)
2. GET /api/users — list dengan pagination & search
3. GET /api/users/:id — detail dengan 404 handling
4. POST /api/users — create dengan validation
5. PUT /api/users/:id — full update
6. PATCH /api/users/:id — partial update
7. DELETE /api/users/:id — hapus dengan 204
8. Test semua endpoint dengan Postman

**Target:** REST API lengkap dengan status codes yang benar.`,
  tantangan: 'Buat nested resources: /api/users/:id/posts/:postId.',
  subTugas: [
    'Pahami prinsip REST',
    'Pakai status codes dengan benar',
    'Buat CRUD endpoints',
    'Tambah pagination & search',
    'Tulis catatan: REST vs GraphQL',
  ],
  referensi: [
    { judul: 'REST API Guidelines', url: 'https://restfulapi.net/' },
    { judul: 'HTTP Status Codes', url: 'https://developer.mozilla.org/id/docs/Web/HTTP/Status' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd my-api

# Update index.js dengan REST API lengkap
cat > index.js << 'EOF'
const express = require("express");
const app = express();
app.use(express.json());

let users = [
  { id: 1, nama: "Raka", email: "raka@example.com" },
  { id: 2, nama: "Sari", email: "sari@example.com" },
];
let nextId = 3;

app.get("/api/users", (req, res) => {
  const { page = 1, limit = 10, search } = req.query;
  let filtered = users;
  if (search) filtered = users.filter(u => u.nama.toLowerCase().includes(search.toLowerCase()));
  const start = (page - 1) * limit;
  res.json({
    data: filtered.slice(start, start + Number(limit)),
    pagination: { page: Number(page), limit: Number(limit), total: filtered.length }
  });
});

app.get("/api/users/:id", (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: "User tidak ditemukan" });
  res.json(user);
});

app.post("/api/users", (req, res) => {
  const { nama, email } = req.body;
  if (!nama || !email) return res.status(400).json({ error: "nama & email wajib" });
  const user = { id: nextId++, nama, email };
  users.push(user);
  res.status(201).json(user);
});

app.delete("/api/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "User tidak ditemukan" });
  users.splice(index, 1);
  res.status(204).send();
});

app.listen(3000, () => console.log("REST API di :3000"));
EOF

node index.js
# Test semua endpoint dengan Postman`,
    title: 'REST APIs',
    note: 'Update index.js dengan REST API lengkap. Test dengan Postman.',
    steps: [
      'Update index.js dengan CRUD endpoints.',
      'Tambah pagination & search ke GET /users.',
      'Tambah validation ke POST /users.',
      'Tambah 404 handling untuk semua routes.',
      'Test semua endpoint dengan Postman.',
    ],
    checklist: [
      'GET /api/users menampilkan list',
      'GET /api/users/:id menampilkan detail atau 404',
      'POST /api/users membuat user baru (201)',
      'DELETE /api/users/:id menghapus user (204)',
      'Status codes benar untuk semua cases',
    ],
  },
}),

/* ---------- HARI 108 ---------- */
CQ_DAY({
  hari: 108,
  judul: 'Postman Testing',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Testing API dengan Postman: GET/POST/PUT/DELETE, environments.',
  teori: `
## Postman = Testing API profesional

Postman adalah tool untuk testing API — lebih powerful dari browser untuk test HTTP requests.

### Download & Setup

1. Download dari [postman.com](https://www.postman.com/downloads/)
2. Install & buat akun gratis
3. Buka Postman

### Basic request

1. **Method** — GET, POST, PUT, DELETE
2. **URL** — \`http://localhost:3000/api/users\`
3. **Headers** — Content-Type: application/json
4. **Body** — untuk POST/PUT/PATCH
5. **Send** — kirim request

### Contoh request

**GET /api/users**
\`\`\`
GET http://localhost:3000/api/users?page=1&limit=5
\`\`\`

**POST /api/users**
\`\`\`
POST http://localhost:3000/api/users
Headers: Content-Type: application/json
Body:
{
  "nama": "Budi",
  "email": "budi@example.com"
}
\`\`\`

**PUT /api/users/1**
\`\`\`
PUT http://localhost:3000/api/users/1
Body:
{
  "nama": "Budi Updated"
}
\`\`\`

**DELETE /api/users/1**
\`\`\`
DELETE http://localhost:3000/api/users/1
\`\`\`

### Collections & Environments

- **Collections** — simpan semua request API kamu
- **Environments** — variable untuk dev/staging/prod
  - \`{{baseUrl}}\` = \`http://localhost:3000\`
  - \`{{token}}\` = JWT token

### Testing otomatis

\`\`\`javascript
// Tests tab di Postman
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Response has data", function () {
  var jsonData = pm.response.json();
  pm.expect(jsonData.data).to.be.an("array");
});
\`\`\`

> **Postman** adalah tool wajib untuk backend developer — kuasai ini!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Postman Tests ===
// Tests tab — JavaScript untuk auto-test

// Test 1: Status code
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

// Test 2: Response time
pm.test("Response time is less than 200ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(200);
});

// Test 3: Response body
pm.test("Response has users array", function () {
  var jsonData = pm.response.json();
  pm.expect(jsonData.data).to.be.an("array");
  pm.expect(jsonData.data.length).to.be.above(0);
});

// Test 4: Specific field
pm.test("User has nama and email", function () {
  var jsonData = pm.response.json();
  pm.expect(jsonData.data[0]).to.have.property("nama");
  pm.expect(jsonData.data[0]).to.have.property("email");
});

// Test 5: Headers
pm.test("Content-Type is JSON", function () {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});`,
      penjelasan: 'Postman tests: status code, response time, body validation, headers.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Download & install Postman
2. Buat request GET /api/users
3. Buat request POST /api/users dengan JSON body
4. Buat request PUT /api/users/1
5. Buat request DELETE /api/users/1
6. Buat Collection untuk simpan semua request
7. Buat Environment dengan variable {{baseUrl}}
8. Tambah Tests untuk auto-verify response

**Target:** paham Postman dan bisa testing API secara profesional.`,
  tantangan: 'Buat "API documentation" di Postman — deskripsi untuk setiap endpoint.',
  subTugas: [
    'Install Postman',
    'Buat requests untuk semua HTTP methods',
    'Setup Collection & Environment',
    'Tambah JSON body untuk POST/PUT',
    'Tulis catatan: Postman vs browser fetch',
  ],
  referensi: [
    { judul: 'Postman Learning Center', url: 'https://learning.postman.com/' },
    { judul: 'Postman Tests', url: 'https://learning.postman.com/docs/writing-scripts/test-scripts/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Postman adalah GUI app — download dari postman.com
# Tapi kita bisa test API dengan curl juga:

# Test GET
curl http://localhost:3000/api/users

# Test GET dengan params
curl "http://localhost:3000/api/users?page=1&limit=5"

# Test POST
curl -X POST http://localhost:3000/api/users \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Budi","email":"budi@example.com"}'

# Test PUT
curl -X PUT http://localhost:3000/api/users/1 \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Budi Updated"}'

# Test DELETE
curl -X DELETE http://localhost:3000/api/users/1

# Test dengan verbose (lihat headers)
curl -v http://localhost:3000/api/users`,
    title: 'Postman Testing',
    note: 'Download Postman dari postman.com untuk GUI testing, atau pakai curl di terminal.',
    steps: [
      'Download Postman dari postman.com.',
      'Buat request GET /api/users.',
      'Buat request POST dengan JSON body.',
      'Buat request PUT dan DELETE.',
      'Setup Collection dan Environment.',
      'Tambah Tests untuk auto-verify.',
    ],
    checklist: [
      'Postman terinstall',
      'GET request berhasil',
      'POST request dengan JSON body berhasil',
      'PUT request update data',
      'DELETE request hapus data',
      'Collection & Environment terbuat',
    ],
  },
}),

/* ---------- HARI 109 ---------- */
CQ_DAY({
  hari: 109,
  judul: 'Authentication: JWT',
  jenis: 'materi',
  durasiMenit: 50,
  tujuan: 'JSON Web Token: login, verifikasi token, protected routes.',
  teori: `
## JWT = JSON Web Token

JWT adalah standar untuk authentication — token yang berisi data user, di-sign dengan secret.

### Struktur JWT

\`\`\`
header.payload.signature
\`\`\`

- **Header** — algorithm (HS256)
- **Payload** — data (user id, exp, dll)
- **Signature** — hash untuk verifikasi

### Cara kerja

1. User login → server buat JWT
2. Client simpan token (localStorage/cookie)
3. Setiap request → kirim token di header
4. Server verifikasi token → extract user data

### Install & Setup

\`\`\`bash
npm install jsonwebtoken
\`\`\`

### Generate token

\`\`\`javascript
const jwt = require("jsonwebtoken");
const SECRET = "secret-key-rahasia";

// Login berhasil → generate token
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  // Verifikasi user...
  
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    SECRET,
    { expiresIn: "1h" }  // token expire 1 jam
  );
  
  res.json({ token, user: { id: user.id, nama: user.nama } });
});
\`\`\`

### Verifikasi token (middleware)

\`\`\`javascript
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Token tidak ada" });
  
  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;  // { userId, email }
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tidak valid" });
  }
}

// Protected route
app.get("/api/profile", auth, (req, res) => {
  res.json({ user: req.user });
});
\`\`\`

### Frontend simpan token

\`\`\`javascript
// Setelah login
localStorage.setItem("token", response.token);

// Setiap request
fetch("/api/profile", {
  headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
});
\`\`\`

> **JWT** adalah standar authentication modern — stateless, scalable, aman.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());

const SECRET = "rahasia-super";
const users = [
  { id: 1, nama: "Raka", email: "raka@example.com", password: "hashed_password" },
];

// Login — generate JWT
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: "User tidak ditemukan" });
  // (Verifikasi password dengan bcrypt — besok!)
  
  const token = jwt.sign(
    { userId: user.id, email: user.email, nama: user.nama },
    SECRET,
    { expiresIn: "1h" }
  );
  
  res.json({ token, user: { id: user.id, nama: user.nama, email: user.email } });
});

// Auth middleware
function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token tidak ada" });
  }
  const token = authHeader.split(" ")[1];
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tidak valid atau expired" });
  }
}

// Protected routes
app.get("/api/profile", auth, (req, res) => {
  res.json({ user: req.user, pesan: "Ini data protected!" });
});

app.get("/api/users", auth, (req, res) => {
  res.json({ users, currentUser: req.user });
});

// Public route
app.get("/api/public", (req, res) => {
  res.json({ pesan: "Ini public — tidak perlu token" });
});

app.listen(3000, () => console.log("Server di :3000"));`,
      penjelasan: 'JWT authentication: login, token generation, auth middleware, protected routes.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. \`npm install jsonwebtoken\`
2. Buat route POST /api/login — generate JWT
3. Buat auth middleware — verifikasi token
4. Tambah protected routes dengan auth middleware
5. Test: login → dapat token → akses protected route
6. Test: akses protected tanpa token → 401
7. Test: token expired → 401

**Target:** JWT authentication yang berfungsi.`,
  tantangan: 'Buat "refresh token" — token baru saat token lama expired.',
  subTugas: [
    'Install jsonwebtoken',
    'Generate JWT saat login',
    'Buat auth middleware',
    'Protect routes dengan middleware',
    'Tulis catatan: JWT vs session',
  ],
  referensi: [
    { judul: 'JWT.io', url: 'https://jwt.io/' },
    { judul: 'jsonwebtoken npm', url: 'https://www.npmjs.com/package/jsonwebtoken' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd my-api
npm install jsonwebtoken

# Update index.js dengan JWT auth
cat > index.js << 'EOF'
const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());

const SECRET = "rahasia-super";
const users = [
  { id: 1, nama: "Raka", email: "raka@example.com", password: "password123" },
];

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Email atau password salah" });
  }
  const token = jwt.sign(
    { userId: user.id, email: user.email, nama: user.nama },
    SECRET,
    { expiresIn: "1h" }
  );
  res.json({ token, user: { id: user.id, nama: user.nama } });
});

function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token tidak ada" });
  }
  try {
    req.user = jwt.verify(authHeader.split(" ")[1], SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tidak valid" });
  }
}

app.get("/api/profile", auth, (req, res) => {
  res.json({ user: req.user });
});

app.get("/api/public", (req, res) => {
  res.json({ pesan: "Public endpoint" });
});

app.listen(3000, () => console.log("Server di :3000"));
EOF

node index.js
# Test login: POST /api/login dengan {"email":"raka@example.com","password":"password123"}
# Copy token, lalu test: GET /api/profile dengan header Authorization: Bearer <token>`,
    title: 'Authentication: JWT',
    note: 'Install jsonwebtoken dan implement JWT auth. Test dengan Postman.',
    steps: [
      'Install jsonwebtoken: npm install jsonwebtoken.',
      'Buat route POST /api/login untuk generate token.',
      'Buat auth middleware untuk verifikasi token.',
      'Tambah protected routes.',
      'Test login → dapat token → akses protected route.',
    ],
    checklist: [
      'POST /api/login menghasilkan JWT',
      'Auth middleware memverifikasi token',
      'Protected route butuh token valid',
      'Token expired ditolak (401)',
      'Public route bisa diakses tanpa token',
    ],
  },
}),

/* ---------- HARI 110 ---------- */
CQ_DAY({
  hari: 110,
  judul: 'Password Hashing',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'bcrypt: hash password sebelum disimpan — jangan simpan plaintext!',
  teori: `
## Password Hashing = keamanan dasar

**JANGAN PERNAH simpan password plaintext!** — hash dengan bcrypt.

### Kenapa hash?

- Jika database bocor → password tetap aman
- Hash one-way — tidak bisa di-reverse
- Salt — password yang sama menghasilkan hash berbeda

### bcrypt

\`\`\`bash
npm install bcrypt
\`\`\`

### Hash password

\`\`\`javascript
const bcrypt = require("bcrypt");

// Hash password sebelum simpan
async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);  // 10 = rounds
  return bcrypt.hash(password, salt);
}

// Atau langsung
const hashed = await bcrypt.hash("password123", 10);
\`\`\`

### Verify password

\`\`\`javascript
async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}

// Login
const isValid = await bcrypt.compare(req.body.password, user.password);
if (!isValid) return res.status(401).json({ error: "Password salah" });
\`\`\`

### Contoh lengkap

\`\`\`javascript
// Register
app.post("/api/register", async (req, res) => {
  const { nama, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = { id: nextId++, nama, email, password: hashedPassword };
  users.push(user);
  res.status(201).json({ id: user.id, nama: user.nama, email: user.email });
});

// Login
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: "User tidak ditemukan" });
  
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return res.status(401).json({ error: "Password salah" });
  
  const token = jwt.sign({ userId: user.id }, SECRET);
  res.json({ token, user: { id: user.id, nama: user.nama } });
});
\`\`\`

### Salt rounds

- **10** — default, balance speed & security
- **12** — lebih aman, lebih lambat
- **14** — paling aman, sangat lambat

> **bcrypt adalah standar industri** — jangan pernah simpan password plaintext!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());

const SECRET = "rahasia-super";
let users = [];
let nextId = 1;

// Register — hash password
app.post("/api/register", async (req, res) => {
  try {
    const { nama, email, password } = req.body;
    if (!nama || !email || !password) {
      return res.status(400).json({ error: "Semua field wajib" });
    }
    if (users.find(u => u.email === email)) {
      return res.status(409).json({ error: "Email sudah dipakai" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = { id: nextId++, nama, email, password: hashedPassword };
    users.push(user);
    res.status(201).json({ id: user.id, nama: user.nama, email: user.email });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login — verify password
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user) return res.status(401).json({ error: "User tidak ditemukan" });
    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ error: "Password salah" });
    
    const token = jwt.sign({ userId: user.id, email: user.email }, SECRET, { expiresIn: "1h" });
    res.json({ token, user: { id: user.id, nama: user.nama, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get users (tanpa password!)
app.get("/api/users", (req, res) => {
  const safeUsers = users.map(u => ({ id: u.id, nama: u.nama, email: u.email }));
  res.json(safeUsers);
});

app.listen(3000, () => console.log("Server di :3000"));`,
      penjelasan: 'bcrypt password hashing: register, login, verify — lengkap dengan JWT.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. \`npm install bcrypt jsonwebtoken\`
2. Buat route POST /api/register — hash password
3. Buat route POST /api/login — verify password + JWT
4. Test: register user baru → password ter-hash
5. Test: login dengan password benar → dapat token
6. Test: login dengan password salah → 401
7. Cek database: password tersimpan sebagai hash, bukan plaintext

**Target:** authentication lengkap dengan password hashing yang aman.`,
  tantangan: 'Buat "change password" endpoint — verifikasi old password, hash new password.',
  subTugas: [
    'Install bcrypt',
    'Hash password saat register',
    'Verify password saat login',
    'Jangan pernah simpan plaintext',
    'Tulis catatan: bcrypt vs argon2',
  ],
  referensi: [
    { judul: 'bcrypt npm', url: 'https://www.npmjs.com/package/bcrypt' },
    { judul: 'OWASP — Password Storage', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd my-api
npm install bcrypt jsonwebtoken

# Update index.js dengan auth lengkap
cat > index.js << 'EOF'
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());

const SECRET = "rahasia-super";
let users = [];
let nextId = 1;

app.post("/api/register", async (req, res) => {
  const { nama, email, password } = req.body;
  if (!nama || !email || !password) return res.status(400).json({ error: "Semua field wajib" });
  if (users.find(u => u.email === email)) return res.status(409).json({ error: "Email sudah dipakai" });
  const hashed = await bcrypt.hash(password, 10);
  const user = { id: nextId++, nama, email, password: hashed };
  users.push(user);
  res.status(201).json({ id: user.id, nama: user.nama, email: user.email });
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: "User tidak ditemukan" });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: "Password salah" });
  const token = jwt.sign({ userId: user.id }, SECRET, { expiresIn: "1h" });
  res.json({ token, user: { id: user.id, nama: user.nama } });
});

app.get("/api/users", (req, res) => {
  res.json(users.map(u => ({ id: u.id, nama: u.nama, email: u.email })));
});

app.listen(3000, () => console.log("Server di :3000"));
EOF

node index.js
# Test register: POST /api/register {"nama":"Raka","email":"raka@test.com","password":"secret123"}
# Test login: POST /api/login {"email":"raka@test.com","password":"secret123"}
# Test login salah: POST /api/login {"email":"raka@test.com","password":"wrong"}`,
    title: 'Password Hashing',
    note: 'Install bcrypt dan implement password hashing. Test register & login.',
    steps: [
      'Install bcrypt: npm install bcrypt.',
      'Buat route POST /api/register dengan hash password.',
      'Buat route POST /api/login dengan verify password.',
      'Test register → cek password tersimpan sebagai hash.',
      'Test login dengan password benar dan salah.',
    ],
    checklist: [
      'bcrypt terinstall',
      'Register menyimpan password sebagai hash',
      'Login verify password dengan bcrypt.compare',
      'Password salah ditolak (401)',
      'Response tidak expose password hash',
    ],
  },
}),

]);
