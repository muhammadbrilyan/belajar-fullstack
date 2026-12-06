/* ============================================================
   FASE 11 — Practice APIs (Hari 111-130) — konten lengkap
   Latihan membangun REST API lengkap dengan Express.
   ============================================================ */
CQ_DAYS(11, [

/* ---------- HARI 111 ---------- */
CQ_DAY({
  hari: 111,
  judul: 'REST API: Setup Proyek',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Setup project Express + struktur folder routes/controllers.',
  teori: `
## Struktur Proyek API yang Baik

Sebelum coding — setup struktur folder yang rapi. Ini akan memudahkan di Fase 12+.

### Struktur folder standar

\`\`\`
my-api/
├── package.json
├── .gitignore
├── index.js              # entry point
├── routes/               # endpoint definitions
│   ├── users.js
│   └── posts.js
├── controllers/          # business logic
│   ├── userController.js
│   └── postController.js
├── models/               # data layer (nanti pakai DB)
│   ├── userModel.js
│   └── postModel.js
├── middleware/           # custom middleware
│   ├── auth.js
│   ├── logger.js
│   └── errorHandler.js
├── utils/                # helper functions
│   └── validators.js
└── data/                 # mock data (sementara)
    └── users.json
\`\`\`

### Setup perintah

\`\`\`bash
mkdir my-api && cd my-api
npm init -y
npm install express cors dotenv
npm install nodemon --save-dev
mkdir routes controllers models middleware utils data
\`\`\`

### Entry point (index.js)

\`\`\`javascript
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", require("./routes/users"));
app.use("/api/posts", require("./routes/posts"));

// Error handler
app.use(require("./middleware/errorHandler"));

app.listen(PORT, () => {
  console.log(\`🚀 Server di http://localhost:\${PORT}\`);
});
\`\`\`

### .env file

\`\`\`
PORT=3000
JWT_SECRET=rahasia-super
NODE_ENV=development
\`\`\`

> **Struktur yang baik = code yang maintainable** — invest waktu di awal!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// index.js — entry point
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Logger middleware
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next();
});

// Routes
app.use("/api/users", require("./routes/users"));
app.use("/api/posts", require("./routes/posts"));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route tidak ditemukan" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(\`🚀 Server berjalan di http://localhost:\${PORT}\`);
});`,
      penjelasan: 'Entry point Express dengan struktur folder yang rapi.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Setup project: \`mkdir my-api && cd my-api && npm init -y\`
2. Install: \`npm install express cors dotenv\`
3. Install dev: \`npm install nodemon --save-dev\`
4. Buat folder: routes, controllers, models, middleware, utils, data
5. Buat index.js dengan struktur di atas
6. Buat .env dengan PORT dan JWT_SECRET
7. Buat .gitignore dengan node_modules dan .env

**Target:** project Express dengan struktur folder yang proper.`,
  tantangan: 'Buat "health check" endpoint: GET /api/health → { status: "OK" }',
  subTugas: [
    'Setup project Express',
    'Buat struktur folder',
    'Install dependencies',
    'Setup .env dan .gitignore',
    'Buat entry point index.js',
  ],
  referensi: [
    { judul: 'Express — Best practices', url: 'https://expressjs.com/en/advanced/best-practice-security.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Setup project lengkap
mkdir my-api && cd my-api
npm init -y
npm install express cors dotenv
npm install nodemon --save-dev

# Buat struktur folder
mkdir routes controllers models middleware utils data

# Buat .env
echo "PORT=3000" > .env
echo "JWT_SECRET=rahasia-super" >> .env
echo "NODE_ENV=development" >> .env

# Buat .gitignore
cat > .gitignore << 'EOF'
node_modules/
.env
*.log
EOF

# Buat index.js
cat > index.js << 'EOF'
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", waktu: new Date() });
});

app.listen(PORT, () => {
  console.log("Server di http://localhost:" + PORT);
});
EOF

# Jalankan
node index.js
# Test: http://localhost:3000/api/health`,
    title: 'REST API: Setup Proyek',
    note: 'Setup project Express dengan struktur folder yang rapi.',
    steps: [
      'Buat folder project dan install dependencies.',
      'Buat struktur folder routes/controllers/models.',
      'Setup .env dan .gitignore.',
      'Buat index.js entry point.',
      'Jalankan server dan test /api/health.',
    ],
    checklist: [
      'Project terstruktur dengan baik',
      'Dependencies terinstall',
      '.env dan .gitignore terbuat',
      'Server berjalan di port 3000',
      '/api/health mengembalikan status OK',
    ],
  },
}),

/* ---------- HARI 112 ---------- */
CQ_DAY({
  hari: 112,
  judul: 'CRUD: GET Semua Resource',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Endpoint GET /items mengembalikan semua data.',
  teori: `
## GET /items — List Semua Resource

Endpoint pertama: ambil semua data. Mulai dengan mock data (array) dulu.

### Struktur response yang baik

\`\`\`javascript
{
  "data": [...],           // array data
  "pagination": {          // opsional
    "page": 1,
    "limit": 10,
    "total": 50
  },
  "message": "Success"
}
\`\`\`

### Implementasi

\`\`\`javascript
// models/itemModel.js
const items = [
  { id: 1, nama: "Item 1", harga: 10000 },
  { id: 2, nama: "Item 2", harga: 20000 },
  { id: 3, nama: "Item 3", harga: 15000 },
];

function getAllItems() {
  return items;
}

module.exports = { getAllItems };

// controllers/itemController.js
const itemModel = require("../models/itemModel");

exports.getAllItems = (req, res) => {
  const items = itemModel.getAllItems();
  res.json({
    data: items,
    total: items.length,
    message: "Items berhasil diambil"
  });
};

// routes/items.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/itemController");

router.get("/", controller.getAllItems);

module.exports = router;

// index.js
app.use("/api/items", require("./routes/items"));
\`\`\`

### Test

\`\`\`bash
curl http://localhost:3000/api/items
# Atau di browser: http://localhost:3000/api/items
\`\`\`

> **GET = read-only** — tidak mengubah data. Selalu return data dalam format konsisten.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// models/itemModel.js
const items = [
  { id: 1, nama: "Keyboard", harga: 500000, stok: 10 },
  { id: 2, nama: "Mouse", harga: 250000, stok: 15 },
  { id: 3, nama: "Monitor", harga: 1500000, stok: 5 },
  { id: 4, nama: "Headset", harga: 300000, stok: 8 },
];

let nextId = 5;

function getAllItems() {
  return items;
}

module.exports = { getAllItems, items, nextId: () => nextId++ };`,
      penjelasan: 'Model layer dengan mock data items.'
    },
    {
      bahasa: 'javascript',
      kode: `// controllers/itemController.js
const { getAllItems, items } = require("../models/itemModel");

exports.getAllItems = (req, res) => {
  const allItems = getAllItems();
  res.json({
    data: allItems,
    total: allItems.length,
    message: "Items berhasil diambil"
  });
};

// routes/items.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/itemController");

router.get("/", controller.getAllItems);

module.exports = router;`,
      penjelasan: 'Controller + route untuk GET /api/items.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Buat models/itemModel.js dengan mock data
2. Buat controllers/itemController.js
3. Buat routes/items.js
4. Tambah ke index.js: app.use("/api/items", ...)
5. Test: GET http://localhost:3000/api/items
6. Tambah query params: ?limit=2&page=1

**Target:** GET /api/items mengembalikan semua data dengan format konsisten.`,
  tantangan: 'Tambah pagination: ?page=1&limit=2 — return subset data.',
  subTugas: [
    'Buat model layer dengan mock data',
    'Buat controller untuk business logic',
    'Buat route file',
    'Response format konsisten',
    'Test GET endpoint',
  ],
  referensi: [
    { judul: 'Express — Router', url: 'https://expressjs.com/en/guide/routing.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd my-api

# Buat model
cat > models/itemModel.js << 'EOF'
const items = [
  { id: 1, nama: "Keyboard", harga: 500000 },
  { id: 2, nama: "Mouse", harga: 250000 },
  { id: 3, nama: "Monitor", harga: 1500000 },
];
module.exports = { getAllItems: () => items };
EOF

# Buat controller
cat > controllers/itemController.js << 'EOF'
const { getAllItems } = require("../models/itemModel");
exports.getAllItems = (req, res) => {
  const items = getAllItems();
  res.json({ data: items, total: items.length });
};
EOF

# Buat route
cat > routes/items.js << 'EOF'
const express = require("express");
const router = express.Router();
const controller = require("../controllers/itemController");
router.get("/", controller.getAllItems);
module.exports = router;
EOF

# Update index.js — tambah route
# Tambahkan: app.use("/api/items", require("./routes/items"));

# Jalankan dan test
node index.js
curl http://localhost:3000/api/items`,
    title: 'CRUD: GET Semua Resource',
    note: 'Buat model, controller, dan route untuk GET /api/items.',
    steps: [
      'Buat models/itemModel.js dengan mock data.',
      'Buat controllers/itemController.js.',
      'Buat routes/items.js.',
      'Tambahkan route ke index.js.',
      'Test GET /api/items di browser/Postman.',
    ],
    checklist: [
      'Model layer terbuat',
      'Controller berfungsi',
      'Route GET / terdaftar',
      'Response format konsisten',
      'GET /api/items menampilkan data',
    ],
  },
}),

/* ---------- HARI 113 ---------- */
CQ_DAY({
  hari: 113,
  judul: 'CRUD: GET by ID',
  jenis: 'latihan',
  durasiMenit: 35,
  tujuan: 'Endpoint GET /items/:id + handling 404.',
  teori: `
## GET /items/:id — Detail Resource

Ambil satu resource berdasarkan ID — dengan handling 404 jika tidak ditemukan.

### Implementasi

\`\`\`javascript
// controllers/itemController.js
exports.getItemById = (req, res) => {
  const { id } = req.params;
  const item = items.find(i => i.id === Number(id));
  
  if (!item) {
    return res.status(404).json({ error: "Item tidak ditemukan" });
  }
  
  res.json({ data: item });
};

// routes/items.js
router.get("/:id", controller.getItemById);
\`\`\`

### Penting: urutan route

\`\`\`javascript
// ✅ BENAR — /:id setelah /
router.get("/", controller.getAllItems);
router.get("/:id", controller.getItemById);

// ❌ SALAH — /:id akan match semua termasuk /
router.get("/:id", controller.getItemById);
router.get("/", controller.getAllItems);  // tidak akan pernah tercapai!
\`\`\`

### Validasi ID

\`\`\`javascript
exports.getItemById = (req, res) => {
  const { id } = req.params;
  
  // Validasi ID adalah number
  if (isNaN(id)) {
    return res.status(400).json({ error: "ID harus berupa angka" });
  }
  
  const item = items.find(i => i.id === Number(id));
  if (!item) {
    return res.status(404).json({ error: "Item tidak ditemukan" });
  }
  
  res.json({ data: item });
};
\`\`\`

> **404 handling penting** — selalu return error yang jelas jika resource tidak ada.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// controllers/itemController.js
const { getAllItems, items } = require("../models/itemModel");

exports.getAllItems = (req, res) => {
  const allItems = getAllItems();
  res.json({ data: allItems, total: allItems.length });
};

exports.getItemById = (req, res) => {
  const { id } = req.params;
  
  // Validasi
  if (isNaN(id)) {
    return res.status(400).json({ error: "ID harus berupa angka" });
  }
  
  const item = items.find(i => i.id === Number(id));
  
  if (!item) {
    return res.status(404).json({ error: "Item tidak ditemukan" });
  }
  
  res.json({ data: item });
};

// routes/items.js
router.get("/", controller.getAllItems);
router.get("/:id", controller.getItemById);  // setelah /`,
      penjelasan: 'GET /api/items/:id dengan validasi dan 404 handling.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Tambah function getItemById di model
2. Tambah controller getItemById dengan validasi
3. Tambah route GET /:id (setelah /)
4. Test: GET /api/items/1 → 200
5. Test: GET /api/items/999 → 404
6. Test: GET /api/items/abc → 400

**Target:** GET by ID dengan validasi dan error handling yang benar.`,
  tantangan: 'Tambah query params: ?include=reviews untuk include relasi.',
  subTugas: [
    'Buat getItemById di model',
    'Buat controller dengan validasi',
    'Tambah route GET /:id',
    'Handling 404 dan 400',
    'Test semua cases',
  ],
  referensi: [
    { judul: 'Express — Route parameters', url: 'https://expressjs.com/en/guide/routing.html#route-parameters' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd my-api

# Update controller
cat > controllers/itemController.js << 'EOF'
const { getAllItems, items } = require("../models/itemModel");

exports.getAllItems = (req, res) => {
  res.json({ data: getAllItems(), total: items.length });
};

exports.getItemById = (req, res) => {
  const { id } = req.params;
  if (isNaN(id)) return res.status(400).json({ error: "ID harus angka" });
  const item = items.find(i => i.id === Number(id));
  if (!item) return res.status(404).json({ error: "Item tidak ditemukan" });
  res.json({ data: item });
};
EOF

# Update routes
cat > routes/items.js << 'EOF'
const express = require("express");
const router = express.Router();
const controller = require("../controllers/itemController");
router.get("/", controller.getAllItems);
router.get("/:id", controller.getItemById);
module.exports = router;
EOF

node index.js
# Test: http://localhost:3000/api/items/1
# Test: http://localhost:3000/api/items/999 (404)
# Test: http://localhost:3000/api/items/abc (400)`,
    title: 'CRUD: GET by ID',
    note: 'Tambah GET /:id dengan validasi ID dan 404 handling.',
    steps: [
      'Update controller dengan getItemById.',
      'Update routes dengan GET /:id.',
      'Jalankan server dan test.',
      'Test ID valid → 200.',
      'Test ID tidak ada → 404.',
      'Test ID bukan angka → 400.',
    ],
    checklist: [
      'GET /:id menampilkan item',
      'ID tidak valid → 400',
      'ID tidak ada → 404',
      'Response format konsisten',
    ],
  },
}),

/* ---------- HARI 114 ---------- */
CQ_DAY({
  hari: 114,
  judul: 'CRUD: POST (Create)',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Endpoint POST untuk menambah data baru.',
  teori: `
## POST /items — Create Resource

Menambah data baru — biasanya return 201 Created.

### Implementasi

\`\`\`javascript
// models/itemModel.js
function createItem(data) {
  const newItem = {
    id: nextId++,
    ...data,
    dibuat: new Date().toISOString()
  };
  items.push(newItem);
  return newItem;
}

// controllers/itemController.js
exports.createItem = (req, res) => {
  const { nama, harga } = req.body;
  
  // Validasi
  if (!nama || !harga) {
    return res.status(400).json({ error: "nama dan harga wajib diisi" });
  }
  
  const newItem = createItem({ nama, harga: Number(harga) });
  res.status(201).json({
    data: newItem,
    message: "Item berhasil dibuat"
  });
};

// routes/items.js
router.post("/", controller.createItem);
\`\`\`

### Validasi yang baik

\`\`\`javascript
exports.createItem = (req, res) => {
  const { nama, harga, stok } = req.body;
  const errors = [];
  
  if (!nama || nama.trim() === "") errors.push("nama wajib diisi");
  if (!harga || isNaN(harga)) errors.push("harga harus angka");
  if (harga < 0) errors.push("harga tidak boleh negatif");
  if (stok !== undefined && stok < 0) errors.push("stok tidak boleh negatif");
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  
  const newItem = createItem({ nama, harga: Number(harga), stok: stok || 0 });
  res.status(201).json({ data: newItem });
};
\`\`\`

### Test dengan curl

\`\`\`bash
curl -X POST http://localhost:3000/api/items \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Laptop","harga":10000000,"stok":5}'
\`\`\`

> **POST = create** — return 201 Created, bukan 200 OK.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// models/itemModel.js
const items = [
  { id: 1, nama: "Keyboard", harga: 500000 },
  { id: 2, nama: "Mouse", harga: 250000 },
];
let nextId = 3;

function getAllItems() { return items; }
function getItemById(id) { return items.find(i => i.id === id); }
function createItem(data) {
  const newItem = { id: nextId++, ...data, dibuat: new Date().toISOString() };
  items.push(newItem);
  return newItem;
}

module.exports = { getAllItems, getItemById, createItem };`,
      penjelasan: 'Model dengan createItem function.'
    },
    {
      bahasa: 'javascript',
      kode: `// controllers/itemController.js
const { getAllItems, getItemById, createItem } = require("../models/itemModel");

exports.getAllItems = (req, res) => {
  res.json({ data: getAllItems() });
};

exports.getItemById = (req, res) => {
  const item = getItemById(Number(req.params.id));
  if (!item) return res.status(404).json({ error: "Item tidak ditemukan" });
  res.json({ data: item });
};

exports.createItem = (req, res) => {
  const { nama, harga, stok } = req.body;
  const errors = [];
  
  if (!nama || nama.trim() === "") errors.push("nama wajib diisi");
  if (!harga || isNaN(harga)) errors.push("harga harus angka");
  if (harga < 0) errors.push("harga tidak boleh negatif");
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  
  const newItem = createItem({ nama, harga: Number(harga), stok: stok || 0 });
  res.status(201).json({ data: newItem, message: "Item berhasil dibuat" });
};

// routes/items.js
router.post("/", controller.createItem);`,
      penjelasan: 'Controller createItem dengan validasi lengkap.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Tambah createItem di model
2. Tambah controller createItem dengan validasi
3. Tambah route POST /
4. Test: POST dengan data valid → 201
5. Test: POST tanpa nama → 400
6. Test: POST dengan harga negatif → 400
7. Test: GET /api/items → data baru muncul

**Target:** POST endpoint yang membuat data baru dengan validasi.`,
  tantangan: 'Tambah unique constraint — nama item tidak boleh duplikat.',
  subTugas: [
    'Buat createItem di model',
    'Buat controller dengan validasi',
    'Tambah route POST',
    'Return 201 Created',
    'Test validasi errors',
  ],
  referensi: [
    { judul: 'Express — req.body', url: 'https://expressjs.com/en/api.html#req.body' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd my-api

# Update model
cat > models/itemModel.js << 'EOF'
const items = [
  { id: 1, nama: "Keyboard", harga: 500000 },
  { id: 2, nama: "Mouse", harga: 250000 },
];
let nextId = 3;

function getAllItems() { return items; }
function getItemById(id) { return items.find(i => i.id === id); }
function createItem(data) {
  const newItem = { id: nextId++, ...data, dibuat: new Date().toISOString() };
  items.push(newItem);
  return newItem;
}
module.exports = { getAllItems, getItemById, createItem };
EOF

# Update controller
cat > controllers/itemController.js << 'EOF'
const { getAllItems, getItemById, createItem } = require("../models/itemModel");

exports.getAllItems = (req, res) => res.json({ data: getAllItems() });
exports.getItemById = (req, res) => {
  const item = getItemById(Number(req.params.id));
  if (!item) return res.status(404).json({ error: "Tidak ditemukan" });
  res.json({ data: item });
};
exports.createItem = (req, res) => {
  const { nama, harga, stok } = req.body;
  if (!nama || !harga) return res.status(400).json({ error: "nama & harga wajib" });
  if (isNaN(harga) || harga < 0) return res.status(400).json({ error: "harga tidak valid" });
  const item = createItem({ nama, harga: Number(harga), stok: stok || 0 });
  res.status(201).json({ data: item });
};
EOF

# Update routes
cat > routes/items.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/itemController");
router.get("/", c.getAllItems);
router.get("/:id", c.getItemById);
router.post("/", c.createItem);
module.exports = router;
EOF

node index.js
# Test POST: curl -X POST http://localhost:3000/api/items -H "Content-Type: application/json" -d '{"nama":"Laptop","harga":10000000}'`,
    title: 'CRUD: POST (Create)',
    note: 'Tambah POST endpoint untuk create item dengan validasi.',
    steps: [
      'Update model dengan createItem.',
      'Update controller dengan validasi.',
      'Tambah route POST /.',
      'Test POST dengan data valid.',
      'Test POST dengan data invalid.',
    ],
    checklist: [
      'POST /api/items membuat item baru',
      'Return status 201 Created',
      'Validasi nama & harga',
      'Harga negatif ditolak',
      'Data baru muncul di GET /api/items',
    ],
  },
}),

/* ---------- HARI 115 ---------- */
CQ_DAY({
  hari: 115,
  judul: 'CRUD: PUT/PATCH (Update)',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Endpoint update data existing.',
  teori: `
## PUT vs PATCH — Update Resource

- **PUT** — update **semua** field (full replacement)
- **PATCH** — update **sebagian** field (partial update)

### PUT /items/:id — Full Update

\`\`\`javascript
exports.updateItem = (req, res) => {
  const { id } = req.params;
  const { nama, harga, stok } = req.body;
  
  const item = items.find(i => i.id === Number(id));
  if (!item) return res.status(404).json({ error: "Item tidak ditemukan" });
  
  // Validasi
  if (!nama || !harga) {
    return res.status(400).json({ error: "nama dan harga wajib untuk PUT" });
  }
  
  // Update semua field
  item.nama = nama;
  item.harga = Number(harga);
  item.stok = stok !== undefined ? Number(stok) : item.stok;
  item.diubah = new Date().toISOString();
  
  res.json({ data: item, message: "Item berhasil diupdate" });
};
\`\`\`

### PATCH /items/:id — Partial Update

\`\`\`javascript
exports.patchItem = (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const item = items.find(i => i.id === Number(id));
  if (!item) return res.status(404).json({ error: "Item tidak ditemukan" });
  
  // Update hanya field yang dikirim
  Object.keys(updates).forEach(key => {
    if (key !== "id") item[key] = updates[key];
  });
  item.diubah = new Date().toISOString();
  
  res.json({ data: item, message: "Item berhasil diupdate" });
};
\`\`\`

### Routes

\`\`\`javascript
router.put("/:id", controller.updateItem);
router.patch("/:id", controller.patchItem);
\`\`\`

### Test

\`\`\`bash
# PUT — full update
curl -X PUT http://localhost:3000/api/items/1 \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Keyboard RGB","harga":750000,"stok":20}'

# PATCH — partial update
curl -X PATCH http://localhost:3000/api/items/1 \\
  -H "Content-Type: application/json" \\
  -d '{"harga":800000}'
\`\`\`

> **PUT = replace, PATCH = modify** — pahami bedanya!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// controllers/itemController.js
const { getAllItems, getItemById, createItem, items } = require("../models/itemModel");

exports.updateItem = (req, res) => {
  const { id } = req.params;
  const { nama, harga, stok } = req.body;
  
  const item = items.find(i => i.id === Number(id));
  if (!item) return res.status(404).json({ error: "Item tidak ditemukan" });
  
  if (!nama || !harga) {
    return res.status(400).json({ error: "nama dan harga wajib untuk PUT" });
  }
  
  item.nama = nama;
  item.harga = Number(harga);
  item.stok = stok !== undefined ? Number(stok) : item.stok;
  item.diubah = new Date().toISOString();
  
  res.json({ data: item });
};

exports.patchItem = (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const item = items.find(i => i.id === Number(id));
  if (!item) return res.status(404).json({ error: "Item tidak ditemukan" });
  
  Object.keys(updates).forEach(key => {
    if (key !== "id" && key !== "dibuat") item[key] = updates[key];
  });
  item.diubah = new Date().toISOString();
  
  res.json({ data: item });
};

// routes/items.js
router.put("/:id", controller.updateItem);
router.patch("/:id", controller.patchItem);`,
      penjelasan: 'PUT (full update) dan PATCH (partial update) untuk items.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Tambah updateItem di controller (PUT)
2. Tambah patchItem di controller (PATCH)
3. Tambah routes PUT /:id dan PATCH /:id
4. Test PUT: update semua field
5. Test PATCH: update hanya harga
6. Test PUT tanpa nama → 400
7. Test PUT ke ID tidak ada → 404

**Target:** PUT dan PATCH endpoints yang berfungsi dengan validasi.`,
  tantangan: 'Tambah "optimistic locking" — cek version sebelum update.',
  subTugas: [
    'Pahami bedanya PUT vs PATCH',
    'Buat updateItem (PUT)',
    'Buat patchItem (PATCH)',
    'Validasi input update',
    'Test semua cases',
  ],
  referensi: [
    { judul: 'HTTP — PUT vs PATCH', url: 'https://developer.mozilla.org/id/docs/Web/HTTP/Methods/PUT' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd my-api

# Update controller dengan PUT & PATCH
cat >> controllers/itemController.js << 'EOF'

exports.updateItem = (req, res) => {
  const { id } = req.params;
  const { nama, harga, stok } = req.body;
  const item = items.find(i => i.id === Number(id));
  if (!item) return res.status(404).json({ error: "Tidak ditemukan" });
  if (!nama || !harga) return res.status(400).json({ error: "nama & harga wajib" });
  item.nama = nama;
  item.harga = Number(harga);
  item.stok = stok !== undefined ? Number(stok) : item.stok;
  item.diubah = new Date().toISOString();
  res.json({ data: item });
};

exports.patchItem = (req, res) => {
  const { id } = req.params;
  const item = items.find(i => i.id === Number(id));
  if (!item) return res.status(404).json({ error: "Tidak ditemukan" });
  Object.keys(req.body).forEach(key => {
    if (key !== "id" && key !== "dibuat") item[key] = req.body[key];
  });
  item.diubah = new Date().toISOString();
  res.json({ data: item });
};
EOF

# Update routes
cat > routes/items.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/itemController");
router.get("/", c.getAllItems);
router.get("/:id", c.getItemById);
router.post("/", c.createItem);
router.put("/:id", c.updateItem);
router.patch("/:id", c.patchItem);
module.exports = router;
EOF

node index.js
# Test PUT: curl -X PUT http://localhost:3000/api/items/1 -H "Content-Type: application/json" -d '{"nama":"Keyboard RGB","harga":750000,"stok":20}'
# Test PATCH: curl -X PATCH http://localhost:3000/api/items/1 -H "Content-Type: application/json" -d '{"harga":800000}'`,
    title: 'CRUD: PUT/PATCH (Update)',
    note: 'Tambah PUT dan PATCH endpoints untuk update item.',
    steps: [
      'Update controller dengan updateItem dan patchItem.',
      'Tambah routes PUT /:id dan PATCH /:id.',
      'Test PUT dengan full data.',
      'Test PATCH dengan partial data.',
      'Test validasi errors.',
    ],
    checklist: [
      'PUT /api/items/:id update semua field',
      'PATCH /api/items/:id update sebagian',
      'Validasi input update',
      '404 untuk ID tidak ada',
      'Timestamp diubah ter-update',
    ],
  },
}),

/* ---------- HARI 116 ---------- */
CQ_DAY({
  hari: 116,
  judul: 'CRUD: DELETE',
  jenis: 'latihan',
  durasiMenit: 35,
  tujuan: 'Endpoint hapus data + response yang benar.',
  teori: `
## DELETE /items/:id — Hapus Resource

Menghapus resource — return 204 No Content atau 200 OK.

### Implementasi

\`\`\`javascript
// models/itemModel.js
function deleteItem(id) {
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return false;
  items.splice(index, 1);
  return true;
}

// controllers/itemController.js
exports.deleteItem = (req, res) => {
  const { id } = req.params;
  const deleted = deleteItem(Number(id));
  
  if (!deleted) {
    return res.status(404).json({ error: "Item tidak ditemukan" });
  }
  
  res.status(204).send();  // 204 = No Content
  // atau: res.json({ message: "Item berhasil dihapus" });
};

// routes/items.js
router.delete("/:id", controller.deleteItem);
\`\`\`

### Response options

\`\`\`javascript
// Opsi 1: 204 No Content (recommended)
res.status(204).send();

// Opsi 2: 200 OK dengan message
res.json({ message: "Item berhasil dihapus", id: req.params.id });
\`\`\`

### Soft delete (opsional)

\`\`\`javascript
// Daripada hapus permanent, tandai sebagai deleted
function softDeleteItem(id) {
  const item = items.find(i => i.id === id);
  if (!item) return false;
  item.deleted = true;
  item.deletedAt = new Date().toISOString();
  return true;
}
\`\`\`

### Test

\`\`\`bash
# Delete item
curl -X DELETE http://localhost:3000/api/items/1

# Verifikasi sudah hilang
curl http://localhost:3000/api/items/1  # → 404
curl http://localhost:3000/api/items     # → tidak ada item 1
\`\`\`

> **DELETE = remove** — return 204 No Content adalah standar.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// models/itemModel.js
function deleteItem(id) {
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return false;
  items.splice(index, 1);
  return true;
}

module.exports = { getAllItems, getItemById, createItem, deleteItem };

// controllers/itemController.js
exports.deleteItem = (req, res) => {
  const { id } = req.params;
  const deleted = deleteItem(Number(id));
  
  if (!deleted) {
    return res.status(404).json({ error: "Item tidak ditemukan" });
  }
  
  res.status(204).send();
};

// routes/items.js
router.delete("/:id", controller.deleteItem);`,
      penjelasan: 'DELETE endpoint dengan 204 No Content response.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Tambah deleteItem di model
2. Tambah controller deleteItem
3. Tambah route DELETE /:id
4. Test: DELETE item yang ada → 204
5. Test: DELETE item yang tidak ada → 404
6. Verifikasi: GET /api/items → item sudah hilang

**Target:** DELETE endpoint yang berfungsi dengan response yang benar.`,
  tantangan: 'Buat "soft delete" — item ditandai deleted, bisa di-restore.',
  subTugas: [
    'Buat deleteItem di model',
    'Buat controller deleteItem',
    'Tambah route DELETE',
    'Return 204 No Content',
    'Test delete existing & non-existing',
  ],
  referensi: [
    { judul: 'HTTP — DELETE', url: 'https://developer.mozilla.org/id/docs/Web/HTTP/Methods/DELETE' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd my-api

# Update model
cat >> models/itemModel.js << 'EOF'
function deleteItem(id) {
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return false;
  items.splice(index, 1);
  return true;
}
EOF

# Update exports di model
# Ubah: module.exports = { getAllItems, getItemById, createItem };
# Jadi: module.exports = { getAllItems, getItemById, createItem, deleteItem };

# Update controller
cat >> controllers/itemController.js << 'EOF'

exports.deleteItem = (req, res) => {
  const { id } = req.params;
  const { deleteItem } = require("../models/itemModel");
  const deleted = deleteItem(Number(id));
  if (!deleted) return res.status(404).json({ error: "Item tidak ditemukan" });
  res.status(204).send();
};
EOF

# Update routes
cat > routes/items.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/itemController");
router.get("/", c.getAllItems);
router.get("/:id", c.getItemById);
router.post("/", c.createItem);
router.put("/:id", c.updateItem);
router.patch("/:id", c.patchItem);
router.delete("/:id", c.deleteItem);
module.exports = router;
EOF

node index.js
# Test DELETE: curl -X DELETE http://localhost:3000/api/items/1
# Test DELETE lagi: curl -X DELETE http://localhost:3000/api/items/1 (404)`,
    title: 'CRUD: DELETE',
    note: 'Tambah DELETE endpoint dengan 204 No Content response.',
    steps: [
      'Tambah deleteItem di model.',
      'Tambah controller deleteItem.',
      'Tambah route DELETE /:id.',
      'Test DELETE item yang ada.',
      'Test DELETE item yang tidak ada.',
    ],
    checklist: [
      'DELETE /api/items/:id menghapus item',
      'Return 204 No Content',
      '404 untuk ID tidak ada',
      'Item tidak muncul di GET setelah dihapus',
    ],
  },
}),

/* ---------- HARI 117 ---------- */
CQ_DAY({
  hari: 117,
  judul: 'Latihan: Task API I — Setup & Model',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Mulai Task Manager API: struktur data & endpoint dasar.',
  teori: `
## Task Manager API — Proyek Baru

Sekarang bangun API yang lebih kompleks: **Task Manager**. Mulai dari struktur data.

### Data model Task

\`\`\`javascript
{
  id: 1,
  judul: "Belajar React",
  deskripsi: "Pahami hooks dan components",
  status: "pending",      // pending | in_progress | done
  prioritas: "high",      // low | medium | high
  dueDate: "2026-10-25",
  tags: ["belajar", "frontend"],
  dibuat: "2026-10-18T10:00:00Z",
  diubah: "2026-10-18T10:00:00Z"
}
\`\`\`

### Setup project

\`\`\`bash
mkdir task-api && cd task-api
npm init -y
npm install express cors dotenv
npm install nodemon --save-dev
mkdir routes controllers models middleware
\`\`\`

### Struktur folder

\`\`\`
task-api/
├── index.js
├── routes/
│   └── tasks.js
├── controllers/
│   └── taskController.js
├── models/
│   └── taskModel.js
└── middleware/
    └── errorHandler.js
\`\`\`

### Mock data

\`\`\`javascript
// models/taskModel.js
const tasks = [
  {
    id: 1,
    judul: "Belajar React",
    deskripsi: "Pahami hooks dan components",
    status: "in_progress",
    prioritas: "high",
    dueDate: "2026-10-25",
    tags: ["belajar", "frontend"],
    dibuat: "2026-10-18T10:00:00Z"
  },
  {
    id: 2,
    judul: "Setup database",
    deskripsi: "Install MongoDB dan koneksi",
    status: "pending",
    prioritas: "medium",
    dueDate: "2026-10-20",
    tags: ["backend", "database"],
    dibuat: "2026-10-18T09:00:00Z"
  },
];

let nextId = 3;

module.exports = { tasks, nextId: () => nextId++ };
\`\`\`

### Endpoint dasar

\`\`\`
GET    /api/tasks          → list semua tasks
GET    /api/tasks/:id      → detail task
POST   /api/tasks          → buat task baru
PUT    /api/tasks/:id      → update task
PATCH  /api/tasks/:id      → update sebagian
DELETE /api/tasks/:id      → hapus task
\`\`\`

> **Task Manager** adalah proyek yang bagus untuk latihan CRUD + filtering.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// models/taskModel.js
const tasks = [
  {
    id: 1,
    judul: "Belajar React",
    deskripsi: "Pahami hooks dan components",
    status: "in_progress",
    prioritas: "high",
    dueDate: "2026-10-25",
    tags: ["belajar", "frontend"],
    dibuat: "2026-10-18T10:00:00Z"
  },
  {
    id: 2,
    judul: "Setup database",
    deskripsi: "Install MongoDB dan koneksi",
    status: "pending",
    prioritas: "medium",
    dueDate: "2026-10-20",
    tags: ["backend", "database"],
    dibuat: "2026-10-18T09:00:00Z"
  },
  {
    id: 3,
    judul: "Deploy API",
    deskripsi: "Deploy ke Render atau Railway",
    status: "done",
    prioritas: "low",
    dueDate: "2026-10-22",
    tags: ["devops"],
    dibuat: "2026-10-17T15:00:00Z"
  },
];

let nextId = 4;

// CRUD functions
function getAllTasks() { return tasks; }
function getTaskById(id) { return tasks.find(t => t.id === id); }
function createTask(data) {
  const task = { id: nextId++, ...data, dibuat: new Date().toISOString(), diubah: new Date().toISOString() };
  tasks.push(task);
  return task;
}
function updateTask(id, data) {
  const task = tasks.find(t => t.id === id);
  if (!task) return null;
  Object.assign(task, data, { diubah: new Date().toISOString() });
  return task;
}
function deleteTask(id) {
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };`,
      penjelasan: 'Task model dengan mock data dan CRUD functions.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Setup project task-api
2. Buat models/taskModel.js dengan mock data
3. Buat controllers/taskController.js dengan GET endpoints
4. Buat routes/tasks.js
5. Tambah ke index.js
6. Test GET /api/tasks dan GET /api/tasks/:id

**Target:** Task API dasar dengan GET endpoints yang berfungsi.`,
  tantangan: 'Buat "search tasks" — GET /api/tasks?search=react',
  subTugas: [
    'Setup project task-api',
    'Buat task model dengan mock data',
    'Buat controller dengan GET endpoints',
    'Buat route file',
    'Test GET endpoints',
  ],
  referensi: [
    { judul: 'Express — Routing', url: 'https://expressjs.com/en/guide/routing.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Setup task-api
mkdir task-api && cd task-api
npm init -y
npm install express cors dotenv
npm install nodemon --save-dev
mkdir routes controllers models

# Buat model
cat > models/taskModel.js << 'EOF'
const tasks = [
  { id: 1, judul: "Belajar React", status: "in_progress", prioritas: "high" },
  { id: 2, judul: "Setup database", status: "pending", prioritas: "medium" },
  { id: 3, judul: "Deploy API", status: "done", prioritas: "low" },
];
let nextId = 4;
function getAllTasks() { return tasks; }
function getTaskById(id) { return tasks.find(t => t.id === id); }
module.exports = { getAllTasks, getTaskById };
EOF

# Buat controller
cat > controllers/taskController.js << 'EOF'
const { getAllTasks, getTaskById } = require("../models/taskModel");
exports.getAllTasks = (req, res) => res.json({ data: getAllTasks() });
exports.getTaskById = (req, res) => {
  const task = getTaskById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  res.json({ data: task });
};
EOF

# Buat route
cat > routes/tasks.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/taskController");
router.get("/", c.getAllTasks);
router.get("/:id", c.getTaskById);
module.exports = router;
EOF

# Buat index.js
cat > index.js << 'EOF'
const express = require("express");
const app = express();
app.use(express.json());
app.use("/api/tasks", require("./routes/tasks"));
app.listen(3000, () => console.log("Task API di :3000"));
EOF

node index.js
# Test: http://localhost:3000/api/tasks`,
    title: 'Task API I — Setup & Model',
    note: 'Setup project task-api dengan model dan GET endpoints.',
    steps: [
      'Setup project task-api.',
      'Buat taskModel dengan mock data.',
      'Buat taskController dengan GET endpoints.',
      'Buat routes/tasks.js.',
      'Test GET /api/tasks dan /api/tasks/:id.',
    ],
    checklist: [
      'Project task-api tersetup',
      'Model dengan mock data',
      'GET /api/tasks menampilkan semua task',
      'GET /api/tasks/:id menampilkan detail',
      '404 untuk task tidak ada',
    ],
  },
}),

/* ---------- HARI 118 ---------- */
CQ_DAY({
  hari: 118,
  judul: 'Latihan: Task API II — Lengkap',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Task API lengkap: CRUD + filter status.',
  teori: `
## Task API — Lengkap dengan Filtering

Kemarin GET endpoints. Hari ini: lengkapi CRUD + filtering.

### Filtering & Search

\`\`\`javascript
// GET /api/tasks?status=pending&prioritas=high&search=react
exports.getAllTasks = (req, res) => {
  const { status, prioritas, search } = req.query;
  let filtered = tasks;
  
  if (status) filtered = filtered.filter(t => t.status === status);
  if (prioritas) filtered = filtered.filter(t => t.prioritas === prioritas);
  if (search) {
    filtered = filtered.filter(t => 
      t.judul.toLowerCase().includes(search.toLowerCase()) ||
      t.deskripsi?.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  res.json({ data: filtered, total: filtered.length });
};
\`\`\`

### Sorting

\`\`\`javascript
// GET /api/tasks?sort=dueDate&order=asc
if (sort) {
  filtered.sort((a, b) => {
    const aVal = a[sort] || "";
    const bVal = b[sort] || "";
    return order === "desc" ? bVal.localeCompare(aVal) : aVal.localeCompare(bVal);
  });
}
\`\`\`

### CRUD lengkap

\`\`\`javascript
// POST /api/tasks
exports.createTask = (req, res) => {
  const { judul, deskripsi, status, prioritas, dueDate, tags } = req.body;
  
  if (!judul) return res.status(400).json({ error: "judul wajib" });
  
  const task = createTask({ judul, deskripsi, status: status || "pending", prioritas: prioritas || "medium", dueDate, tags: tags || [] });
  res.status(201).json({ data: task });
};

// PUT /api/tasks/:id
exports.updateTask = (req, res) => {
  const task = updateTask(Number(req.params.id), req.body);
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  res.json({ data: task });
};

// DELETE /api/tasks/:id
exports.deleteTask = (req, res) => {
  const deleted = deleteTask(Number(req.params.id));
  if (!deleted) return res.status(404).json({ error: "Task tidak ditemukan" });
  res.status(204).send();
};
\`\`\`

### Routes lengkap

\`\`\`javascript
router.get("/", controller.getAllTasks);
router.get("/:id", controller.getTaskById);
router.post("/", controller.createTask);
router.put("/:id", controller.updateTask);
router.patch("/:id", controller.patchTask);
router.delete("/:id", controller.deleteTask);
\`\`\`

> **Filtering & sorting** membuat API lebih powerful — user bisa customize query.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// controllers/taskController.js
const { getAllTasks, getTaskById, createTask, updateTask, deleteTask, tasks } = require("../models/taskModel");

exports.getAllTasks = (req, res) => {
  const { status, prioritas, search, sort, order } = req.query;
  let filtered = [...tasks];
  
  // Filter
  if (status) filtered = filtered.filter(t => t.status === status);
  if (prioritas) filtered = filtered.filter(t => t.prioritas === prioritas);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(t => 
      t.judul.toLowerCase().includes(q) || 
      (t.deskripsi && t.deskripsi.toLowerCase().includes(q))
    );
  }
  
  // Sort
  if (sort) {
    filtered.sort((a, b) => {
      const aVal = a[sort] || "";
      const bVal = b[sort] || "";
      return order === "desc" ? String(bVal).localeCompare(String(aVal)) : String(aVal).localeCompare(String(bVal));
    });
  }
  
  res.json({ data: filtered, total: filtered.length });
};

exports.getTaskById = (req, res) => {
  const task = getTaskById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  res.json({ data: task });
};

exports.createTask = (req, res) => {
  const { judul } = req.body;
  if (!judul) return res.status(400).json({ error: "judul wajib" });
  const task = createTask(req.body);
  res.status(201).json({ data: task });
};

exports.updateTask = (req, res) => {
  const task = updateTask(Number(req.params.id), req.body);
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  res.json({ data: task });
};

exports.patchTask = (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  Object.assign(task, req.body, { diubah: new Date().toISOString() });
  res.json({ data: task });
};

exports.deleteTask = (req, res) => {
  const deleted = deleteTask(Number(req.params.id));
  if (!deleted) return res.status(404).json({ error: "Task tidak ditemukan" });
  res.status(204).send();
};

// routes/tasks.js
router.get("/", controller.getAllTasks);
router.get("/:id", controller.getTaskById);
router.post("/", controller.createTask);
router.put("/:id", controller.updateTask);
router.patch("/:id", controller.patchTask);
router.delete("/:id", controller.deleteTask);`,
      penjelasan: 'Task API lengkap: CRUD + filtering + sorting + search.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Update model dengan semua CRUD functions
2. Update controller dengan filtering, sorting, search
3. Update routes dengan semua endpoints
4. Test GET /api/tasks?status=pending
5. Test GET /api/tasks?search=react
6. Test GET /api/tasks?sort=dueDate&order=asc
7. Test POST, PUT, PATCH, DELETE

**Target:** Task API lengkap dengan filtering dan sorting.`,
  tantangan: 'Tambah "bulk operations" — PATCH /api/tasks/bulk untuk update banyak task sekaligus.',
  subTugas: [
    'Implement filtering by status/prioritas',
    'Implement search functionality',
    'Implement sorting',
    'Lengkapi CRUD endpoints',
    'Test semua combinations',
  ],
  referensi: [
    { judul: 'Express — Query params', url: 'https://expressjs.com/en/api.html#req.query' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Update model dengan semua functions
cat > models/taskModel.js << 'EOF'
const tasks = [
  { id: 1, judul: "Belajar React", deskripsi: "Hooks", status: "in_progress", prioritas: "high", dueDate: "2026-10-25" },
  { id: 2, judul: "Setup DB", deskripsi: "MongoDB", status: "pending", prioritas: "medium", dueDate: "2026-10-20" },
  { id: 3, judul: "Deploy", deskripsi: "Render", status: "done", prioritas: "low", dueDate: "2026-10-22" },
];
let nextId = 4;
function getAllTasks() { return tasks; }
function getTaskById(id) { return tasks.find(t => t.id === id); }
function createTask(d) { const t = { id: nextId++, ...d, dibuat: new Date().toISOString() }; tasks.push(t); return t; }
function updateTask(id, d) { const t = tasks.find(t => t.id === id); if (!t) return null; Object.assign(t, d); return t; }
function deleteTask(id) { const i = tasks.findIndex(t => t.id === id); if (i === -1) return false; tasks.splice(i, 1); return true; }
module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask, tasks };
EOF

# Update controller dengan filtering
cat > controllers/taskController.js << 'EOF'
const { getAllTasks, getTaskById, createTask, updateTask, deleteTask, tasks } = require("../models/taskModel");

exports.getAllTasks = (req, res) => {
  const { status, prioritas, search, sort, order } = req.query;
  let f = [...tasks];
  if (status) f = f.filter(t => t.status === status);
  if (prioritas) f = f.filter(t => t.prioritas === prioritas);
  if (search) { const q = search.toLowerCase(); f = f.filter(t => t.judul.toLowerCase().includes(q)); }
  if (sort) f.sort((a,b) => order === "desc" ? String(b[sort]).localeCompare(String(a[sort])) : String(a[sort]).localeCompare(String(b[sort])));
  res.json({ data: f, total: f.length });
};

exports.getTaskById = (req, res) => {
  const t = getTaskById(Number(req.params.id));
  if (!t) return res.status(404).json({ error: "Tidak ditemukan" });
  res.json({ data: t });
};

exports.createTask = (req, res) => {
  if (!req.body.judul) return res.status(400).json({ error: "judul wajib" });
  res.status(201).json({ data: createTask(req.body) });
};

exports.updateTask = (req, res) => {
  const t = updateTask(Number(req.params.id), req.body);
  if (!t) return res.status(404).json({ error: "Tidak ditemukan" });
  res.json({ data: t });
};

exports.deleteTask = (req, res) => {
  if (!deleteTask(Number(req.params.id))) return res.status(404).json({ error: "Tidak ditemukan" });
  res.status(204).send();
};
EOF

# Update routes
cat > routes/tasks.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/taskController");
router.get("/", c.getAllTasks);
router.get("/:id", c.getTaskById);
router.post("/", c.createTask);
router.put("/:id", c.updateTask);
router.delete("/:id", c.deleteTask);
module.exports = router;
EOF

node index.js
# Test: http://localhost:3000/api/tasks?status=pending
# Test: http://localhost:3000/api/tasks?search=react
# Test: http://localhost:3000/api/tasks?sort=dueDate&order=asc`,
    title: 'Task API II — Lengkap',
    note: 'Lengkapi Task API dengan filtering, sorting, dan search.',
    steps: [
      'Update model dengan semua CRUD functions.',
      'Update controller dengan filtering/sorting/search.',
      'Update routes dengan semua endpoints.',
      'Test filtering: ?status=pending.',
      'Test search: ?search=react.',
      'Test sorting: ?sort=dueDate&order=asc.',
    ],
    checklist: [
      'GET /api/tasks?status=pending berfungsi',
      'GET /api/tasks?search=react berfungsi',
      'GET /api/tasks?sort=dueDate berfungsi',
      'POST/PUT/DELETE berfungsi',
      '404 handling untuk semua routes',
    ],
  },
}),

/* ---------- HARI 119 ---------- */
CQ_DAY({
  hari: 119,
  judul: 'User Auth API: Register',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Endpoint register: validasi, hash password, simpan user.',
  teori: `
## Register Endpoint — Buat User Baru

Endpoint untuk mendaftarkan user baru — dengan validasi dan password hashing.

### Setup

\`\`\`bash
npm install bcrypt jsonwebtoken
\`\`\`

### User model

\`\`\`javascript
// models/userModel.js
const users = [];
let nextId = 1;

function getAllUsers() { return users; }
function getUserByEmail(email) { return users.find(u => u.email === email); }
function getUserById(id) { return users.find(u => u.id === id); }
function createUser(data) {
  const user = { id: nextId++, ...data, dibuat: new Date().toISOString() };
  users.push(user);
  return user;
}

module.exports = { getAllUsers, getUserByEmail, getUserById, createUser };
\`\`\`

### Register controller

\`\`\`javascript
const bcrypt = require("bcrypt");
const { createUser, getUserByEmail } = require("../models/userModel");

exports.register = async (req, res) => {
  try {
    const { nama, email, password } = req.body;
    
    // Validasi
    if (!nama || !email || !password) {
      return res.status(400).json({ error: "nama, email, dan password wajib" });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: "Password minimal 6 karakter" });
    }
    if (!email.includes("@")) {
      return res.status(400).json({ error: "Email tidak valid" });
    }
    
    // Cek email duplikat
    if (getUserByEmail(email)) {
      return res.status(409).json({ error: "Email sudah terdaftar" });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Simpan user
    const user = createUser({ nama, email, password: hashedPassword });
    
    // Response tanpa password!
    res.status(201).json({
      data: { id: user.id, nama: user.nama, email: user.email },
      message: "User berhasil didaftarkan"
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
\`\`\`

### Route

\`\`\`javascript
router.post("/register", controller.register);
\`\`\`

### Test

\`\`\`bash
curl -X POST http://localhost:3000/api/users/register \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Raka","email":"raka@test.com","password":"secret123"}'
\`\`\`

> **Register = create user** — hash password, validasi, return 201.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// models/userModel.js
const users = [];
let nextId = 1;

function getAllUsers() { return users; }
function getUserByEmail(email) { return users.find(u => u.email === email); }
function getUserById(id) { return users.find(u => u.id === id); }
function createUser(data) {
  const user = { id: nextId++, ...data, dibuat: new Date().toISOString() };
  users.push(user);
  return user;
}
module.exports = { getAllUsers, getUserByEmail, getUserById, createUser };`,
      penjelasan: 'User model dengan CRUD functions.'
    },
    {
      bahasa: 'javascript',
      kode: `// controllers/userController.js
const bcrypt = require("bcrypt");
const { createUser, getUserByEmail, getUserById } = require("../models/userModel");

exports.register = async (req, res) => {
  try {
    const { nama, email, password } = req.body;
    
    if (!nama || !email || !password) {
      return res.status(400).json({ error: "nama, email, dan password wajib" });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: "Password minimal 6 karakter" });
    }
    if (!email.includes("@")) {
      return res.status(400).json({ error: "Email tidak valid" });
    }
    if (getUserByEmail(email)) {
      return res.status(409).json({ error: "Email sudah terdaftar" });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = createUser({ nama, email, password: hashedPassword });
    
    res.status(201).json({
      data: { id: user.id, nama: user.nama, email: user.email },
      message: "User berhasil didaftarkan"
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// routes/users.js
router.post("/register", controller.register);`,
      penjelasan: 'Register controller dengan validasi dan bcrypt hashing.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Install bcrypt: \`npm install bcrypt\`
2. Buat models/userModel.js
3. Buat controllers/userController.js dengan register
4. Buat routes/users.js dengan POST /register
5. Test register dengan data valid → 201
6. Test register tanpa field → 400
7. Test register email duplikat → 409
8. Test register password pendek → 400

**Target:** Register endpoint yang aman dengan password hashing.`,
  tantangan: 'Tambah "email verification" — user harus verify email sebelum login.',
  subTugas: [
    'Install bcrypt',
    'Buat user model',
    'Buat register controller',
    'Validasi input lengkap',
    'Hash password dengan bcrypt',
  ],
  referensi: [
    { judul: 'bcrypt npm', url: 'https://www.npmjs.com/package/bcrypt' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api
npm install bcrypt jsonwebtoken

# Buat user model
cat > models/userModel.js << 'EOF'
const users = [];
let nextId = 1;
function getAllUsers() { return users; }
function getUserByEmail(email) { return users.find(u => u.email === email); }
function getUserById(id) { return users.find(u => u.id === id); }
function createUser(data) {
  const user = { id: nextId++, ...data, dibuat: new Date().toISOString() };
  users.push(user);
  return user;
}
module.exports = { getAllUsers, getUserByEmail, getUserById, createUser };
EOF

# Buat user controller
cat > controllers/userController.js << 'EOF'
const bcrypt = require("bcrypt");
const { createUser, getUserByEmail } = require("../models/userModel");

exports.register = async (req, res) => {
  try {
    const { nama, email, password } = req.body;
    if (!nama || !email || !password) return res.status(400).json({ error: "Semua field wajib" });
    if (password.length < 6) return res.status(400).json({ error: "Password min 6 karakter" });
    if (!email.includes("@")) return res.status(400).json({ error: "Email tidak valid" });
    if (getUserByEmail(email)) return res.status(409).json({ error: "Email sudah terdaftar" });
    
    const hashed = await bcrypt.hash(password, 10);
    const user = createUser({ nama, email, password: hashed });
    res.status(201).json({ data: { id: user.id, nama: user.nama, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
EOF

# Buat users route
cat > routes/users.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/userController");
router.post("/register", c.register);
module.exports = router;
EOF

# Update index.js — tambah users route
echo 'app.use("/api/users", require("./routes/users"));' >> index.js

node index.js
# Test: curl -X POST http://localhost:3000/api/users/register -H "Content-Type: application/json" -d '{"nama":"Raka","email":"raka@test.com","password":"secret123"}'`,
    title: 'User Auth API: Register',
    note: 'Implement register endpoint dengan bcrypt hashing.',
    steps: [
      'Install bcrypt.',
      'Buat userModel dengan CRUD.',
      'Buat userController dengan register.',
      'Tambah route POST /register.',
      'Test register dengan berbagai cases.',
    ],
    checklist: [
      'POST /api/users/register berhasil',
      'Password tersimpan sebagai hash',
      'Validasi email & password',
      'Email duplikat ditolak (409)',
      'Response tidak expose password',
    ],
  },
}),

/* ---------- HARI 120 ---------- */
CQ_DAY({
  hari: 120,
  judul: 'User Auth API: Login',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Endpoint login: verifikasi password, kirim JWT.',
  teori: `
## Login Endpoint — Verifikasi & JWT

Setelah register — buat login endpoint yang verify password dan return JWT.

### Login controller

\`\`\`javascript
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { getUserByEmail } = require("../models/userModel");

const SECRET = process.env.JWT_SECRET || "rahasia";

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: "email dan password wajib" });
    }
    
    const user = getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: "Email atau password salah" });
    }
    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ error: "Email atau password salah" });
    }
    
    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email, nama: user.nama },
      SECRET,
      { expiresIn: "1h" }
    );
    
    res.json({
      token,
      user: { id: user.id, nama: user.nama, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
\`\`\`

### Route

\`\`\`javascript
router.post("/login", controller.login);
\`\`\`

### Test flow

1. Register user → dapat user data
2. Login dengan email + password → dapat JWT token
3. Gunakan token untuk akses protected routes (besok!)

### Security notes

- ❌ Jangan return "user tidak ditemukan" vs "password salah" — bocorkan info!
- ✅ Selalu return "Email atau password salah" (generic)
- ✅ Token expire — gunakan expiresIn
- ✅ Simpan SECRET di .env, bukan hardcode

> **Login = verify + token** — ini fondasi authentication.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// controllers/userController.js
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { createUser, getUserByEmail } = require("../models/userModel");

const SECRET = process.env.JWT_SECRET || "rahasia-dev";

exports.register = async (req, res) => {
  // ... (dari kemarin)
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: "email dan password wajib" });
    }
    
    const user = getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: "Email atau password salah" });
    }
    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ error: "Email atau password salah" });
    }
    
    const token = jwt.sign(
      { userId: user.id, email: user.email, nama: user.nama },
      SECRET,
      { expiresIn: "1h" }
    );
    
    res.json({
      token,
      user: { id: user.id, nama: user.nama, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// routes/users.js
router.post("/login", controller.login);`,
      penjelasan: 'Login controller dengan bcrypt verify dan JWT generation.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Install jsonwebtoken: \`npm install jsonwebtoken\`
2. Tambah JWT_SECRET di .env
3. Buat login controller dengan bcrypt verify
4. Tambah route POST /login
5. Test flow lengkap:
   - Register user → 201
   - Login dengan password benar → 200 + token
   - Login dengan password salah → 401
   - Login dengan email tidak ada → 401

**Target:** Login endpoint yang aman dengan JWT token.`,
  tantangan: 'Tambah "logout" endpoint — blacklist token (untuk production).',
  subTugas: [
    'Install jsonwebtoken',
    'Buat login controller',
    'Verify password dengan bcrypt',
    'Generate JWT token',
    'Test login flow lengkap',
  ],
  referensi: [
    { judul: 'jsonwebtoken npm', url: 'https://www.npmjs.com/package/jsonwebtoken' },
    { judul: 'JWT.io', url: 'https://jwt.io/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api
npm install jsonwebtoken

# Update user controller dengan login
cat >> controllers/userController.js << 'EOF'

const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "rahasia-dev";

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "email & password wajib" });
    
    const user = getUserByEmail(email);
    if (!user) return res.status(401).json({ error: "Email atau password salah" });
    
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: "Email atau password salah" });
    
    const token = jwt.sign(
      { userId: user.id, email: user.email, nama: user.nama },
      SECRET,
      { expiresIn: "1h" }
    );
    
    res.json({ token, user: { id: user.id, nama: user.nama, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
EOF

# Update routes
cat > routes/users.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/userController");
router.post("/register", c.register);
router.post("/login", c.login);
module.exports = router;
EOF

# Tambah JWT_SECRET ke .env
echo "JWT_SECRET=rahasia-super" >> .env

node index.js
# Test register dulu, lalu login:
# curl -X POST http://localhost:3000/api/users/register -H "Content-Type: application/json" -d '{"nama":"Test","email":"test@test.com","password":"secret123"}'
# curl -X POST http://localhost:3000/api/users/login -H "Content-Type: application/json" -d '{"email":"test@test.com","password":"secret123"}'`,
    title: 'User Auth API: Login',
    note: 'Implement login endpoint dengan JWT token.',
    steps: [
      'Install jsonwebtoken.',
      'Tambah JWT_SECRET ke .env.',
      'Buat login controller dengan bcrypt verify.',
      'Tambah route POST /login.',
      'Test register → login → dapat token.',
    ],
    checklist: [
      'POST /api/users/login berhasil',
      'Password diverifikasi dengan bcrypt',
      'JWT token dihasilkan',
      'Password salah → 401',
      'Email tidak ada → 401',
    ],
  },
}),

/* ---------- HARI 121 ---------- */
CQ_DAY({
  hari: 121,
  judul: 'User Auth API: Protected Routes',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Middleware auth: hanya user login yang bisa akses.',
  teori: `
## Protected Routes — Butuh Login

Middleware auth untuk protect routes — hanya user dengan JWT valid yang bisa akses.

### Auth middleware

\`\`\`javascript
// middleware/auth.js
const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "rahasia";

exports.auth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token tidak ada atau format salah" });
  }
  
  const token = authHeader.split(" ")[1];
  
  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;  // { userId, email, nama }
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tidak valid atau expired" });
  }
};
\`\`\`

### Pakai di routes

\`\`\`javascript
const { auth } = require("../middleware/auth");

// Protected routes — butuh login
router.get("/profile", auth, controller.getProfile);
router.get("/me", auth, controller.getMe);
router.put("/me", auth, controller.updateMe);
router.delete("/me", auth, controller.deleteMe);

// Public routes — tidak perlu login
router.post("/register", controller.register);
router.post("/login", controller.login);
\`\`\`

### Profile endpoint

\`\`\`javascript
exports.getProfile = async (req, res) => {
  const user = getUserById(req.user.userId);
  if (!user) return res.status(404).json({ error: "User tidak ditemukan" });
  
  res.json({
    data: { id: user.id, nama: user.nama, email: user.email },
    message: "Profile berhasil diambil"
  });
};
\`\`\`

### Test flow

1. Login → dapat token
2. GET /api/users/profile dengan token → 200
3. GET /api/users/profile tanpa token → 401
4. GET /api/users/profile dengan token invalid → 401

\`\`\`bash
# Dengan token
curl http://localhost:3000/api/users/profile \\
  -H "Authorization: Bearer YOUR_TOKEN"

# Tanpa token
curl http://localhost:3000/api/users/profile
\`\`\`

> **Protected routes** adalah kunci security — jangan biarkan data sensitif terbuka!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// middleware/auth.js
const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "rahasia-dev";

exports.auth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token tidak ada" });
  }
  const token = authHeader.split(" ")[1];
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tidak valid" });
  }
};

// routes/users.js
const { auth } = require("../middleware/auth");

router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/profile", auth, controller.getProfile);
router.get("/me", auth, controller.getMe);

// controllers/userController.js
exports.getProfile = async (req, res) => {
  const user = getUserById(req.user.userId);
  if (!user) return res.status(404).json({ error: "User tidak ditemukan" });
  res.json({ data: { id: user.id, nama: user.nama, email: user.email } });
};

exports.getMe = async (req, res) => {
  res.json({ user: req.user });
};`,
      penjelasan: 'Auth middleware dan protected routes untuk user profile.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Buat middleware/auth.js
2. Tambah protected routes: GET /profile, GET /me
3. Test: akses tanpa token → 401
4. Test: akses dengan token valid → 200
5. Test: akses dengan token invalid → 401
6. Test: akses dengan token expired → 401

**Target:** Protected routes yang hanya bisa diakses user login.`,
  tantangan: 'Buat "admin middleware" — hanya user dengan role=admin yang bisa akses.',
  subTugas: [
    'Buat auth middleware',
    'Verifikasi JWT token',
    'Protect routes dengan middleware',
    'Extract user data dari token',
    'Test semua auth cases',
  ],
  referensi: [
    { judul: 'Express — Middleware', url: 'https://expressjs.com/en/guide/using-middleware.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Buat auth middleware
mkdir -p middleware
cat > middleware/auth.js << 'EOF'
const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "rahasia-dev";

exports.auth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token tidak ada" });
  }
  const token = authHeader.split(" ")[1];
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tidak valid" });
  }
};
EOF

# Update user controller dengan profile
cat >> controllers/userController.js << 'EOF'

const { getUserById } = require("../models/userModel");

exports.getProfile = async (req, res) => {
  const user = getUserById(req.user.userId);
  if (!user) return res.status(404).json({ error: "User tidak ditemukan" });
  res.json({ data: { id: user.id, nama: user.nama, email: user.email } });
};
EOF

# Update routes dengan protected routes
cat > routes/users.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/userController");
const { auth } = require("../middleware/auth");

router.post("/register", c.register);
router.post("/login", c.login);
router.get("/profile", auth, c.getProfile);
router.get("/me", auth, (req, res) => res.json({ user: req.user }));
module.exports = router;
EOF

node index.js
# Test: login dulu untuk dapat token, lalu:
# curl http://localhost:3000/api/users/profile -H "Authorization: Bearer YOUR_TOKEN"
# curl http://localhost:3000/api/users/profile (tanpa token → 401)`,
    title: 'User Auth API: Protected Routes',
    note: 'Buat auth middleware dan protect routes dengan JWT.',
    steps: [
      'Buat middleware/auth.js.',
      'Tambah protected routes ke users.js.',
      'Test akses tanpa token → 401.',
      'Test akses dengan token → 200.',
      'Test token invalid → 401.',
    ],
    checklist: [
      'Auth middleware memverifikasi JWT',
      'Protected route butuh token',
      'Tanpa token → 401',
      'Token invalid → 401',
      'Token valid → 200 dengan user data',
    ],
  },
}),

/* ---------- HARI 122 ---------- */
CQ_DAY({
  hari: 122,
  judul: 'Blog API: Posts CRUD',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Blog API: CRUD posts dengan relasi ke author.',
  teori: `
## Blog API — Posts dengan Author

Bangun blog API dengan posts yang terhubung ke author (user).

### Data model

\`\`\`javascript
// Post
{
  id: 1,
  judul: "Belajar React",
  isi: "React adalah library...",
  slug: "belajar-react",
  authorId: 1,          // relasi ke user
  tags: ["react", "frontend"],
  published: true,
  dibuat: "2026-10-18T10:00:00Z",
  diubah: "2026-10-18T10:00:00Z"
}
\`\`\`

### Posts endpoints

\`\`\`
GET    /api/posts              → list posts
GET    /api/posts/:id          → detail post
GET    /api/posts/:id/author   → author post
POST   /api/posts              → create post (auth required)
PUT    /api/posts/:id          → update post (author only)
DELETE /api/posts/:id          → delete post (author only)
\`\`\`

### Posts controller

\`\`\`javascript
const { getAllPosts, getPostById, createPost, updatePost, deletePost } = require("../models/postModel");
const { getUserById } = require("../models/userModel");

exports.getAllPosts = (req, res) => {
  const { published, authorId, tag } = req.query;
  let posts = getAllPosts();
  
  if (published !== undefined) posts = posts.filter(p => p.published === (published === "true"));
  if (authorId) posts = posts.filter(p => p.authorId === Number(authorId));
  if (tag) posts = posts.filter(p => p.tags.includes(tag));
  
  res.json({ data: posts, total: posts.length });
};

exports.getPostById = (req, res) => {
  const post = getPostById(Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post tidak ditemukan" });
  res.json({ data: post });
};

exports.getPostAuthor = (req, res) => {
  const post = getPostById(Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post tidak ditemukan" });
  const author = getUserById(post.authorId);
  res.json({ data: { post: post.judul, author: author ? { id: author.id, nama: author.nama } : null } });
};

exports.createPost = async (req, res) => {
  const { judul, isi, tags } = req.body;
  if (!judul || !isi) return res.status(400).json({ error: "judul dan isi wajib" });
  
  const post = createPost({
    judul, isi, tags: tags || [],
    authorId: req.user.userId,  // dari JWT!
    slug: judul.toLowerCase().replace(/\\s+/g, "-"),
    published: false
  });
  
  res.status(201).json({ data: post });
};
\`\`\`

### Routes

\`\`\`javascript
const { auth } = require("../middleware/auth");

router.get("/", controller.getAllPosts);
router.get("/:id", controller.getPostById);
router.get("/:id/author", controller.getPostAuthor);
router.post("/", auth, controller.createPost);  // butuh login!
router.put("/:id", auth, controller.updatePost);
router.delete("/:id", auth, controller.deletePost);
\`\`\`

> **Blog API** adalah contoh nyata relasi antar resource — author → posts.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// models/postModel.js
const posts = [
  { id: 1, judul: "Belajar React", isi: "React adalah library...", authorId: 1, tags: ["react"], published: true },
  { id: 2, judul: "Node.js Basics", isi: "Node.js adalah runtime...", authorId: 1, tags: ["nodejs"], published: true },
  { id: 3, judul: "CSS Grid", isi: "CSS Grid untuk layout...", authorId: 2, tags: ["css"], published: false },
];
let nextId = 4;

function getAllPosts() { return posts; }
function getPostById(id) { return posts.find(p => p.id === id); }
function createPost(data) { const p = { id: nextId++, ...data, dibuat: new Date().toISOString() }; posts.push(p); return p; }
function updatePost(id, data) { const p = posts.find(p => p.id === id); if (!p) return null; Object.assign(p, data); return p; }
function deletePost(id) { const i = posts.findIndex(p => p.id === id); if (i === -1) return false; posts.splice(i, 1); return true; }
module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };`,
      penjelasan: 'Post model dengan relasi authorId.'
    },
    {
      bahasa: 'javascript',
      kode: `// controllers/postController.js
const { getAllPosts, getPostById, createPost, updatePost, deletePost } = require("../models/postModel");
const { getUserById } = require("../models/userModel");

exports.getAllPosts = (req, res) => {
  const { published, authorId, tag } = req.query;
  let posts = getAllPosts();
  if (published !== undefined) posts = posts.filter(p => p.published === (published === "true"));
  if (authorId) posts = posts.filter(p => p.authorId === Number(authorId));
  if (tag) posts = posts.filter(p => p.tags.includes(tag));
  res.json({ data: posts, total: posts.length });
};

exports.getPostById = (req, res) => {
  const post = getPostById(Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post tidak ditemukan" });
  res.json({ data: post });
};

exports.getPostAuthor = (req, res) => {
  const post = getPostById(Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post tidak ditemukan" });
  const author = getUserById(post.authorId);
  res.json({ data: { post: post.judul, author: author ? { nama: author.nama } : null } });
};

exports.createPost = async (req, res) => {
  const { judul, isi, tags } = req.body;
  if (!judul || !isi) return res.status(400).json({ error: "judul dan isi wajib" });
  const post = createPost({
    judul, isi, tags: tags || [], authorId: req.user.userId,
    slug: judul.toLowerCase().replace(/\\s+/g, "-"), published: false
  });
  res.status(201).json({ data: post });
};

// routes/posts.js
const { auth } = require("../middleware/auth");
router.get("/", controller.getAllPosts);
router.get("/:id", controller.getPostById);
router.get("/:id/author", controller.getPostAuthor);
router.post("/", auth, controller.createPost);
router.put("/:id", auth, controller.updatePost);
router.delete("/:id", auth, controller.deletePost);`,
      penjelasan: 'Blog posts controller dengan author relation dan auth.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat models/postModel.js dengan mock data
2. Buat controllers/postController.js
3. Buat routes/posts.js dengan auth untuk write ops
4. Test GET /api/posts — list semua posts
5. Test GET /api/posts?published=true — filter
6. Test GET /api/posts/:id/author — relasi author
7. Test POST /api/posts dengan token → 201

**Target:** Blog API dengan posts CRUD dan author relation.`,
  tantangan: 'Tambah "my posts" — GET /api/posts/my untuk posts milik user login.',
  subTugas: [
    'Buat post model dengan authorId',
    'Buat posts controller',
    'Filter by published/author/tag',
    'Auth untuk create/update/delete',
    'Test relasi author',
  ],
  referensi: [
    { judul: 'Express — Router', url: 'https://expressjs.com/en/guide/routing.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Buat post model
cat > models/postModel.js << 'EOF'
const posts = [
  { id: 1, judul: "Belajar React", isi: "React adalah library...", authorId: 1, tags: ["react"], published: true },
  { id: 2, judul: "Node.js Basics", isi: "Node.js adalah runtime...", authorId: 1, tags: ["nodejs"], published: true },
];
let nextId = 3;
function getAllPosts() { return posts; }
function getPostById(id) { return posts.find(p => p.id === id); }
function createPost(d) { const p = { id: nextId++, ...d, dibuat: new Date().toISOString() }; posts.push(p); return p; }
function updatePost(id, d) { const p = posts.find(p => p.id === id); if (!p) return null; Object.assign(p, d); return p; }
function deletePost(id) { const i = posts.findIndex(p => p.id === id); if (i === -1) return false; posts.splice(i, 1); return true; }
module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };
EOF

# Buat post controller
cat > controllers/postController.js << 'EOF'
const { getAllPosts, getPostById, createPost, updatePost, deletePost } = require("../models/postModel");
const { getUserById } = require("../models/userModel");

exports.getAllPosts = (req, res) => {
  const { published, authorId, tag } = req.query;
  let posts = getAllPosts();
  if (published !== undefined) posts = posts.filter(p => p.published === (published === "true"));
  if (authorId) posts = posts.filter(p => p.authorId === Number(authorId));
  if (tag) posts = posts.filter(p => p.tags.includes(tag));
  res.json({ data: posts });
};

exports.getPostById = (req, res) => {
  const post = getPostById(Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post tidak ditemukan" });
  res.json({ data: post });
};

exports.getPostAuthor = (req, res) => {
  const post = getPostById(Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post tidak ditemukan" });
  const author = getUserById(post.authorId);
  res.json({ data: { post: post.judul, author: author?.nama } });
};

exports.createPost = async (req, res) => {
  const { judul, isi, tags } = req.body;
  if (!judul || !isi) return res.status(400).json({ error: "judul & isi wajib" });
  const post = createPost({ judul, isi, tags: tags || [], authorId: req.user.userId, published: false });
  res.status(201).json({ data: post });
};
EOF

# Buat posts route
cat > routes/posts.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/postController");
const { auth } = require("../middleware/auth");
router.get("/", c.getAllPosts);
router.get("/:id", c.getPostById);
router.get("/:id/author", c.getPostAuthor);
router.post("/", auth, c.createPost);
module.exports = router;
EOF

# Update index.js
echo 'app.use("/api/posts", require("./routes/posts"));' >> index.js

node index.js
# Test: http://localhost:3000/api/posts
# Test: http://localhost:3000/api/posts?published=true
# Test: http://localhost:3000/api/posts/1/author`,
    title: 'Blog API: Posts CRUD',
    note: 'Buat Blog API dengan posts CRUD dan author relation.',
    steps: [
      'Buat postModel dengan mock data.',
      'Buat postController dengan CRUD + filters.',
      'Buat posts route dengan auth.',
      'Test GET endpoints dengan filters.',
      'Test POST dengan token.',
    ],
    checklist: [
      'GET /api/posts menampilkan posts',
      'Filter by published/author/tag berfungsi',
      'GET /api/posts/:id/author menampilkan author',
      'POST /api/posts butuh auth',
      'Post baru tersimpan dengan authorId',
    ],
  },
}),

/* ---------- HARI 123 ---------- */
CQ_DAY({
  hari: 123,
  judul: 'Blog API: Comments',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Comments API: nested resource /posts/:id/comments.',
  teori: `
## Comments — Nested Resource

Comments adalah nested resource dari posts — /posts/:id/comments.

### Data model

\`\`\`javascript
{
  id: 1,
  postId: 1,           // relasi ke post
  authorId: 2,         // relasi ke user
  isi: "Artikel yang bagus!",
  dibuat: "2026-10-18T11:00:00Z"
}
\`\`\`

### Nested routes

\`\`\`javascript
// routes/posts.js — nested comments
router.get("/:id/comments", controller.getPostComments);
router.post("/:id/comments", auth, controller.createComment);
router.delete("/:postId/comments/:commentId", auth, controller.deleteComment);

// Atau separate route file
// routes/comments.js
router.get("/posts/:postId/comments", controller.getPostComments);
router.post("/posts/:postId/comments", auth, controller.createComment);
\`\`\`

### Comments controller

\`\`\`javascript
const { getCommentsByPost, createComment, deleteComment } = require("../models/commentModel");

exports.getPostComments = (req, res) => {
  const postId = Number(req.params.id || req.params.postId);
  const comments = getCommentsByPost(postId);
  res.json({ data: comments, total: comments.length });
};

exports.createComment = async (req, res) => {
  const postId = Number(req.params.id || req.params.postId);
  const { isi } = req.body;
  
  if (!isi || isi.trim() === "") {
    return res.status(400).json({ error: "isi komentar wajib" });
  }
  
  const comment = createComment({
    postId,
    authorId: req.user.userId,
    isi: isi.trim()
  });
  
  res.status(201).json({ data: comment });
};

exports.deleteComment = async (req, res) => {
  const { postId, commentId } = req.params;
  const comment = getCommentById(Number(commentId));
  
  if (!comment) return res.status(404).json({ error: "Comment tidak ditemukan" });
  if (comment.authorId !== req.user.userId) {
    return res.status(403).json({ error: "Bukan komentar kamu" });
  }
  
  deleteComment(Number(commentId));
  res.status(204).send();
};
\`\`\`

### Comment model

\`\`\`javascript
const comments = [
  { id: 1, postId: 1, authorId: 2, isi: "Artikel yang bagus!", dibuat: "2026-10-18T11:00:00Z" },
  { id: 2, postId: 1, authorId: 1, isi: "Terima kasih!", dibuat: "2026-10-18T11:30:00Z" },
];
let nextId = 3;

function getCommentsByPost(postId) { return comments.filter(c => c.postId === postId); }
function getCommentById(id) { return comments.find(c => c.id === id); }
function createComment(data) { const c = { id: nextId++, ...data, dibuat: new Date().toISOString() }; comments.push(c); return c; }
function deleteComment(id) { const i = comments.findIndex(c => c.id === id); if (i === -1) return false; comments.splice(i, 1); return true; }
module.exports = { getCommentsByPost, getCommentById, createComment, deleteComment };
\`\`\`

> **Nested resources** adalah pola REST yang umum — comments di bawah posts.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// models/commentModel.js
const comments = [
  { id: 1, postId: 1, authorId: 2, isi: "Artikel yang bagus!", dibuat: "2026-10-18T11:00:00Z" },
];
let nextId = 2;

function getCommentsByPost(postId) { return comments.filter(c => c.postId === postId); }
function getCommentById(id) { return comments.find(c => c.id === id); }
function createComment(data) { const c = { id: nextId++, ...data, dibuat: new Date().toISOString() }; comments.push(c); return c; }
function deleteComment(id) { const i = comments.findIndex(c => c.id === id); if (i === -1) return false; comments.splice(i, 1); return true; }
module.exports = { getCommentsByPost, getCommentById, createComment, deleteComment };`,
      penjelasan: 'Comment model dengan nested relation ke posts.'
    },
    {
      bahasa: 'javascript',
      kode: `// controllers/commentController.js
const { getCommentsByPost, getCommentById, createComment, deleteComment } = require("../models/commentModel");

exports.getPostComments = (req, res) => {
  const postId = Number(req.params.id);
  const comments = getCommentsByPost(postId);
  res.json({ data: comments, total: comments.length });
};

exports.createComment = async (req, res) => {
  const postId = Number(req.params.id);
  const { isi } = req.body;
  if (!isi || isi.trim() === "") return res.status(400).json({ error: "isi wajib" });
  const comment = createComment({ postId, authorId: req.user.userId, isi: isi.trim() });
  res.status(201).json({ data: comment });
};

exports.deleteComment = async (req, res) => {
  const { commentId } = req.params;
  const comment = getCommentById(Number(commentId));
  if (!comment) return res.status(404).json({ error: "Comment tidak ditemukan" });
  if (comment.authorId !== req.user.userId) return res.status(403).json({ error: "Bukan komentar kamu" });
  deleteComment(Number(commentId));
  res.status(204).send();
};

// routes/posts.js — nested comments
router.get("/:id/comments", controller.getPostComments);
router.post("/:id/comments", auth, controller.createComment);
router.delete("/:id/comments/:commentId", auth, controller.deleteComment);`,
      penjelasan: 'Comments controller dengan nested routes dan ownership check.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Buat models/commentModel.js
2. Buat controllers/commentController.js
3. Tambah nested routes di posts.js
4. Test GET /api/posts/1/comments → list comments
5. Test POST /api/posts/1/comments dengan token → 201
6. Test DELETE comment milik sendiri → 204
7. Test DELETE comment orang lain → 403

**Target:** Comments API dengan nested resources dan ownership check.`,
  tantangan: 'Tambah "reply to comment" — comments bisa punya parentId.',
  subTugas: [
    'Buat comment model',
    'Buat comment controller',
    'Nested routes /posts/:id/comments',
    'Ownership check untuk delete',
    'Test semua comment operations',
  ],
  referensi: [
    { judul: 'REST — Nested resources', url: 'https://restfulapi.net/resource-nesting/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Buat comment model
cat > models/commentModel.js << 'EOF'
const comments = [
  { id: 1, postId: 1, authorId: 2, isi: "Artikel bagus!", dibuat: "2026-10-18T11:00:00Z" },
];
let nextId = 2;
function getCommentsByPost(postId) { return comments.filter(c => c.postId === postId); }
function getCommentById(id) { return comments.find(c => c.id === id); }
function createComment(d) { const c = { id: nextId++, ...d, dibuat: new Date().toISOString() }; comments.push(c); return c; }
function deleteComment(id) { const i = comments.findIndex(c => c.id === id); if (i === -1) return false; comments.splice(i, 1); return true; }
module.exports = { getCommentsByPost, getCommentById, createComment, deleteComment };
EOF

# Buat comment controller
cat > controllers/commentController.js << 'EOF'
const { getCommentsByPost, getCommentById, createComment, deleteComment } = require("../models/commentModel");

exports.getPostComments = (req, res) => {
  const comments = getCommentsByPost(Number(req.params.id));
  res.json({ data: comments });
};

exports.createComment = async (req, res) => {
  const { isi } = req.body;
  if (!isi?.trim()) return res.status(400).json({ error: "isi wajib" });
  const comment = createComment({ postId: Number(req.params.id), authorId: req.user.userId, isi: isi.trim() });
  res.status(201).json({ data: comment });
};

exports.deleteComment = async (req, res) => {
  const comment = getCommentById(Number(req.params.commentId));
  if (!comment) return res.status(404).json({ error: "Tidak ditemukan" });
  if (comment.authorId !== req.user.userId) return res.status(403).json({ error: "Bukan komentar kamu" });
  deleteComment(Number(req.params.commentId));
  res.status(204).send();
};
EOF

# Update posts route dengan comments
cat > routes/posts.js << 'EOF'
const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const commentController = require("../controllers/commentController");
const { auth } = require("../middleware/auth");

router.get("/", postController.getAllPosts);
router.get("/:id", postController.getPostById);
router.get("/:id/author", postController.getPostAuthor);
router.post("/", auth, postController.createPost);
router.put("/:id", auth, postController.updatePost);
router.delete("/:id", auth, postController.deletePost);

// Nested comments
router.get("/:id/comments", commentController.getPostComments);
router.post("/:id/comments", auth, commentController.createComment);
router.delete("/:id/comments/:commentId", auth, commentController.deleteComment);

module.exports = router;
EOF

node index.js
# Test: http://localhost:3000/api/posts/1/comments`,
    title: 'Blog API: Comments',
    note: 'Tambah comments sebagai nested resource di posts.',
    steps: [
      'Buat commentModel dengan mock data.',
      'Buat commentController dengan CRUD.',
      'Tambah nested routes di posts.js.',
      'Test GET /api/posts/:id/comments.',
      'Test POST comment dengan token.',
      'Test DELETE dengan ownership check.',
    ],
    checklist: [
      'GET /api/posts/:id/comments berfungsi',
      'POST comment butuh auth',
      'Comment tersimpan dengan postId & authorId',
      'DELETE hanya untuk pemilik comment',
      '403 untuk comment orang lain',
    ],
  },
}),

/* ---------- HARI 124 ---------- */
CQ_DAY({
  hari: 124,
  judul: 'Task Manager API I',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Task manager lanjutan: priorities, due dates, categories.',
  teori: `
## Task Manager API — Advanced Features

Upgrade Task API dengan features yang lebih kompleks.

### Enhanced data model

\`\`\`javascript
{
  id: 1,
  judul: "Belajar React",
  deskripsi: "Pahami hooks dan components",
  status: "in_progress",      // pending | in_progress | done | cancelled
  prioritas: "high",          // low | medium | high | urgent
  kategori: "belajar",        // belajar | kerja | pribadi
  dueDate: "2026-10-25",
  tags: ["react", "frontend"],
  subtasks: [                 // nested tasks!
    { id: 1, judul: "Pelajari useState", selesai: true },
    { id: 2, judul: "Pelajari useEffect", selesai: false },
  ],
  dibuat: "2026-10-18T10:00:00Z",
  diubah: "2026-10-18T10:00:00Z"
}
\`\`\`

### Advanced filtering

\`\`\`javascript
// GET /api/tasks?status=in_progress&prioritas=high&kategori=belajar&dueBefore=2026-10-31
exports.getAllTasks = (req, res) => {
  const { status, prioritas, kategori, dueBefore, dueAfter, tag } = req.query;
  let tasks = getAllTasks();
  
  if (status) tasks = tasks.filter(t => t.status === status);
  if (prioritas) tasks = tasks.filter(t => t.prioritas === prioritas);
  if (kategori) tasks = tasks.filter(t => t.kategori === kategori);
  if (dueBefore) tasks = tasks.filter(t => t.dueDate <= dueBefore);
  if (dueAfter) tasks = tasks.filter(t => t.dueDate >= dueAfter);
  if (tag) tasks = tasks.filter(t => t.tags.includes(tag));
  
  res.json({ data: tasks, total: tasks.length });
};
\`\`\`

### Subtasks

\`\`\`javascript
// POST /api/tasks/:id/subtasks
exports.addSubtask = (req, res) => {
  const task = getTaskById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  
  const subtask = { id: Date.now(), judul: req.body.judul, selesai: false };
  task.subtasks = task.subtasks || [];
  task.subtasks.push(subtask);
  task.diubah = new Date().toISOString();
  
  res.status(201).json({ data: subtask });
};

// PATCH /api/tasks/:id/subtasks/:subtaskId
exports.toggleSubtask = (req, res) => {
  const task = getTaskById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  
  const subtask = task.subtasks.find(s => s.id === Number(req.params.subtaskId));
  if (!subtask) return res.status(404).json({ error: "Subtask tidak ditemukan" });
  
  subtask.selesai = !subtask.selesai;
  res.json({ data: subtask });
};
\`\`\`

### Statistics endpoint

\`\`\`javascript
// GET /api/tasks/stats
exports.getStats = (req, res) => {
  const stats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === "pending").length,
    inProgress: tasks.filter(t => t.status === "in_progress").length,
    done: tasks.filter(t => t.status === "done").length,
    byPrioritas: {
      high: tasks.filter(t => t.prioritas === "high").length,
      medium: tasks.filter(t => t.prioritas === "medium").length,
      low: tasks.filter(t => t.prioritas === "low").length,
    }
  };
  res.json({ data: stats });
};
\`\`\`

> **Task Manager** adalah contoh API yang kompleks — banyak filtering, nested resources, statistics.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// controllers/taskController.js — advanced
const { getAllTasks, getTaskById, createTask, updateTask, deleteTask, tasks } = require("../models/taskModel");

exports.getAllTasks = (req, res) => {
  const { status, prioritas, kategori, dueBefore, dueAfter, tag, search, sort, order } = req.query;
  let filtered = [...tasks];
  
  // Multiple filters
  if (status) filtered = filtered.filter(t => t.status === status);
  if (prioritas) filtered = filtered.filter(t => t.prioritas === prioritas);
  if (kategori) filtered = filtered.filter(t => t.kategori === kategori);
  if (dueBefore) filtered = filtered.filter(t => t.dueDate <= dueBefore);
  if (dueAfter) filtered = filtered.filter(t => t.dueDate >= dueAfter);
  if (tag) filtered = filtered.filter(t => t.tags.includes(tag));
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(t => t.judul.toLowerCase().includes(q) || t.deskripsi?.toLowerCase().includes(q));
  }
  
  // Sort
  if (sort) {
    filtered.sort((a, b) => {
      const aVal = a[sort] || "";
      const bVal = b[sort] || "";
      return order === "desc" ? String(bVal).localeCompare(String(aVal)) : String(aVal).localeCompare(String(bVal));
    });
  }
  
  res.json({ data: filtered, total: filtered.length });
};

exports.getStats = (req, res) => {
  const stats = {
    total: tasks.length,
    byStatus: {
      pending: tasks.filter(t => t.status === "pending").length,
      in_progress: tasks.filter(t => t.status === "in_progress").length,
      done: tasks.filter(t => t.status === "done").length,
    },
    byPrioritas: {
      high: tasks.filter(t => t.prioritas === "high").length,
      medium: tasks.filter(t => t.prioritas === "medium").length,
      low: tasks.filter(t => t.prioritas === "low").length,
    }
  };
  res.json({ data: stats });
};

exports.addSubtask = (req, res) => {
  const task = getTaskById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  const subtask = { id: Date.now(), judul: req.body.judul, selesai: false };
  task.subtasks = task.subtasks || [];
  task.subtasks.push(subtask);
  res.status(201).json({ data: subtask });
};

exports.toggleSubtask = (req, res) => {
  const task = getTaskById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  const subtask = task.subtasks?.find(s => s.id === Number(req.params.subtaskId));
  if (!subtask) return res.status(404).json({ error: "Subtask tidak ditemukan" });
  subtask.selesai = !subtask.selesai;
  res.json({ data: subtask });
};

// routes/tasks.js
router.get("/stats", controller.getStats);  // sebelum /:id!
router.get("/", controller.getAllTasks);
router.get("/:id", controller.getTaskById);
router.post("/", controller.createTask);
router.put("/:id", controller.updateTask);
router.delete("/:id", controller.deleteTask);
router.post("/:id/subtasks", controller.addSubtask);
router.patch("/:id/subtasks/:subtaskId", controller.toggleSubtask);`,
      penjelasan: 'Task Manager API advanced: filtering, subtasks, statistics.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Update task model dengan enhanced fields
2. Update controller dengan advanced filtering
3. Tambah stats endpoint
4. Tambah subtasks endpoints
5. Test filtering: ?status=in_progress&prioritas=high
6. Test stats: GET /api/tasks/stats
7. Test subtasks: POST /api/tasks/1/subtasks

**Target:** Task Manager API dengan features lengkap.`,
  tantangan: 'Tambah "overdue tasks" — tasks dengan dueDate < today dan status != done.',
  subTugas: [
    'Enhanced data model',
    'Advanced filtering',
    'Stats endpoint',
    'Subtasks nested resource',
    'Test semua features',
  ],
  referensi: [
    { judul: 'Express — Query params', url: 'https://expressjs.com/en/api.html#req.query' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Update task model dengan enhanced fields
cat > models/taskModel.js << 'EOF'
const tasks = [
  { id: 1, judul: "Belajar React", status: "in_progress", prioritas: "high", kategori: "belajar", dueDate: "2026-10-25", tags: ["react"], subtasks: [] },
  { id: 2, judul: "Setup DB", status: "pending", prioritas: "medium", kategori: "kerja", dueDate: "2026-10-20", tags: ["mongodb"], subtasks: [] },
  { id: 3, judul: "Deploy", status: "done", prioritas: "low", kategori: "kerja", dueDate: "2026-10-22", tags: ["devops"], subtasks: [] },
];
let nextId = 4;
function getAllTasks() { return tasks; }
function getTaskById(id) { return tasks.find(t => t.id === id); }
function createTask(d) { const t = { id: nextId++, ...d, dibuat: new Date().toISOString() }; tasks.push(t); return t; }
function updateTask(id, d) { const t = tasks.find(t => t.id === id); if (!t) return null; Object.assign(t, d); return t; }
function deleteTask(id) { const i = tasks.findIndex(t => t.id === id); if (i === -1) return false; tasks.splice(i, 1); return true; }
module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask, tasks };
EOF

# Update controller dengan stats & subtasks
cat > controllers/taskController.js << 'EOF'
const { getAllTasks, getTaskById, createTask, updateTask, deleteTask, tasks } = require("../models/taskModel");

exports.getAllTasks = (req, res) => {
  const { status, prioritas, kategori, dueBefore, dueAfter, tag, search } = req.query;
  let f = [...tasks];
  if (status) f = f.filter(t => t.status === status);
  if (prioritas) f = f.filter(t => t.prioritas === prioritas);
  if (kategori) f = f.filter(t => t.kategori === kategori);
  if (dueBefore) f = f.filter(t => t.dueDate <= dueBefore);
  if (dueAfter) f = f.filter(t => t.dueDate >= dueAfter);
  if (tag) f = f.filter(t => t.tags.includes(tag));
  if (search) { const q = search.toLowerCase(); f = f.filter(t => t.judul.toLowerCase().includes(q)); }
  res.json({ data: f, total: f.length });
};

exports.getStats = (req, res) => {
  res.json({ data: {
    total: tasks.length,
    byStatus: { pending: tasks.filter(t => t.status === "pending").length, in_progress: tasks.filter(t => t.status === "in_progress").length, done: tasks.filter(t => t.status === "done").length },
    byPrioritas: { high: tasks.filter(t => t.prioritas === "high").length, medium: tasks.filter(t => t.prioritas === "medium").length, low: tasks.filter(t => t.prioritas === "low").length }
  }});
};

exports.getTaskById = (req, res) => {
  const t = getTaskById(Number(req.params.id));
  if (!t) return res.status(404).json({ error: "Tidak ditemukan" });
  res.json({ data: t });
};

exports.createTask = (req, res) => {
  if (!req.body.judul) return res.status(400).json({ error: "judul wajib" });
  res.status(201).json({ data: createTask(req.body) });
};

exports.updateTask = (req, res) => {
  const t = updateTask(Number(req.params.id), req.body);
  if (!t) return res.status(404).json({ error: "Tidak ditemukan" });
  res.json({ data: t });
};

exports.deleteTask = (req, res) => {
  if (!deleteTask(Number(req.params.id))) return res.status(404).json({ error: "Tidak ditemukan" });
  res.status(204).send();
};

exports.addSubtask = (req, res) => {
  const task = getTaskById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  const subtask = { id: Date.now(), judul: req.body.judul, selesai: false };
  task.subtasks = task.subtasks || [];
  task.subtasks.push(subtask);
  res.status(201).json({ data: subtask });
};

exports.toggleSubtask = (req, res) => {
  const task = getTaskById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  const subtask = task.subtasks?.find(s => s.id === Number(req.params.subtaskId));
  if (!subtask) return res.status(404).json({ error: "Subtask tidak ditemukan" });
  subtask.selesai = !subtask.selesai;
  res.json({ data: subtask });
};
EOF

# Update routes
cat > routes/tasks.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/taskController");
router.get("/stats", c.getStats);
router.get("/", c.getAllTasks);
router.get("/:id", c.getTaskById);
router.post("/", c.createTask);
router.put("/:id", c.updateTask);
router.delete("/:id", c.deleteTask);
router.post("/:id/subtasks", c.addSubtask);
router.patch("/:id/subtasks/:subtaskId", c.toggleSubtask);
module.exports = router;
EOF

node index.js
# Test: http://localhost:3000/api/tasks/stats
# Test: http://localhost:3000/api/tasks?status=in_progress&prioritas=high
# Test: http://localhost:3000/api/tasks?dueBefore=2026-10-31`,
    title: 'Task Manager API I',
    note: 'Task Manager API dengan advanced features: filtering, subtasks, stats.',
    steps: [
      'Update task model dengan enhanced fields.',
      'Update controller dengan advanced filtering.',
      'Tambah stats endpoint.',
      'Tambah subtasks endpoints.',
      'Test semua features.',
    ],
    checklist: [
      'GET /api/tasks/stats menampilkan statistik',
      'Filtering by status/prioritas/kategori berfungsi',
      'Filtering by dueDate berfungsi',
      'Subtasks bisa ditambah dan di-toggle',
      'Search berfungsi',
    ],
  },
}),

/* ---------- HARI 125 ---------- */
CQ_DAY({
  hari: 125,
  judul: 'Task Manager API II',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Task manager: statistics endpoint & search.',
  teori: `
## Task Manager API — Statistics & Search

Kemarin advanced features. Hari ini: statistics endpoint dan search yang lebih baik.

### Statistics endpoint lengkap

\`\`\`javascript
exports.getStats = (req, res) => {
  const now = new Date();
  const today = now.toISOString().split("T")[0];
  
  const stats = {
    total: tasks.length,
    byStatus: {
      pending: tasks.filter(t => t.status === "pending").length,
      in_progress: tasks.filter(t => t.status === "in_progress").length,
      done: tasks.filter(t => t.status === "done").length,
      cancelled: tasks.filter(t => t.status === "cancelled").length,
    },
    byPrioritas: {
      high: tasks.filter(t => t.prioritas === "high").length,
      medium: tasks.filter(t => t.prioritas === "medium").length,
      low: tasks.filter(t => t.prioritas === "low").length,
      urgent: tasks.filter(t => t.prioritas === "urgent").length,
    },
    byKategori: {
      belajar: tasks.filter(t => t.kategori === "belajar").length,
      kerja: tasks.filter(t => t.kategori === "kerja").length,
      pribadi: tasks.filter(t => t.kategori === "pribadi").length,
    },
    overdue: tasks.filter(t => t.dueDate < today && t.status !== "done").length,
    dueToday: tasks.filter(t => t.dueDate === today).length,
    completionRate: tasks.length > 0 
      ? Math.round((tasks.filter(t => t.status === "done").length / tasks.length) * 100) 
      : 0,
  };
  
  res.json({ data: stats });
};
\`\`\`

### Search yang lebih baik

\`\`\`javascript
// Full-text search sederhana
exports.searchTasks = (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: "Parameter q wajib" });
  
  const query = q.toLowerCase();
  const results = tasks.filter(t => 
    t.judul.toLowerCase().includes(query) ||
    t.deskripsi?.toLowerCase().includes(query) ||
    t.tags?.some(tag => tag.toLowerCase().includes(query))
  );
  
  res.json({ data: results, total: results.length, query: q });
};
\`\`\`

### Dashboard endpoint

\`\`\`javascript
// GET /api/tasks/dashboard — data untuk dashboard
exports.getDashboard = (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  
  res.json({
    data: {
      todayTasks: tasks.filter(t => t.dueDate === today),
      overdueTasks: tasks.filter(t => t.dueDate < today && t.status !== "done"),
      upcomingTasks: tasks.filter(t => t.dueDate > today && t.status !== "done").slice(0, 5),
      recentCompleted: tasks.filter(t => t.status === "done").slice(-5),
      stats: { /* ... */ }
    }
  });
};
\`\`\`

> **Statistics & dashboard** membuat API lebih berguna — data insight, bukan cuma CRUD.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// controllers/taskController.js — statistics & search
exports.getStats = (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  
  res.json({
    data: {
      total: tasks.length,
      byStatus: {
        pending: tasks.filter(t => t.status === "pending").length,
        in_progress: tasks.filter(t => t.status === "in_progress").length,
        done: tasks.filter(t => t.status === "done").length,
      },
      byPrioritas: {
        high: tasks.filter(t => t.prioritas === "high").length,
        medium: tasks.filter(t => t.prioritas === "medium").length,
        low: tasks.filter(t => t.prioritas === "low").length,
      },
      overdue: tasks.filter(t => t.dueDate < today && t.status !== "done").length,
      dueToday: tasks.filter(t => t.dueDate === today).length,
      completionRate: tasks.length > 0 
        ? Math.round((tasks.filter(t => t.status === "done").length / tasks.length) * 100) 
        : 0,
    }
  });
};

exports.searchTasks = (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: "Parameter q wajib" });
  const query = q.toLowerCase();
  const results = tasks.filter(t => 
    t.judul.toLowerCase().includes(query) ||
    t.deskripsi?.toLowerCase().includes(query) ||
    t.tags?.some(tag => tag.toLowerCase().includes(query))
  );
  res.json({ data: results, total: results.length, query: q });
};

exports.getDashboard = (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  res.json({
    data: {
      todayTasks: tasks.filter(t => t.dueDate === today),
      overdueTasks: tasks.filter(t => t.dueDate < today && t.status !== "done"),
      upcomingTasks: tasks.filter(t => t.dueDate > today && t.status !== "done").slice(0, 5),
      stats: {
        total: tasks.length,
        done: tasks.filter(t => t.status === "done").length,
        pending: tasks.filter(t => t.status === "pending").length,
      }
    }
  });
};

// routes/tasks.js
router.get("/stats", controller.getStats);
router.get("/search", controller.searchTasks);
router.get("/dashboard", controller.getDashboard);`,
      penjelasan: 'Statistics, search, dan dashboard endpoints untuk Task API.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Update stats endpoint dengan lebih banyak metrics
2. Buat search endpoint dengan full-text search
3. Buat dashboard endpoint
4. Test: GET /api/tasks/stats
5. Test: GET /api/tasks/search?q=react
6. Test: GET /api/tasks/dashboard

**Target:** Task API dengan statistics dan search yang powerful.`,
  tantangan: 'Buat "weekly report" — tasks completed per week.',
  subTugas: [
    'Enhanced statistics endpoint',
    'Full-text search',
    'Dashboard endpoint',
    'Overdue/due today detection',
    'Completion rate calculation',
  ],
  referensi: [
    { judul: 'Express — Query params', url: 'https://expressjs.com/en/api.html#req.query' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Update controller dengan stats, search, dashboard
cat >> controllers/taskController.js << 'EOF'

exports.getStats = (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  res.json({ data: {
    total: tasks.length,
    byStatus: { pending: tasks.filter(t => t.status === "pending").length, in_progress: tasks.filter(t => t.status === "in_progress").length, done: tasks.filter(t => t.status === "done").length },
    byPrioritas: { high: tasks.filter(t => t.prioritas === "high").length, medium: tasks.filter(t => t.prioritas === "medium").length, low: tasks.filter(t => t.prioritas === "low").length },
    overdue: tasks.filter(t => t.dueDate < today && t.status !== "done").length,
    dueToday: tasks.filter(t => t.dueDate === today).length,
    completionRate: tasks.length > 0 ? Math.round((tasks.filter(t => t.status === "done").length / tasks.length) * 100) : 0,
  }});
};

exports.searchTasks = (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: "Parameter q wajib" });
  const query = q.toLowerCase();
  const results = tasks.filter(t => 
    t.judul.toLowerCase().includes(query) ||
    t.deskripsi?.toLowerCase().includes(query) ||
    t.tags?.some(tag => tag.toLowerCase().includes(query))
  );
  res.json({ data: results, total: results.length, query: q });
};

exports.getDashboard = (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  res.json({ data: {
    todayTasks: tasks.filter(t => t.dueDate === today),
    overdueTasks: tasks.filter(t => t.dueDate < today && t.status !== "done"),
    upcomingTasks: tasks.filter(t => t.dueDate > today && t.status !== "done").slice(0, 5),
    stats: { total: tasks.length, done: tasks.filter(t => t.status === "done").length }
  }});
};
EOF

# Update routes
cat > routes/tasks.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/taskController");
router.get("/stats", c.getStats);
router.get("/search", c.searchTasks);
router.get("/dashboard", c.getDashboard);
router.get("/", c.getAllTasks);
router.get("/:id", c.getTaskById);
router.post("/", c.createTask);
router.put("/:id", c.updateTask);
router.delete("/:id", c.deleteTask);
module.exports = router;
EOF

node index.js
# Test: http://localhost:3000/api/tasks/stats
# Test: http://localhost:3000/api/tasks/search?q=react
# Test: http://localhost:3000/api/tasks/dashboard`,
    title: 'Task Manager API II',
    note: 'Tambah statistics, search, dan dashboard endpoints.',
    steps: [
      'Update controller dengan stats/search/dashboard.',
      'Update routes dengan endpoint baru.',
      'Test stats endpoint.',
      'Test search endpoint.',
      'Test dashboard endpoint.',
    ],
    checklist: [
      'GET /api/tasks/stats menampilkan statistik lengkap',
      'GET /api/tasks/search?q=... berfungsi',
      'GET /api/tasks/dashboard menampilkan data',
      'Overdue tasks terdeteksi',
      'Completion rate dihitung',
    ],
  },
}),

/* ---------- HARI 126 ---------- */
CQ_DAY({
  hari: 126,
  judul: 'API Validation & Error Handling',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Validasi input (express-validator/joi) + error handler middleware.',
  teori: `
## Validation & Error Handling — API yang Robust

API yang baik memvalidasi input dan handle errors dengan baik.

### express-validator

\`\`\`bash
npm install express-validator
\`\`\`

\`\`\`javascript
const { body, validationResult } = require("express-validator");

// Validasi middleware
const validateTask = [
  body("judul").notEmpty().withMessage("judul wajib diisi"),
  body("status").optional().isIn(["pending", "in_progress", "done"]),
  body("prioritas").optional().isIn(["low", "medium", "high"]),
  body("dueDate").optional().isISO8601().withMessage("dueDate harus format tanggal"),
];

// Pakai di route
router.post("/", validateTask, controller.createTask);

// Di controller — cek errors
exports.createTask = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Lanjut create...
};
\`\`\`

### Custom validation

\`\`\`javascript
// utils/validators.js
exports.validateEmail = (email) => {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
};

exports.validatePassword = (password) => {
  return password.length >= 6 && /[A-Z]/.test(password) && /[0-9]/.test(password);
};

// Pakai di controller
if (!validateEmail(email)) {
  return res.status(400).json({ error: "Email tidak valid" });
}
if (!validatePassword(password)) {
  return res.status(400).json({ error: "Password harus 6+ karakter, ada huruf besar & angka" });
}
\`\`\`

### Error handling middleware

\`\`\`javascript
// middleware/errorHandler.js
exports.errorHandler = (err, req, res, next) => {
  console.error("Error:", err);
  
  // Handle specific error types
  if (err.name === "ValidationError") {
    return res.status(400).json({ error: err.message });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ error: "ID tidak valid" });
  }
  if (err.code === 11000) {  // MongoDB duplicate key
    return res.status(409).json({ error: "Data sudah ada" });
  }
  
  // Default error
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack })
  });
};

// Pakai di index.js — PALING AKHIR!
app.use(errorHandler);
\`\`\`

### Async error handling

\`\`\`javascript
// Express 4 tidak catch async errors otomatis!
// Solusi: wrap async functions
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Pakai
router.post("/", validateTask, asyncHandler(controller.createTask));
\`\`\`

> **Validation & error handling** membuat API production-ready — jangan skip!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// middleware/validators.js
const { body, validationResult } = require("express-validator");

exports.validateTask = [
  body("judul").notEmpty().withMessage("judul wajib diisi"),
  body("status").optional().isIn(["pending", "in_progress", "done", "cancelled"]),
  body("prioritas").optional().isIn(["low", "medium", "high", "urgent"]),
  body("dueDate").optional().isISO8601().withMessage("dueDate harus format ISO"),
  body("tags").optional().isArray(),
];

exports.validateUser = [
  body("nama").notEmpty().withMessage("nama wajib"),
  body("email").isEmail().withMessage("email tidak valid"),
  body("password").isLength({ min: 6 }).withMessage("password min 6 karakter"),
];

// middleware/errorHandler.js
exports.errorHandler = (err, req, res, next) => {
  console.error("Error:", err);
  
  if (err.name === "ValidationError") {
    return res.status(400).json({ error: err.message });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: "Data sudah ada" });
  }
  
  res.status(err.status || 500).json({
    error: err.message || "Internal server error"
  });
};

// utils/asyncHandler.js
exports.asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// routes/tasks.js
const { validateTask } = require("../middleware/validators");
const { asyncHandler } = require("../utils/asyncHandler");

router.post("/", validateTask, asyncHandler(controller.createTask));
router.put("/:id", validateTask, asyncHandler(controller.updateTask));`,
      penjelasan: 'Validation dengan express-validator dan error handling middleware.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Install express-validator: \`npm install express-validator\`
2. Buat middleware/validators.js dengan validasi rules
3. Buat middleware/errorHandler.js
4. Buat utils/asyncHandler.js
5. Update routes dengan validation middleware
6. Update controllers dengan validationResult check
7. Test: POST dengan data invalid → 400 dengan errors

**Target:** API dengan validation dan error handling yang robust.`,
  tantangan: 'Buat "custom error classes" — ValidationError, NotFoundError, dll.',
  subTugas: [
    'Install express-validator',
    'Buat validation middleware',
    'Buat error handler middleware',
    'Buat async handler wrapper',
    'Test validation errors',
  ],
  referensi: [
    { judul: 'express-validator', url: 'https://express-validator.github.io/docs/' },
    { judul: 'Express — Error handling', url: 'https://expressjs.com/en/guide/error-handling.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api
npm install express-validator

# Buat validators
mkdir -p middleware utils
cat > middleware/validators.js << 'EOF'
const { body, validationResult } = require("express-validator");

exports.validateTask = [
  body("judul").notEmpty().withMessage("judul wajib"),
  body("status").optional().isIn(["pending", "in_progress", "done"]),
  body("prioritas").optional().isIn(["low", "medium", "high"]),
];

exports.checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
EOF

# Buat error handler
cat > middleware/errorHandler.js << 'EOF'
exports.errorHandler = (err, req, res, next) => {
  console.error("Error:", err);
  res.status(err.status || 500).json({ error: err.message || "Internal error" });
};
EOF

# Buat async handler
cat > utils/asyncHandler.js << 'EOF'
exports.asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
EOF

# Update index.js — tambah error handler di akhir
# Tambahkan sebelum app.listen:
# app.use(require("./middleware/errorHandler").errorHandler);

# Update routes dengan validation
cat > routes/tasks.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/taskController");
const { validateTask, checkValidation } = require("../middleware/validators");
const { asyncHandler } = require("../utils/asyncHandler");

router.get("/", c.getAllTasks);
router.get("/:id", c.getTaskById);
router.post("/", validateTask, checkValidation, asyncHandler(c.createTask));
router.put("/:id", validateTask, checkValidation, asyncHandler(c.updateTask));
router.delete("/:id", c.deleteTask);
module.exports = router;
EOF

node index.js
# Test POST tanpa judul → 400 dengan errors`,
    title: 'API Validation & Error Handling',
    note: 'Tambah validation dan error handling yang robust.',
    steps: [
      'Install express-validator.',
      'Buat validators middleware.',
      'Buat error handler middleware.',
      'Buat async handler wrapper.',
      'Update routes dengan validation.',
      'Test validation errors.',
    ],
    checklist: [
      'express-validator terinstall',
      'Validation middleware berfungsi',
      'Error handler middleware aktif',
      'Async errors ter-handle',
      'Invalid input → 400 dengan errors',
    ],
  },
}),

/* ---------- HARI 127 ---------- */
CQ_DAY({
  hari: 127,
  judul: 'API Testing Lengkap',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Test semua endpoint di Postman: buat collection & environment.',
  teori: `
## API Testing Lengkap — Postman Mastery

Hari ini: test semua endpoint yang sudah dibuat dengan Postman secara profesional.

### Collection structure

\`\`\`
📁 Task API
├── 📁 Tasks
│   ├── GET /tasks — list semua
│   ├── GET /tasks/:id — detail
│   ├── POST /tasks — create
│   ├── PUT /tasks/:id — update
│   ├── DELETE /tasks/:id — delete
│   ├── GET /tasks/stats — statistics
│   └── GET /tasks/search — search
├── 📁 Users
│   ├── POST /users/register
│   ├── POST /users/login
│   └── GET /users/profile (protected)
└── 📁 Posts
    ├── GET /posts — list
    ├── POST /posts — create (auth)
    └── GET /posts/:id/comments
\`\`\`

### Environment variables

\`\`\`
baseUrl = http://localhost:3000
apiUrl = {{baseUrl}}/api
token = eyJhbGciOi...
taskId = 1
postId = 1
\`\`\`

### Test scripts

\`\`\`javascript
// Collection-level tests — jalan untuk semua request
pm.test("Status code is 2xx", function () {
  pm.expect(pm.response.code).to.be.within(200, 299);
});

// Request-level tests
pm.test("Response has data", function () {
  var json = pm.response.json();
  pm.expect(json).to.have.property("data");
});

// Extract data untuk request berikutnya
var json = pm.response.json();
pm.environment.set("taskId", json.data[0].id);
\`\`\`

### Workflow testing

1. **Register** → dapat user
2. **Login** → dapat token → simpan di environment
3. **Create task** → dengan token → dapat taskId
4. **Get task** → pakai taskId dari environment
5. **Update task** → pakai taskId
6. **Delete task** → pakai taskId
7. **Verify deleted** → GET task → 404

### Test checklist

- [ ] Semua GET endpoints → 200
- [ ] POST dengan data valid → 201
- [ ] POST dengan data invalid → 400
- [ ] PUT/PATCH → 200
- [ ] DELETE → 204
- [ ] Protected routes tanpa token → 401
- [ ] Protected routes dengan token → 200
- [ ] Resource tidak ada → 404

> **Testing yang baik = API yang reliable** — jangan skip testing!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Postman Test Scripts ===

// 1. Login test — extract token
pm.test("Login berhasil", function () {
  pm.response.to.have.status(200);
  var json = pm.response.json();
  pm.expect(json).to.have.property("token");
  pm.environment.set("token", json.token);
});

// 2. Create task test
pm.test("Task berhasil dibuat", function () {
  pm.response.to.have.status(201);
  var json = pm.response.json();
  pm.expect(json.data).to.have.property("id");
  pm.expect(json.data).to.have.property("judul");
  pm.environment.set("taskId", json.data.id);
});

// 3. Get task test
pm.test("Task ditemukan", function () {
  pm.response.to.have.status(200);
  var json = pm.response.json();
  pm.expect(json.data.id).to.eql(pm.environment.get("taskId"));
});

// 4. Update task test
pm.test("Task berhasil diupdate", function () {
  pm.response.to.have.status(200);
  var json = pm.response.json();
  pm.expect(json.data.judul).to.eql("Judul Baru");
});

// 5. Delete task test
pm.test("Task berhasil dihapus", function () {
  pm.response.to.have.status(204);
});

// 6. Protected route test
pm.test("Butuh auth", function () {
  pm.response.to.have.status(401);
});`,
      penjelasan: 'Postman test scripts untuk workflow lengkap: login → CRUD → verify.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat Collection "Task API" di Postman
2. Setup Environment dengan baseUrl dan token
3. Test semua endpoints:
   - GET /api/tasks
   - POST /api/tasks (dengan token)
   - GET /api/tasks/:id
   - PUT /api/tasks/:id
   - DELETE /api/tasks/:id
4. Tambah test scripts untuk auto-verify
5. Test auth flow: register → login → protected routes
6. Dokumentasikan setiap endpoint

**Target:** Postman collection lengkap dengan semua endpoints ter-test.`,
  tantangan: 'Buat "test suite" — jalankan semua tests sekaligus dengan Newman.',
  subTugas: [
    'Setup Postman collection',
    'Setup environment variables',
    'Test semua endpoints',
    'Tambah test scripts',
    'Test auth workflow lengkap',
  ],
  referensi: [
    { judul: 'Postman — Collections', url: 'https://learning.postman.com/docs/sending-requests/requests/' },
    { judul: 'Postman — Tests', url: 'https://learning.postman.com/docs/writing-scripts/test-scripts/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Test semua endpoints dengan curl
# Asumsikan server berjalan di :3000

# 1. Health check
curl http://localhost:3000/api/health

# 2. Register user
curl -X POST http://localhost:3000/api/users/register \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Tester","email":"tester@test.com","password":"secret123"}'

# 3. Login — simpan token
TOKEN=$(curl -s -X POST http://localhost:3000/api/users/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"tester@test.com","password":"secret123"}' | jq -r .token)
echo "Token: $TOKEN"

# 4. Create task (dengan auth)
curl -X POST http://localhost:3000/api/tasks \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $TOKEN" \\
  -d '{"judul":"Test Task","status":"pending","prioritas":"high"}'

# 5. List tasks
curl http://localhost:3000/api/tasks

# 6. Get task by ID
curl http://localhost:3000/api/tasks/1

# 7. Update task
curl -X PUT http://localhost:3000/api/tasks/1 \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $TOKEN" \\
  -d '{"judul":"Updated Task","status":"in_progress"}'

# 8. Delete task
curl -X DELETE http://localhost:3000/api/tasks/1 \\
  -H "Authorization: Bearer $TOKEN"

# 9. Verify deleted
curl http://localhost:3000/api/tasks/1  # → 404`,
    title: 'API Testing Lengkap',
    note: 'Test semua endpoints dengan curl atau Postman. Simpan token untuk protected routes.',
    steps: [
      'Test health check endpoint.',
      'Test register dan login.',
      'Simpan JWT token dari login.',
      'Test CRUD tasks dengan token.',
      'Test protected routes tanpa token.',
      'Test error cases (404, 400, 401).',
    ],
    checklist: [
      'Semua GET endpoints → 200',
      'POST dengan data valid → 201',
      'POST dengan data invalid → 400',
      'Protected routes butuh token',
      'Resource tidak ada → 404',
      'Delete → 204',
    ],
  },
}),

/* ---------- HARI 128 ---------- */
CQ_DAY({
  hari: 128,
  judul: 'Deploy API ke Render (Preview)',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Coba deploy API ke Render/Railway — preview sebelum proyek final.',
  teori: `
## Deploy API ke Cloud — Gratis

Deploy API kamu ke cloud agar bisa diakses dari mana saja. Gratis untuk project kecil.

### Platform gratis

| Platform | Gratis | Catatan |
|----------|--------|---------|
| **Render** | ✅ | Paling mudah, auto-deploy dari GitHub |
| **Railway** | ✅ $5 credit | Modern, banyak fitur |
| **Vercel** | ✅ | Cocok untuk serverless |
| **Fly.io** | ✅ | Perlu kartu kredit |

### Deploy ke Render

1. **Push code ke GitHub**
   \`\`\`bash
   git init
   git add .
   git commit -m "feat: task API"
   git remote add origin https://github.com/username/task-api.git
   git push -u origin main
   \`\`\`

2. **Buat akun Render** — [render.com](https://render.com)

3. **New Web Service** → Connect GitHub repo

4. **Settings:**
   - Build Command: \`npm install\`
   - Start Command: \`node index.js\`
   - Environment: Node

5. **Environment Variables:**
   - \`NODE_ENV=production\`
   - \`JWT_SECRET=rahasia-production\`

6. **Deploy** → dapat URL: \`https://task-api.onrender.com\`

### Update frontend untuk production

\`\`\`javascript
// Ganti localhost dengan production URL
const API_URL = "https://task-api.onrender.com";

// atau pakai environment variable
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";
\`\`\`

### CORS untuk production

\`\`\`javascript
const cors = require("cors");
app.use(cors({
  origin: ["https://your-frontend.vercel.app", "http://localhost:3000"],
  credentials: true
}));
\`\`\`

> **Deploy = API bisa diakses publik** — penting untuk full-stack project!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// index.js — production-ready
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// CORS untuk production
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true
}));

app.use(express.json());

// Routes
app.use("/api/tasks", require("./routes/tasks"));
app.use("/api/users", require("./routes/users"));
app.use("/api/posts", require("./routes/posts"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", uptime: process.uptime() });
});

// Error handler
app.use(require("./middleware/errorHandler").errorHandler);

app.listen(PORT, () => {
  console.log(\`🚀 Server di port \${PORT}\`);
});`,
      penjelasan: 'Production-ready Express server dengan CORS dan env vars.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Push project ke GitHub
2. Buat akun Render
3. Deploy ke Render
4. Setup environment variables
5. Test API production: https://your-app.onrender.com/api/health
6. Update CORS untuk frontend URL
7. Test dari frontend yang deployed

**Target:** API yang bisa diakses publik di internet.`,
  tantangan: 'Deploy frontend juga — connect frontend ke API production.',
  subTugas: [
    'Push code ke GitHub',
    'Deploy ke Render',
    'Setup environment variables',
    'Update CORS untuk production',
    'Test API production',
  ],
  referensi: [
    { judul: 'Render Docs', url: 'https://render.com/docs' },
    { judul: 'Railway Docs', url: 'https://docs.railway.app/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# 1. Push ke GitHub
cd task-api
git init
git add .
git commit -m "feat: task API dengan auth"
git remote add origin https://github.com/username/task-api.git
git push -u origin main

# 2. Deploy ke Render (manual via web)
# - Buka render.com
# - New Web Service → Connect GitHub
# - Build: npm install
# - Start: node index.js
# - Env vars: NODE_ENV=production, JWT_SECRET=...

# 3. Test production API
curl https://your-app.onrender.com/api/health

# 4. Update frontend
# const API_URL = "https://your-app.onrender.com";`,
    title: 'Deploy API ke Render',
    note: 'Push ke GitHub lalu deploy ke Render. Update CORS untuk frontend production.',
    steps: [
      'Push project ke GitHub.',
      'Deploy ke Render via web dashboard.',
      'Setup environment variables.',
      'Test API production URL.',
      'Update frontend untuk production.',
    ],
    checklist: [
      'Code ter-push ke GitHub',
      'API terdeploy di Render',
      'Environment variables ter-set',
      'API production bisa diakses',
      'CORS berfungsi untuk frontend',
    ],
  },
}),

/* ---------- HARI 129 ---------- */
CQ_DAY({
  hari: 129,
  judul: 'Review & Refactor API',
  jenis: 'latihan',
  durasiMenit: 35,
  tujuan: 'Rapikan struktur kode API: folder, naming, komentar.',
  teori: `
## Code Review & Refactoring API

Sebelum proyek final — review dan rapikan API yang sudah dibuat.

### Checklist review

1. **Struktur folder** — routes, controllers, models, middleware terpisah?
2. **Naming** — konsisten? (getAllTasks vs getTasks?)
3. **DRY** — ada code duplikat?
4. **Error handling** — semua errors ter-handle?
5. **Validation** — input divalidasi?
6. **Security** — password di-hash? token di-verify?
7. **Documentation** — endpoint terdokumentasi?

### Refactoring patterns

\`\`\`javascript
// ❌ Duplikat di setiap controller
exports.getAllTasks = (req, res) => {
  const { status } = req.query;
  let tasks = getAllTasks();
  if (status) tasks = tasks.filter(t => t.status === status);
  res.json({ data: tasks });
};

exports.getAllPosts = (req, res) => {
  const { published } = req.query;
  let posts = getAllPosts();
  if (published) posts = posts.filter(p => p.published === published);
  res.json({ data: posts });
};

// ✅ Extract shared logic
function applyFilters(items, filters) {
  return items.filter(item => {
    return Object.keys(filters).every(key => {
      if (!filters[key]) return true;
      return item[key] === filters[key];
    });
  });
}

exports.getAllTasks = (req, res) => {
  const tasks = applyFilters(getAllTasks(), req.query);
  res.json({ data: tasks });
};
\`\`\`

### Response format konsisten

\`\`\`javascript
// ✅ Selalu format yang sama
{
  "data": {...},
  "message": "Success",
  "meta": { "page": 1, "total": 50 }
}

// ❌ Inconsistent
res.json({ items: [...] });
res.json({ tasks: [...] });
res.json([...]);  // langsung array
\`\`\`

### Documentation

\`\`\`javascript
/**
 * @route GET /api/tasks
 * @desc Get all tasks
 * @access Public
 * @query status - Filter by status
 * @query prioritas - Filter by priority
 */
exports.getAllTasks = (req, res) => { ... };
\`\`\`

> **Refactoring = code lebih baik** — rapikan sebelum proyek final!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Refactored API structure ===

// utils/response.js — consistent response format
exports.success = (res, data, message = "Success", status = 200) => {
  res.status(status).json({ data, message });
};

exports.error = (res, message, status = 400, errors = null) => {
  res.status(status).json({ error: message, ...(errors && { errors }) });
};

exports.paginated = (res, data, page, limit, total) => {
  res.json({
    data,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) }
  });
};

// utils/filters.js — reusable filter logic
exports.applyFilters = (items, query) => {
  let filtered = [...items];
  
  // Exact match filters
  const exactFields = ["status", "prioritas", "kategori", "authorId"];
  exactFields.forEach(field => {
    if (query[field]) filtered = filtered.filter(i => i[field] === query[field]);
  });
  
  // Search
  if (query.search) {
    const q = query.search.toLowerCase();
    filtered = filtered.filter(i => 
      i.judul?.toLowerCase().includes(q) || 
      i.nama?.toLowerCase().includes(q) ||
      i.deskripsi?.toLowerCase().includes(q)
    );
  }
  
  return filtered;
};

// Refactored controller
const { applyFilters } = require("../utils/filters");
const { success, paginated } = require("../utils/response");

exports.getAllTasks = (req, res) => {
  const { page = 1, limit = 10, ...filters } = req.query;
  const filtered = applyFilters(tasks, filters);
  const start = (page - 1) * limit;
  const paginatedData = filtered.slice(start, start + Number(limit));
  
  paginated(res, paginatedData, Number(page), Number(limit), filtered.length);
};`,
      penjelasan: 'Refactored API: consistent responses, reusable filters, cleaner code.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Review struktur folder — rapikan jika perlu
2. Buat utils/response.js untuk consistent responses
3. Buat utils/filters.js untuk reusable filtering
4. Refactor controllers untuk pakai utils
5. Tambah JSDoc comments untuk setiap endpoint
6. Buat README.md dengan API documentation

**Target:** API yang clean, consistent, dan terdokumentasi.`,
  tantangan: 'Buat "API documentation" otomatis dengan Swagger/OpenAPI.',
  subTugas: [
    'Review struktur folder',
    'Buat response utils',
    'Buat filter utils',
    'Refactor controllers',
    'Tambah documentation',
  ],
  referensi: [
    { judul: 'Express — Best practices', url: 'https://expressjs.com/en/advanced/best-practice-security.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Buat utils folder
mkdir -p utils

# Buat response utils
cat > utils/response.js << 'EOF'
exports.success = (res, data, message = "Success", status = 200) => {
  res.status(status).json({ data, message });
};
exports.error = (res, message, status = 400, errors = null) => {
  res.status(status).json({ error: message, ...(errors && { errors }) });
};
exports.paginated = (res, data, page, limit, total) => {
  res.json({ data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
};
EOF

# Buat filter utils
cat > utils/filters.js << 'EOF'
exports.applyFilters = (items, query) => {
  let filtered = [...items];
  const exactFields = ["status", "prioritas", "kategori", "authorId"];
  exactFields.forEach(field => {
    if (query[field]) filtered = filtered.filter(i => i[field] === query[field]);
  });
  if (query.search) {
    const q = query.search.toLowerCase();
    filtered = filtered.filter(i => 
      i.judul?.toLowerCase().includes(q) || 
      i.nama?.toLowerCase().includes(q) ||
      i.deskripsi?.toLowerCase().includes(q)
    );
  }
  return filtered;
};
EOF

# Refactor controller untuk pakai utils
# (update controllers untuk import dan pakai utils)

# Buat README.md
cat > README.md << 'EOF'
# Task API

REST API untuk Task Manager dengan Express.js

## Endpoints
- GET /api/tasks — list tasks
- GET /api/tasks/:id — detail task
- POST /api/tasks — create task
- PUT /api/tasks/:id — update task
- DELETE /api/tasks/:id — delete task
- GET /api/tasks/stats — statistics
- GET /api/tasks/search?q=... — search

## Auth
- POST /api/users/register
- POST /api/users/login
- GET /api/users/profile (protected)

## Setup
\`\`\`bash
npm install
npm run dev
\`\`\`
EOF

# Jalankan
npm run dev`,
    title: 'Review & Refactor API',
    note: 'Rapikan struktur kode API: utils, consistent responses, documentation.',
    steps: [
      'Buat utils/response.js untuk consistent responses.',
      'Buat utils/filters.js untuk reusable filtering.',
      'Refactor controllers untuk pakai utils.',
      'Buat README.md dengan API docs.',
      'Review dan rapikan struktur folder.',
    ],
    checklist: [
      'Utils folder terbuat',
      'Response format konsisten',
      'Filter logic reusable',
      'README.md terdokumentasi',
      'Code clean dan maintainable',
    ],
  },
}),

/* ---------- HARI 130 ---------- */
CQ_DAY({
  hari: 130,
  judul: 'PROYEK: REST API Lengkap',
  jenis: 'proyek',
  durasiMenit: 60,
  tujuan: 'Proyek Fase 11: REST API lengkap — CRUD resource + auth JWT + validasi + dokumentasi endpoint.',
  teori: `
## 🏆 BOSS BATTLE: REST API Lengkap

Ini boss terbesar di Fase 11 — bangun REST API **production-ready** dalam satu hari.

### Requirements

Pilih satu domain dan bangun API lengkap:

**Opsi A: Blog API**
- Posts CRUD dengan author relation
- Comments nested resource
- Tags & categories
- Search & filter

**Opsi B: E-commerce API**
- Products CRUD
- Categories & tags
- Orders & order items
- User auth & roles

**Opsi C: Task Manager API**
- Tasks CRUD dengan subtasks
- Projects & categories
- Statistics & dashboard
- Due dates & priorities

### Checklist Proyek

- [ ] Struktur folder proper (routes/controllers/models/middleware)
- [ ] Minimal 2 resources dengan relasi
- [ ] Auth: register, login, JWT, protected routes
- [ ] Validation untuk semua input
- [ ] Error handling yang robust
- [ ] Filtering, sorting, search
- [ ] Pagination untuk list endpoints
- [ ] Statistics/dashboard endpoint
- [ ] Postman collection lengkap
- [ ] README dengan dokumentasi API
- [ ] Deploy ke Render/Railway

### Rubrik Penilaian

| Aspek | Poin |
|-------|------|
| Fungsionalitas | 30 |
| Struktur & Code Quality | 25 |
| Auth & Security | 20 |
| Dokumentasi | 15 |
| Deploy | 10 |

> **Kamu bebas memilih domain** — yang penting API **kamu bangun sendiri** dan **production-ready**!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === API Structure Template ===

// index.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

// Routes
app.use("/api/users", require("./routes/users"));
app.use("/api/posts", require("./routes/posts"));
app.use("/api/comments", require("./routes/comments"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", uptime: process.uptime() });
});

// Error handler
app.use(require("./middleware/errorHandler").errorHandler);

app.listen(PORT, () => {
  console.log(\`🚀 API berjalan di http://localhost:\${PORT}\`);
});

// routes/users.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/userController");
const { auth } = require("../middleware/auth");
const { validateUser } = require("../middleware/validators");
const { asyncHandler } = require("../utils/asyncHandler");

router.post("/register", validateUser, asyncHandler(controller.register));
router.post("/login", asyncHandler(controller.login));
router.get("/profile", auth, asyncHandler(controller.getProfile));
router.put("/profile", auth, validateUser, asyncHandler(controller.updateProfile));

module.exports = router;`,
      penjelasan: 'Template struktur API lengkap untuk proyek boss.'
    }
  ],
  latihan: `**Proyek Boss (~60 menit):**

1. Pilih domain: Blog / E-commerce / Task Manager
2. Setup struktur folder lengkap
3. Implement auth: register, login, JWT, protected routes
4. Implement minimal 2 resources dengan relasi
5. Tambah validation untuk semua input
6. Tambah filtering, sorting, search
7. Tambah statistics/dashboard endpoint
8. Test semua endpoint dengan Postman
9. Buat README.md dengan dokumentasi API
10. Deploy ke Render/Railway

**Target:** REST API production-ready yang bisa dipamerkan!`,
  tantangan: 'Tambahkan "API versioning" — /api/v1/users, /api/v2/users.',
  subTugas: [
    'Pilih domain API (blog/task/notes)',
    'Desain schema data',
    'Implementasi semua endpoint',
    'Auth & protected routes',
    'Validasi input',
    'Testing Postman menyeluruh',
    'README dokumentasi API',
  ],
  referensi: [
    { judul: 'Express Docs', url: 'https://expressjs.com/' },
    { judul: 'Render Docs', url: 'https://render.com/docs' },
    { judul: 'Postman Learning', url: 'https://learning.postman.com/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Proyek Boss: REST API Lengkap
# Pilih domain dan bangun API production-ready

# Contoh setup untuk Task Manager API
mkdir boss-api && cd boss-api
npm init -y
npm install express cors dotenv bcrypt jsonwebtoken express-validator
npm install nodemon --save-dev

# Buat struktur folder
mkdir routes controllers models middleware utils data

# Setup .env
echo "PORT=3000" > .env
echo "JWT_SECRET=$(openssl rand -hex 32)" >> .env
echo "NODE_ENV=development" >> .env

# Setup .gitignore
cat > .gitignore << 'EOF'
node_modules/
.env
*.log
EOF

# Buat index.js
cat > index.js << 'EOF'
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api/users", require("./routes/users"));
app.use("/api/tasks", require("./routes/tasks"));

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", uptime: process.uptime() });
});

app.use(require("./middleware/errorHandler").errorHandler);

app.listen(PORT, () => console.log("API di :" + PORT));
EOF

# Lanjutkan implementasi...
# - models, controllers, routes
# - auth middleware
# - validation
# - testing
# - deploy

npm run dev`,
    title: 'PROYEK: REST API Lengkap',
    note: 'Boss battle! Bangun REST API production-ready dalam satu hari.',
    steps: [
      'Pilih domain: Blog / E-commerce / Task Manager.',
      'Setup struktur folder lengkap.',
      'Implement auth: register, login, JWT.',
      'Implement CRUD untuk minimal 2 resources.',
      'Tambah validation dan error handling.',
      'Tambah filtering, sorting, search.',
      'Test semua endpoint dengan Postman.',
      'Deploy ke Render/Railway.',
    ],
    checklist: [
      'Struktur folder proper',
      'Minimal 2 resources dengan relasi',
      'Auth JWT berfungsi',
      'Validation untuk semua input',
      'Error handling robust',
      'Filtering & search berfungsi',
      'Postman collection lengkap',
      'README dokumentasi API',
      'API terdeploy di cloud',
    ],
  },
}),

]);
