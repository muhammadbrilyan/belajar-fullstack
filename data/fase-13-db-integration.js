/* ============================================================
   FASE 13 — DB Integration (Hari 137-150) — konten lengkap
   Integrasi Express + MongoDB dengan Mongoose.
   ============================================================ */
CQ_DAYS(13, [

/* ---------- HARI 137 ---------- */
CQ_DAY({
  hari: 137,
  judul: 'Connect Express + MongoDB',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Hubungkan Express ke MongoDB Atlas via Mongoose.',
  teori: `
## Connect Express + MongoDB — Database Nyata

Sekarang saatnya ganti mock data array dengan **MongoDB sungguhan**. Express akan berkomunikasi dengan database via Mongoose.

### Setup koneksi

\`\`\`javascript
// config/db.js
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(\`✅ MongoDB connected: \${conn.connection.host}\`);
  } catch (err) {
    console.error(\`❌ MongoDB error: \${err.message}\`);
    process.exit(1);
  }
};

module.exports = connectDB;
\`\`\`

### Update index.js

\`\`\`javascript
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

// Connect DB dulu
connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/tasks", require("./routes/tasks"));
app.use("/api/users", require("./routes/users"));

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", db: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.listen(PORT, () => {
  console.log(\`🚀 Server di http://localhost:\${PORT}\`);
});
\`\`\`

### .env

\`\`\`
MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/codequest
PORT=3000
JWT_SECRET=rahasia
\`\`\`

### Health check dengan DB status

\`\`\`javascript
const mongoose = require("mongoose");

app.get("/api/health", (req, res) => {
  const dbStatus = mongoose.connection.readyState;
  const statusMap = { 0: "disconnected", 1: "connected", 2: "connecting", 3: "disconnecting" };
  
  res.json({
    status: "OK",
    db: statusMap[dbStatus],
    uptime: process.uptime()
  });
});
\`\`\`

> **Connect DB** adalah langkah penting — Express sekarang punya database nyata!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// config/db.js
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(\`✅ MongoDB connected: \${conn.connection.host}\`);
  } catch (err) {
    console.error(\`❌ MongoDB error: \${err.message}\`);
    process.exit(1);
  }
};

module.exports = connectDB;

// index.js
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  const dbStatus = mongoose.connection.readyState;
  const statusMap = { 0: "disconnected", 1: "connected", 2: "connecting", 3: "disconnecting" };
  res.json({
    status: "OK",
    db: statusMap[dbStatus],
    uptime: Math.floor(process.uptime())
  });
});

app.use("/api/tasks", require("./routes/tasks"));
app.use("/api/users", require("./routes/users"));

app.listen(PORT, () => {
  console.log(\`🚀 Server di http://localhost:\${PORT}\`);
});`,
      penjelasan: 'Connect Express ke MongoDB dengan Mongoose — setup dan health check.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Setup project dengan mongoose
2. Buat config/db.js untuk koneksi
3. Update index.js untuk connect DB
4. Tambah health check dengan DB status
5. Test: GET /api/health → db: "connected"
6. Test: stop MongoDB → db: "disconnected"

**Target:** Express terhubung ke MongoDB dengan health check.`,
  tantangan: 'Buat "connection pool" — handle multiple connections dengan retry logic.',
  subTugas: [
    'Setup mongoose connection',
    'Buat config/db.js',
    'Update index.js',
    'Health check dengan DB status',
    'Test koneksi berhasil/gagal',
  ],
  referensi: [
    { judul: 'Mongoose — Connect', url: 'https://mongoosejs.com/docs/connections.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api
npm install mongoose

# Buat config folder
mkdir config

# Buat db.js
cat > config/db.js << 'EOF'
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connected:", conn.connection.host);
  } catch (err) {
    console.error("❌ MongoDB error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
EOF

# Update .env
echo "MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/codequest" >> .env

# Update index.js — tambah connectDB
cat > index.js << 'EOF'
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  const dbStatus = mongoose.connection.readyState;
  const statusMap = { 0: "disconnected", 1: "connected", 2: "connecting", 3: "disconnecting" };
  res.json({ status: "OK", db: statusMap[dbStatus], uptime: Math.floor(process.uptime()) });
});

app.use("/api/tasks", require("./routes/tasks"));
app.use("/api/users", require("./routes/users"));

app.listen(PORT, () => console.log("Server di :" + PORT));
EOF

node index.js
# Test: http://localhost:3000/api/health`,
    title: 'Connect Express + MongoDB',
    note: 'Hubungkan Express ke MongoDB Atlas via Mongoose.',
    steps: [
      'Install mongoose.',
      'Buat config/db.js untuk koneksi.',
      'Update index.js dengan connectDB.',
      'Tambah health check dengan DB status.',
      'Test koneksi berhasil dan gagal.',
    ],
    checklist: [
      'mongoose terinstall',
      'Koneksi ke MongoDB berhasil',
      'Health check menampilkan DB status',
      'Server berjalan tanpa error',
      'DB status berubah sesuai koneksi',
    ],
  },
}),

/* ---------- HARI 138 ---------- */
CQ_DAY({
  hari: 138,
  judul: 'Mongoose Models & CRUD',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Model + method CRUD dari Express ke database.',
  teori: `
## Mongoose Models — CRUD dari Express

Sekarang ganti mock array dengan Mongoose models — data tersimpan di MongoDB.

### Setup model

\`\`\`javascript
// models/Task.js
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  judul: { type: String, required: true },
  deskripsi: String,
  status: { type: String, enum: ["pending", "in_progress", "done"], default: "pending" },
  prioritas: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  dueDate: Date,
  tags: [String],
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
\`\`\`

### CRUD dengan Mongoose

\`\`\`javascript
// controllers/taskController.js
const Task = require("../models/Task");

// CREATE
exports.createTask = async (req, res) => {
  const task = await Task.create({
    judul: req.body.judul,
    deskripsi: req.body.deskripsi,
    status: req.body.status || "pending",
    authorId: req.user?.userId
  });
  res.status(201).json({ data: task });
};

// READ all
exports.getAllTasks = async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json({ data: tasks, total: tasks.length });
};

// READ one
exports.getTaskById = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  res.json({ data: task });
};

// UPDATE
exports.updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  res.json({ data: task });
};

// DELETE
exports.deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
  res.status(204).send();
};
\`\`\`

### Query dengan Mongoose

\`\`\`javascript
// Filter
const tasks = await Task.find({ status: "pending" });

// Multiple conditions
const tasks = await Task.find({ 
  status: "pending", 
  prioritas: "high" 
});

// Select fields
const tasks = await Task.find().select("judul status");

// Sort & limit
const tasks = await Task.find()
  .sort({ dueDate: 1 })
  .limit(10);

// Populate
const tasks = await Task.find().populate("authorId", "nama email");
\`\`\`

> **Mongoose CRUD** membuat Express + MongoDB development sangat smooth!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Complete CRUD dengan Mongoose ===
const mongoose = require("mongoose");
const Task = require("../models/Task");

// CREATE
exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create({
      judul: req.body.judul,
      deskripsi: req.body.deskripsi,
      status: req.body.status || "pending",
      prioritas: req.body.prioritas || "medium",
      dueDate: req.body.dueDate,
      tags: req.body.tags || [],
      authorId: req.user?.userId
    });
    res.status(201).json({ data: task });
  } catch (err) {
    next(err);
  }
};

// READ all dengan filter
exports.getAllTasks = async (req, res, next) => {
  try {
    const { status, prioritas, search } = req.query;
    let query = {};
    
    if (status) query.status = status;
    if (prioritas) query.prioritas = prioritas;
    if (search) query.judul = { $regex: search, $options: "i" };
    
    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json({ data: tasks, total: tasks.length });
  } catch (err) {
    next(err);
  }
};

// READ one
exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate("authorId", "nama email");
    if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
    res.json({ data: task });
  } catch (err) {
    next(err);
  }
};

// UPDATE
exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
    res.json({ data: task });
  } catch (err) {
    next(err);
  }
};

// DELETE
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};`,
      penjelasan: 'CRUD lengkap dengan Mongoose: create, read, update, delete dengan error handling.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat models/Task.js dengan schema
2. Refactor controller untuk pakai Mongoose
3. Test CREATE: POST /api/tasks → data tersimpan di MongoDB
4. Test READ: GET /api/tasks → data dari database
5. Test UPDATE: PUT /api/tasks/:id → data ter-update
6. Test DELETE: DELETE /api/tasks/:id → data terhapus
7. Verifikasi di MongoDB Compass

**Target:** CRUD API yang tersimpan di MongoDB, bukan array memory.`,
  tantangan: 'Tambah "soft delete" — task ditandai deleted, tidak dihapus permanent.',
  subTugas: [
    'Buat Mongoose model',
    'Refactor controller untuk Mongoose',
    'Test CRUD dari Express ke DB',
    'Verifikasi data di Compass',
    'Tulis catatan: Mongoose vs raw driver',
  ],
  referensi: [
    { judul: 'Mongoose — Models', url: 'https://mongoosejs.com/docs/models.html' },
    { judul: 'Mongoose — Queries', url: 'https://mongoosejs.com/docs/queries.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Buat models folder
mkdir models

# Buat Task model
cat > models/Task.js << 'EOF'
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  judul: { type: String, required: true },
  deskripsi: String,
  status: { type: String, enum: ["pending", "in_progress", "done"], default: "pending" },
  prioritas: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  dueDate: Date,
  tags: [String],
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
EOF

# Refactor controller untuk Mongoose
cat > controllers/taskController.js << 'EOF'
const Task = require("../models/Task");

exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ data: task });
  } catch (err) { next(err); }
};

exports.getAllTasks = async (req, res, next) => {
  try {
    const { status, prioritas, search } = req.query;
    let query = {};
    if (status) query.status = status;
    if (prioritas) query.prioritas = prioritas;
    if (search) query.judul = { $regex: search, $options: "i" };
    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json({ data: tasks, total: tasks.length });
  } catch (err) { next(err); }
};

exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate("authorId", "nama email");
    if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
    res.json({ data: task });
  } catch (err) { next(err); }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
    res.json({ data: task });
  } catch (err) { next(err); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
    res.status(204).send();
  } catch (err) { next(err); }
};
EOF

node index.js
# Test: POST /api/tasks → data tersimpan di MongoDB
# Test: GET /api/tasks → data dari database`,
    title: 'Mongoose Models & CRUD',
    note: 'Refactor controller untuk pakai Mongoose models — data tersimpan di MongoDB.',
    steps: [
      'Buat Mongoose model untuk Task.',
      'Refactor controller untuk Mongoose CRUD.',
      'Test CREATE — data tersimpan di DB.',
      'Test READ — data dari database.',
      'Test UPDATE dan DELETE.',
      'Verifikasi di MongoDB Compass.',
    ],
    checklist: [
      'Task model terbuat',
      'POST /api/tasks menyimpan ke MongoDB',
      'GET /api/tasks mengambil dari MongoDB',
      'PUT /api/tasks/:id update data',
      'DELETE /api/tasks/:id hapus data',
      'Data terlihat di Compass',
    ],
  },
}),

/* ---------- HARI 139 ---------- */
CQ_DAY({
  hari: 139,
  judul: 'MongoDB Queries Lanjut',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Query operators: $gt, $in, $regex, sort, limit, select.',
  teori: `
## MongoDB Queries Lanjut — Advanced Filtering

Query yang lebih kompleks untuk filtering dan searching.

### Query operators

\`\`\`javascript
// Comparison
{ umur: { $gt: 18 } }              // > 18
{ umur: { $gte: 18 } }             // >= 18
{ umur: { $lt: 65 } }              // < 65
{ umur: { $lte: 65 } }             // <= 65
{ umur: { $ne: 20 } }              // != 20

// Logical
{ $or: [{ status: "pending" }, { status: "in_progress" }] }
{ $and: [{ status: "pending" }, { prioritas: "high" }] }
{ $not: { status: "done" } }

// Array
{ tags: "react" }                  // tags mengandung "react"
{ tags: { $in: ["react", "nodejs"] } }  // tags salah satu
{ tags: { $all: ["react", "frontend"] } } // tags semua

// Regex (search)
{ judul: { $regex: "react", $options: "i" } }  // judul mengandung "react" (case insensitive)
{ judul: { $regex: "^Belajar" } }   // judul mulai dengan "Belajar"

// Exists
{ dueDate: { $exists: true } }     // field dueDate ada
{ dueDate: { $exists: false } }    // field dueDate tidak ada
\`\`\`

### Mongoose query methods

\`\`\`javascript
// Find dengan filter
const tasks = await Task.find({ 
  status: "pending", 
  prioritas: { $in: ["high", "urgent"] },
  dueDate: { $gte: new Date(), $lte: new Date(Date.now() + 7*24*60*60*1000) }
});

// Regex search
const tasks = await Task.find({ 
  judul: { $regex: search, $options: "i" }
});

// Or conditions
const tasks = await Task.find({
  $or: [
    { judul: { $regex: search, $options: "i" } },
    { deskripsi: { $regex: search, $options: "i" } }
  ]
});

// Sort & limit
const tasks = await Task.find({ status: "pending" })
  .sort({ prioritas: -1, dueDate: 1 })
  .limit(10)
  .skip(20);  // pagination

// Select fields
const tasks = await Task.find()
  .select("judul status dueDate")
  .lean();  // return plain object, bukan Mongoose document
\`\`\`

### Aggregation pipeline (preview)

\`\`\`javascript
// Group by status
const stats = await Task.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
]);

// Match + group + sort
const stats = await Task.aggregate([
  { $match: { status: { $ne: "done" } } },
  { $group: { _id: "$prioritas", count: { $sum: 1 } } },
  { $sort: { count: -1 } }
]);
\`\`\`

> **Advanced queries** membuat API lebih powerful — filter kompleks, search, dan analytics.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Advanced queries ===
const Task = require("../models/Task");

// Complex filter
exports.getFilteredTasks = async (req, res) => {
  const { status, prioritas, dueBefore, dueAfter, search, tags } = req.query;
  
  const query = {};
  
  // Status filter
  if (status) query.status = status;
  
  // Prioritas filter (multiple)
  if (prioritas) {
    const priorities = prioritas.split(",");
    query.prioritas = { $in: priorities };
  }
  
  // Date range
  if (dueBefore || dueAfter) {
    query.dueDate = {};
    if (dueBefore) query.dueDate.$lte = new Date(dueBefore);
    if (dueAfter) query.dueDate.$gte = new Date(dueAfter);
  }
  
  // Search (judul atau deskripsi)
  if (search) {
    query.$or = [
      { judul: { $regex: search, $options: "i" } },
      { deskripsi: { $regex: search, $options: "i" } }
    ];
  }
  
  // Tags filter
  if (tags) {
    const tagArray = tags.split(",");
    query.tags = { $in: tagArray };
  }
  
  const tasks = await Task.find(query)
    .sort({ dueDate: 1, prioritas: -1 })
    .limit(50);
  
  res.json({ data: tasks, total: tasks.length });
};

// Aggregation — stats by status
exports.getTaskStats = async (req, res) => {
  const stats = await Task.aggregate([
    { $group: { 
      _id: "$status", 
      count: { $sum: 1 },
      avgPrioritas: { $avg: "$prioritas" }
    }},
    { $sort: { count: -1 } }
  ]);
  
  res.json({ data: stats });
};`,
      penjelasan: 'Advanced queries: complex filters, regex search, aggregation pipeline.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Buat query dengan $gt, $gte, $lt, $lte
2. Buat query dengan $in untuk multiple values
3. Buat query dengan $regex untuk search
4. Buat query dengan $or untuk multiple conditions
5. Tambah sort dan limit
6. Test aggregation pipeline untuk stats

**Target:** paham advanced query operators dan aggregation.`,
  tantangan: 'Buat "full-text search" — index judul dan deskripsi untuk search cepat.',
  subTugas: [
    'Pakai query operators ($gt, $in, $regex)',
    'Pakai logical operators ($or, $and)',
    'Pakai sort, limit, skip',
    'Pakai aggregation pipeline',
    'Tulis catatan: query optimization',
  ],
  referensi: [
    { judul: 'MongoDB — Query', url: 'https://www.mongodb.com/docs/manual/tutorial/query-documents/' },
    { judul: 'MongoDB — Aggregation', url: 'https://www.mongodb.com/docs/manual/aggregation/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Update controller dengan advanced queries
cat > controllers/taskController.js << 'EOF'
const Task = require("../models/Task");

exports.getAllTasks = async (req, res, next) => {
  try {
    const { status, prioritas, dueBefore, dueAfter, search, tags } = req.query;
    const query = {};
    
    if (status) query.status = status;
    if (prioritas) query.prioritas = { $in: prioritas.split(",") };
    if (dueBefore || dueAfter) {
      query.dueDate = {};
      if (dueBefore) query.dueDate.$lte = new Date(dueBefore);
      if (dueAfter) query.dueDate.$gte = new Date(dueAfter);
    }
    if (search) {
      query.$or = [
        { judul: { $regex: search, $options: "i" } },
        { deskripsi: { $regex: search, $options: "i" } }
      ];
    }
    if (tags) query.tags = { $in: tags.split(",") };
    
    const tasks = await Task.find(query).sort({ dueDate: 1 }).limit(50);
    res.json({ data: tasks, total: tasks.length });
  } catch (err) { next(err); }
};

exports.getTaskStats = async (req, res) => {
  const stats = await Task.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  res.json({ data: stats });
};
EOF

node index.js
# Test: http://localhost:3000/api/tasks?status=pending,high
# Test: http://localhost:3000/api/tasks?search=react
# Test: http://localhost:3000/api/tasks?dueBefore=2026-10-31
# Test: http://localhost:3000/api/tasks/stats`,
    title: 'MongoDB Queries Lanjut',
    note: 'Advanced queries dengan operators, regex search, dan aggregation.',
    steps: [
      'Buat query dengan comparison operators.',
      'Buat query dengan logical operators.',
      'Buat regex search.',
      'Buat aggregation pipeline.',
      'Test semua query combinations.',
    ],
    checklist: [
      'Query operators berfungsi',
      'Regex search berfungsi',
      'Sort dan limit berfungsi',
      'Aggregation pipeline berfungsi',
      'Complex filters bekerja',
    ],
  },
}),

/* ---------- HARI 140 ---------- */
CQ_DAY({
  hari: 140,
  judul: 'REST API + Database',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Refactor API in-memory ke MongoDB sungguhan.',
  teori: `
## Refactor API ke Database Nyata

Hari ini: ganti semua mock data array dengan MongoDB — API kamu sekarang **production-ready**!

### Sebelum vs Sesudah

**Sebelum (in-memory):**
\`\`\`javascript
const tasks = [];  // hilang saat restart!
function createTask(data) {
  tasks.push({ id: nextId++, ...data });
}
\`\`\`

**Sesudah (MongoDB):**
\`\`\`javascript
const task = await Task.create(data);  // tersimpan di database!
\`\`\`

### Refactor checklist

1. **Buat Mongoose models** untuk semua resources
2. **Update controllers** — ganti array functions dengan Mongoose queries
3. **Update routes** — tidak berubah (sama)
4. **Tambah error handling** — Mongoose errors
5. **Test semua endpoints** — data tersimpan di DB

### Model files

\`\`\`
models/
├── User.js      — user schema
├── Task.js      — task schema
├── Post.js      — post schema
└── Comment.js   — comment schema
\`\`\`

### Controller pattern

\`\`\`javascript
const Task = require("../models/Task");

exports.getAllTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json({ data: tasks, total: tasks.length });
  } catch (err) {
    next(err);  // kirim ke error handler
  }
};
\`\`\`

### Error handling untuk Mongoose

\`\`\`javascript
// middleware/errorHandler.js
exports.errorHandler = (err, req, res, next) => {
  // Mongoose validation error
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ error: "Validation failed", details: errors });
  }
  
  // Mongoose cast error (invalid ObjectId)
  if (err.name === "CastError") {
    return res.status(400).json({ error: "ID tidak valid" });
  }
  
  // Duplicate key error
  if (err.code === 11000) {
    return res.status(409).json({ error: "Data sudah ada" });
  }
  
  // Default
  res.status(err.status || 500).json({ error: err.message });
};
\`\`\`

> **Refactor ke database** adalah milestone besar — API kamu sekarang nyata!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Refactored controllers dengan Mongoose ===
const Task = require("../models/Task");
const User = require("../models/User");
const Post = require("../models/Post");

// Task controller
exports.getAllTasks = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    let query = {};
    if (status) query.status = status;
    if (search) query.judul = { $regex: search, $options: "i" };
    
    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json({ data: tasks, total: tasks.length });
  } catch (err) { next(err); }
};

exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, authorId: req.user?.userId });
    res.status(201).json({ data: task });
  } catch (err) { next(err); }
};

// User controller
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");  // exclude password!
    res.json({ data: users });
  } catch (err) { next(err); }
};

// Post controller dengan populate
exports.getAllPosts = async (req, res, next) => {
  try {
    const posts = await Post.find()
      .populate("authorId", "nama email")
      .populate("tags", "nama")
      .sort({ createdAt: -1 });
    res.json({ data: posts });
  } catch (err) { next(err); }
};`,
      penjelasan: 'Refactored controllers dengan Mongoose — data dari database nyata.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat models untuk semua resources (User, Task, Post)
2. Refactor semua controllers untuk pakai Mongoose
3. Update error handler untuk Mongoose errors
4. Test semua endpoints — data tersimpan di MongoDB
5. Verifikasi di MongoDB Compass
6. Restart server — data tetap ada!

**Target:** API yang tersimpan di database, bukan memory.`,
  tantangan: 'Buat "database seeding" — script untuk populate initial data.',
  subTugas: [
    'Buat Mongoose models',
    'Refactor controllers',
    'Update error handling',
    'Test semua endpoints',
    'Verifikasi data persist',
  ],
  referensi: [
    { judul: 'Mongoose — Models', url: 'https://mongoosejs.com/docs/models.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Buat semua models
mkdir models
cat > models/User.js << 'EOF'
const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false }
}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);
EOF

cat > models/Task.js << 'EOF'
const mongoose = require("mongoose");
const taskSchema = new mongoose.Schema({
  judul: { type: String, required: true },
  deskripsi: String,
  status: { type: String, enum: ["pending", "in_progress", "done"], default: "pending" },
  prioritas: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });
module.exports = mongoose.model("Task", taskSchema);
EOF

# Refactor controllers untuk Mongoose
# (update controllers untuk import models dan pakai Mongoose queries)

# Test
node index.js
# POST /api/tasks → data tersimpan di MongoDB
# GET /api/tasks → data dari database`,
    title: 'REST API + Database',
    note: 'Refactor API in-memory ke MongoDB — data sekarang tersimpan permanen.',
    steps: [
      'Buat Mongoose models untuk semua resources.',
      'Refactor controllers untuk Mongoose.',
      'Update error handling untuk Mongoose errors.',
      'Test semua endpoints.',
      'Verifikasi data persist setelah restart.',
    ],
    checklist: [
      'Semua models terbuat',
      'Controllers pakai Mongoose',
      'Data tersimpan di MongoDB',
      'Data persist setelah restart',
      'Error handling untuk Mongoose errors',
    ],
  },
}),

/* ---------- HARI 141 ---------- */
CQ_DAY({
  hari: 141,
  judul: 'Latihan: User Database System I',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Sistem user: model User, register dengan hash.',
  teori: `
## User Database System — Register dengan MongoDB

Bangun sistem user dengan MongoDB — register, login, dan profile.

### User model dengan Mongoose

\`\`\`javascript
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  nama: { 
    type: String, 
    required: [true, "Nama wajib diisi"],
    trim: true,
    minlength: [3, "Nama minimal 3 karakter"]
  },
  email: { 
    type: String, 
    required: [true, "Email wajib diisi"],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Email tidak valid"]
  },
  password: { 
    type: String, 
    required: [true, "Password wajib diisi"],
    minlength: [6, "Password minimal 6 karakter"],
    select: false  // tidak include dalam query default
  },
  role: { 
    type: String, 
    enum: ["user", "admin"], 
    default: "user" 
  },
  aktif: { type: Boolean, default: true }
}, { timestamps: true });

// Hash password sebelum save
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Method untuk compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
\`\`\`

### Register controller

\`\`\`javascript
const User = require("../models/User");

exports.register = async (req, res, next) => {
  try {
    const { nama, email, password } = req.body;
    
    // Cek email duplikat
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ error: "Email sudah terdaftar" });
    }
    
    // Create user (password auto-hashed by pre-save hook)
    const user = await User.create({ nama, email, password });
    
    // Response tanpa password
    res.status(201).json({
      data: { id: user._id, nama: user.nama, email: user.email },
      message: "User berhasil didaftarkan"
    });
  } catch (err) {
    next(err);
  }
};
\`\`\`

### Test

\`\`\`bash
curl -X POST http://localhost:3000/api/users/register \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Raka","email":"raka@test.com","password":"secret123"}'
\`\`\`

> **User system** dengan MongoDB — password auto-hashed, validation built-in.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// models/User.js
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  nama: { 
    type: String, 
    required: [true, "Nama wajib diisi"],
    trim: true,
    minlength: [3, "Nama minimal 3 karakter"],
    maxlength: [50, "Nama maksimal 50 karakter"]
  },
  email: { 
    type: String, 
    required: [true, "Email wajib diisi"],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Email tidak valid"]
  },
  password: { 
    type: String, 
    required: [true, "Password wajib diisi"],
    minlength: [6, "Password minimal 6 karakter"],
    select: false
  },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  aktif: { type: Boolean, default: true }
}, { timestamps: true });

// Hash password sebelum save
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Method compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);

// controllers/userController.js
const User = require("../models/User");

exports.register = async (req, res, next) => {
  try {
    const { nama, email, password } = req.body;
    
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: "Email sudah terdaftar" });
    
    const user = await User.create({ nama, email, password });
    
    res.status(201).json({
      data: { id: user._id, nama: user.nama, email: user.email },
      message: "User berhasil didaftarkan"
    });
  } catch (err) { next(err); }
};`,
      penjelasan: 'User model dengan bcrypt hashing dan register controller.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Buat models/User.js dengan bcrypt hashing
2. Buat controllers/userController.js dengan register
3. Test register dengan data valid → 201
4. Test register email duplikat → 409
5. Test register data invalid → 400
6. Verifikasi di Compass — password tersimpan sebagai hash

**Target:** User registration dengan MongoDB dan password hashing.`,
  tantangan: 'Tambah "email verification" — field verified dan token verifikasi.',
  subTugas: [
    'Buat User model dengan validation',
    'Tambah bcrypt hashing pre-save',
    'Buat register controller',
    'Test register dengan berbagai cases',
    'Verifikasi password hashed',
  ],
  referensi: [
    { judul: 'Mongoose — Middleware', url: 'https://mongoosejs.com/docs/middleware.html' },
    { judul: 'bcrypt npm', url: 'https://www.npmjs.com/package/bcrypt' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api
npm install bcrypt

# Buat User model
cat > models/User.js << 'EOF'
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  nama: { type: String, required: true, trim: true, minlength: 3 },
  email: { type: String, required: true, unique: true, lowercase: true, match: [/^\S+@\S+\.\S+$/, "Email tidak valid"] },
  password: { type: String, required: true, minlength: 6, select: false },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  aktif: { type: Boolean, default: true }
}, { timestamps: true });

userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
EOF

# Buat user controller
cat > controllers/userController.js << 'EOF'
const User = require("../models/User");

exports.register = async (req, res, next) => {
  try {
    const { nama, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: "Email sudah terdaftar" });
    const user = await User.create({ nama, email, password });
    res.status(201).json({ data: { id: user._id, nama: user.nama, email: user.email } });
  } catch (err) { next(err); }
};
EOF

# Update routes
cat > routes/users.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/userController");
router.post("/register", c.register);
module.exports = router;
EOF

# Update index.js
echo 'app.use("/api/users", require("./routes/users"));' >> index.js

node index.js
# Test: curl -X POST http://localhost:3000/api/users/register -H "Content-Type: application/json" -d '{"nama":"Raka","email":"raka@test.com","password":"secret123"}'`,
    title: 'User Database System I',
    note: 'Buat User model dengan MongoDB dan bcrypt hashing.',
    steps: [
      'Buat User model dengan validation.',
      'Tambah bcrypt hashing pre-save.',
      'Buat register controller.',
      'Test register dengan berbagai cases.',
      'Verifikasi password hashed di Compass.',
    ],
    checklist: [
      'User model dengan validation berfungsi',
      'Password auto-hashed sebelum save',
      'Register berhasil → 201',
      'Email duplikat → 409',
      'Password tersimpan sebagai hash',
    ],
  },
}),

/* ---------- HARI 142 ---------- */
CQ_DAY({
  hari: 142,
  judul: 'Latihan: User Database System II',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'User system: login JWT + profile endpoint.',
  teori: `
## User Database System — Login & Profile

Kemarin register. Hari ini: login dengan JWT dan profile endpoint.

### Login controller

\`\`\`javascript
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const SECRET = process.env.JWT_SECRET || "rahasia";

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: "email dan password wajib" });
    }
    
    // Find user dengan password (select: false default)
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ error: "Email atau password salah" });
    }
    
    // Verify password
    const isValid = await user.comparePassword(password);
    if (!isValid) {
      return res.status(401).json({ error: "Email atau password salah" });
    }
    
    // Generate JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email, nama: user.nama },
      SECRET,
      { expiresIn: "1h" }
    );
    
    res.json({
      token,
      user: { id: user._id, nama: user.nama, email: user.email }
    });
  } catch (err) {
    next(err);
  }
};
\`\`\`

### Auth middleware

\`\`\`javascript
// middleware/auth.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const SECRET = process.env.JWT_SECRET || "rahasia";

exports.auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Token tidak ada" });
    }
    
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, SECRET);
    
    // Get user dari database
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ error: "User tidak ditemukan" });
    }
    
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tidak valid" });
  }
};
\`\`\`

### Profile endpoints

\`\`\`javascript
// GET /api/users/profile — get current user
exports.getProfile = async (req, res) => {
  res.json({ data: req.user });
};

// PUT /api/users/profile — update current user
exports.updateProfile = async (req, res, next) => {
  try {
    const { nama, email } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { nama, email },
      { new: true, runValidators: true }
    );
    res.json({ data: user });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/users/profile — delete current user
exports.deleteProfile = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.user._id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
\`\`\`

### Routes

\`\`\`javascript
const { auth } = require("../middleware/auth");

router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/profile", auth, controller.getProfile);
router.put("/profile", auth, controller.updateProfile);
router.delete("/profile", auth, controller.deleteProfile);
\`\`\`

> **User system lengkap** — register, login, JWT, protected routes, profile CRUD.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Complete user system ===

// controllers/userController.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const SECRET = process.env.JWT_SECRET || "rahasia";

exports.register = async (req, res, next) => {
  try {
    const { nama, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: "Email sudah terdaftar" });
    const user = await User.create({ nama, email, password });
    res.status(201).json({ data: { id: user._id, nama: user.nama, email: user.email } });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user) return res.status(401).json({ error: "Email atau password salah" });
    
    const isValid = await user.comparePassword(password);
    if (!isValid) return res.status(401).json({ error: "Email atau password salah" });
    
    const token = jwt.sign({ userId: user._id }, SECRET, { expiresIn: "1h" });
    res.json({ token, user: { id: user._id, nama: user.nama, email: user.email } });
  } catch (err) { next(err); }
};

exports.getProfile = async (req, res) => {
  res.json({ data: req.user });
};

exports.updateProfile = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.user._id, req.body, { new: true, runValidators: true });
    res.json({ data: user });
  } catch (err) { next(err); }
};

// middleware/auth.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const SECRET = process.env.JWT_SECRET || "rahasia";

exports.auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) return res.status(401).json({ error: "Token tidak ada" });
    const decoded = jwt.verify(authHeader.split(" ")[1], SECRET);
    const user = await User.findById(decoded.userId);
    if (!user) return res.status(401).json({ error: "User tidak ditemukan" });
    req.user = user;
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
router.put("/profile", auth, controller.updateProfile);
router.delete("/profile", auth, controller.deleteProfile);`,
      penjelasan: 'Complete user system: register, login, JWT, protected profile routes.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Update userController dengan login
2. Buat middleware/auth.js
3. Tambah protected routes (profile)
4. Test flow lengkap:
   - Register → 201
   - Login → 200 + token
   - GET /profile dengan token → 200
   - GET /profile tanpa token → 401
   - PUT /profile update data
   - DELETE /profile hapus user

**Target:** User system lengkap dengan auth dan profile CRUD.`,
  tantangan: 'Tambah "change password" — verify old password, hash new password.',
  subTugas: [
    'Buat login controller dengan JWT',
    'Buat auth middleware',
    'Protected routes untuk profile',
    'Test auth flow lengkap',
    'Tulis catatan: JWT best practices',
  ],
  referensi: [
    { judul: 'jsonwebtoken npm', url: 'https://www.npmjs.com/package/jsonwebtoken' },
    { judul: 'Mongoose — Middleware', url: 'https://mongoosejs.com/docs/middleware.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api
npm install jsonwebtoken

# Update user controller dengan login & profile
cat >> controllers/userController.js << 'EOF'

const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "rahasia";

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user) return res.status(401).json({ error: "Email atau password salah" });
    const valid = await user.comparePassword(password);
    if (!valid) return res.status(401).json({ error: "Email atau password salah" });
    const token = jwt.sign({ userId: user._id }, SECRET, { expiresIn: "1h" });
    res.json({ token, user: { id: user._id, nama: user.nama, email: user.email } });
  } catch (err) { next(err); }
};

exports.getProfile = async (req, res) => {
  res.json({ data: req.user });
};

exports.updateProfile = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.user._id, req.body, { new: true, runValidators: true });
    res.json({ data: user });
  } catch (err) { next(err); }
};

exports.deleteProfile = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.user._id);
    res.status(204).send();
  } catch (err) { next(err); }
};
EOF

# Buat auth middleware
cat > middleware/auth.js << 'EOF'
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const SECRET = process.env.JWT_SECRET || "rahasia";

exports.auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) return res.status(401).json({ error: "Token tidak ada" });
    const decoded = jwt.verify(authHeader.split(" ")[1], SECRET);
    const user = await User.findById(decoded.userId);
    if (!user) return res.status(401).json({ error: "User tidak ditemukan" });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tidak valid" });
  }
};
EOF

# Update routes
cat > routes/users.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/userController");
const { auth } = require("../middleware/auth");

router.post("/register", c.register);
router.post("/login", c.login);
router.get("/profile", auth, c.getProfile);
router.put("/profile", auth, c.updateProfile);
router.delete("/profile", auth, c.deleteProfile);
module.exports = router;
EOF

node index.js
# Test: register → login → profile dengan token`,
    title: 'User Database System II',
    note: 'Lengkapi user system dengan login JWT dan profile endpoints.',
    steps: [
      'Update userController dengan login.',
      'Buat auth middleware.',
      'Tambah protected routes.',
      'Test auth flow lengkap.',
      'Test profile CRUD.',
    ],
    checklist: [
      'Login menghasilkan JWT',
      'Auth middleware memverifikasi token',
      'GET /profile menampilkan user data',
      'PUT /profile update user',
      'DELETE /profile hapus user',
    ],
  },
}),

/* ---------- HARI 143 ---------- */
CQ_DAY({
  hari: 143,
  judul: 'Latihan: Notes Storage App I',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Notes API: CRUD notes per user.',
  teori: `
## Notes API — CRUD per User

Bangun Notes API dengan MongoDB — setiap user punya notes sendiri.

### Note model

\`\`\`javascript
const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  judul: { type: String, required: true, trim: true },
  isi: { type: String, required: true },
  warna: { type: String, default: "#FFC20E" },
  kategori: { type: String, enum: ["kerja", "pribadi", "ide", "belajar"], default: "ide" },
  pinned: { type: Boolean, default: false },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

module.exports = mongoose.model("Note", noteSchema);
\`\`\`

### Notes controller

\`\`\`javascript
const Note = require("../models/Note");

// GET /api/notes — notes milik user login
exports.getMyNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ authorId: req.user._id })
      .sort({ pinned: -1, updatedAt: -1 });
    res.json({ data: notes, total: notes.length });
  } catch (err) { next(err); }
};

// GET /api/notes/:id — detail note
exports.getNoteById = async (req, res, next) => {
  try {
    const note = await Note.findOne({ 
      _id: req.params.id, 
      authorId: req.user._id  // hanya milik sendiri!
    });
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    res.json({ data: note });
  } catch (err) { next(err); }
};

// POST /api/notes — create note
exports.createNote = async (req, res, next) => {
  try {
    const note = await Note.create({
      ...req.body,
      authorId: req.user._id
    });
    res.status(201).json({ data: note });
  } catch (err) { next(err); }
};

// PUT /api/notes/:id — update note
exports.updateNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, authorId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    res.json({ data: note });
  } catch (err) { next(err); }
};

// DELETE /api/notes/:id — delete note
exports.deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      authorId: req.user._id
    });
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    res.status(204).send();
  } catch (err) { next(err); }
};
\`\`\`

### Routes

\`\`\`javascript
const { auth } = require("../middleware/auth");

router.get("/", auth, controller.getMyNotes);
router.get("/:id", auth, controller.getNoteById);
router.post("/", auth, controller.createNote);
router.put("/:id", auth, controller.updateNote);
router.delete("/:id", auth, controller.deleteNote);
\`\`\`

> **Notes per user** — setiap user hanya bisa akses notes miliknya sendiri.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Notes API lengkap ===

// models/Note.js
const mongoose = require("mongoose");
const noteSchema = new mongoose.Schema({
  judul: { type: String, required: true, trim: true },
  isi: { type: String, required: true },
  warna: { type: String, default: "#FFC20E" },
  kategori: { type: String, enum: ["kerja", "pribadi", "ide", "belajar"], default: "ide" },
  pinned: { type: Boolean, default: false },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });
module.exports = mongoose.model("Note", noteSchema);

// controllers/noteController.js
const Note = require("../models/Note");

exports.getMyNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ authorId: req.user._id })
      .sort({ pinned: -1, updatedAt: -1 });
    res.json({ data: notes, total: notes.length });
  } catch (err) { next(err); }
};

exports.getNoteById = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, authorId: req.user._id });
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    res.json({ data: note });
  } catch (err) { next(err); }
};

exports.createNote = async (req, res, next) => {
  try {
    const note = await Note.create({ ...req.body, authorId: req.user._id });
    res.status(201).json({ data: note });
  } catch (err) { next(err); }
};

exports.updateNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, authorId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    res.json({ data: note });
  } catch (err) { next(err); }
};

exports.deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, authorId: req.user._id });
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    res.status(204).send();
  } catch (err) { next(err); }
};

// routes/notes.js
const { auth } = require("../middleware/auth");
router.get("/", auth, controller.getMyNotes);
router.get("/:id", auth, controller.getNoteById);
router.post("/", auth, controller.createNote);
router.put("/:id", auth, controller.updateNote);
router.delete("/:id", auth, controller.deleteNote);`,
      penjelasan: 'Notes API dengan CRUD per user — ownership check untuk setiap operasi.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Buat models/Note.js
2. Buat controllers/noteController.js
3. Buat routes/notes.js dengan auth
4. Test CRUD notes dengan token
5. Test akses notes user lain → 404
6. Verifikasi notes di Compass

**Target:** Notes API dengan CRUD per user yang aman.`,
  tantangan: 'Tambah "shared notes" — notes bisa di-share dengan user lain.',
  subTugas: [
    'Buat Note model',
    'Buat notes controller dengan ownership check',
    'Auth untuk semua endpoints',
    'Test CRUD per user',
    'Test akses notes orang lain',
  ],
  referensi: [
    { judul: 'Mongoose — Models', url: 'https://mongoosejs.com/docs/models.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Buat Note model
cat > models/Note.js << 'EOF'
const mongoose = require("mongoose");
const noteSchema = new mongoose.Schema({
  judul: { type: String, required: true, trim: true },
  isi: { type: String, required: true },
  warna: { type: String, default: "#FFC20E" },
  kategori: { type: String, enum: ["kerja", "pribadi", "ide", "belajar"], default: "ide" },
  pinned: { type: Boolean, default: false },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });
module.exports = mongoose.model("Note", noteSchema);
EOF

# Buat note controller
cat > controllers/noteController.js << 'EOF'
const Note = require("../models/Note");

exports.getMyNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ authorId: req.user._id }).sort({ pinned: -1, updatedAt: -1 });
    res.json({ data: notes, total: notes.length });
  } catch (err) { next(err); }
};

exports.getNoteById = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, authorId: req.user._id });
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    res.json({ data: note });
  } catch (err) { next(err); }
};

exports.createNote = async (req, res, next) => {
  try {
    const note = await Note.create({ ...req.body, authorId: req.user._id });
    res.status(201).json({ data: note });
  } catch (err) { next(err); }
};

exports.updateNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, authorId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    res.json({ data: note });
  } catch (err) { next(err); }
};

exports.deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, authorId: req.user._id });
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    res.status(204).send();
  } catch (err) { next(err); }
};
EOF

# Buat notes route
cat > routes/notes.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/noteController");
const { auth } = require("../middleware/auth");

router.get("/", auth, c.getMyNotes);
router.get("/:id", auth, c.getNoteById);
router.post("/", auth, c.createNote);
router.put("/:id", auth, c.updateNote);
router.delete("/:id", auth, c.deleteNote);
module.exports = router;
EOF

# Update index.js
echo 'app.use("/api/notes", require("./routes/notes"));' >> index.js

node index.js
# Test: login → GET /api/notes dengan token`,
    title: 'Notes Storage App I',
    note: 'Buat Notes API dengan CRUD per user di MongoDB.',
    steps: [
      'Buat Note model.',
      'Buat noteController dengan ownership check.',
      'Buat notes routes dengan auth.',
      'Test CRUD notes dengan token.',
      'Test akses notes user lain → 404.',
    ],
    checklist: [
      'GET /api/notes menampilkan notes user',
      'POST /api/notes membuat note',
      'PUT /api/notes/:id update note',
      'DELETE /api/notes/:id hapus note',
      'Notes user lain tidak bisa diakses',
    ],
  },
}),

/* ---------- HARI 144 ---------- */
CQ_DAY({
  hari: 144,
  judul: 'Latihan: Notes Storage App II',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Notes: categories, search, pin important.',
  teori: `
## Notes API — Categories, Search & Pin

Kemarin CRUD dasar. Hari ini: categories, search, dan pin functionality.

### Enhanced note model

\`\`\`javascript
const noteSchema = new mongoose.Schema({
  judul: { type: String, required: true, trim: true },
  isi: { type: String, required: true },
  warna: { type: String, default: "#FFC20E" },
  kategori: { type: String, enum: ["kerja", "pribadi", "ide", "belajar"], default: "ide" },
  pinned: { type: Boolean, default: false },
  tags: [String],
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

// Index untuk search
noteSchema.index({ judul: "text", isi: "text" });
noteSchema.index({ authorId: 1, kategori: 1 });
\`\`\`

### Filtered notes

\`\`\`javascript
// GET /api/notes?kategori=ide&pinned=true&search=react
exports.getMyNotes = async (req, res, next) => {
  try {
    const { kategori, pinned, search, sort } = req.query;
    const query = { authorId: req.user._id };
    
    if (kategori) query.kategori = kategori;
    if (pinned !== undefined) query.pinned = pinned === "true";
    if (search) {
      query.$or = [
        { judul: { $regex: search, $options: "i" } },
        { isi: { $regex: search, $options: "i" } }
      ];
    }
    
    const notes = await Note.find(query)
      .sort({ pinned: -1, updatedAt: -1 })
      .limit(50);
    
    res.json({ data: notes, total: notes.length });
  } catch (err) { next(err); }
};
\`\`\`

### Toggle pin

\`\`\`javascript
// PATCH /api/notes/:id/pin — toggle pin status
exports.togglePin = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, authorId: req.user._id });
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    
    note.pinned = !note.pinned;
    await note.save();
    
    res.json({ data: note, message: note.pinned ? "Note di-pin" : "Note di-unpin" });
  } catch (err) { next(err); }
};
\`\`\`

### Categories stats

\`\`\`javascript
// GET /api/notes/stats — statistics per category
exports.getNoteStats = async (req, res, next) => {
  try {
    const stats = await Note.aggregate([
      { $match: { authorId: req.user._id } },
      { $group: { _id: "$kategori", count: { $sum: 1 } } }
    ]);
    
    res.json({ data: stats });
  } catch (err) { next(err); }
};
\`\`\`

### Routes

\`\`\`javascript
router.get("/", auth, controller.getMyNotes);
router.get("/stats", auth, controller.getNoteStats);
router.patch("/:id/pin", auth, controller.togglePin);
\`\`\`

> **Notes dengan categories & search** — lebih powerful dan user-friendly!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Enhanced notes controller ===
const Note = require("../models/Note");

exports.getMyNotes = async (req, res, next) => {
  try {
    const { kategori, pinned, search, sort } = req.query;
    const query = { authorId: req.user._id };
    
    if (kategori) query.kategori = kategori;
    if (pinned !== undefined) query.pinned = pinned === "true";
    if (search) {
      query.$or = [
        { judul: { $regex: search, $options: "i" } },
        { isi: { $regex: search, $options: "i" } }
      ];
    }
    
    let sortQuery = { pinned: -1, updatedAt: -1 };
    if (sort === "created") sortQuery = { createdAt: -1 };
    if (sort === "judul") sortQuery = { judul: 1 };
    
    const notes = await Note.find(query).sort(sortQuery).limit(50);
    res.json({ data: notes, total: notes.length });
  } catch (err) { next(err); }
};

exports.togglePin = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, authorId: req.user._id });
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    note.pinned = !note.pinned;
    await note.save();
    res.json({ data: note });
  } catch (err) { next(err); }
};

exports.getNoteStats = async (req, res, next) => {
  try {
    const stats = await Note.aggregate([
      { $match: { authorId: req.user._id } },
      { $group: { _id: "$kategori", count: { $sum: 1 } } }
    ]);
    res.json({ data: stats });
  } catch (err) { next(err); }
};

// routes/notes.js
router.get("/", auth, controller.getMyNotes);
router.get("/stats", auth, controller.getNoteStats);
router.patch("/:id/pin", auth, controller.togglePin);`,
      penjelasan: 'Enhanced notes: categories, search, pin, stats.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Update Note model dengan tags dan indexes
2. Update controller dengan filtering (kategori, pinned, search)
3. Tambah togglePin endpoint
4. Tambah stats endpoint
5. Test: GET /api/notes?kategori=ide
6. Test: GET /api/notes?search=react
7. Test: PATCH /api/notes/:id/pin
8. Test: GET /api/notes/stats

**Target:** Notes API dengan categories, search, dan pin functionality.`,
  tantangan: 'Buat "trash" — notes yang dihapus masuk trash dulu, bisa restore.',
  subTugas: [
    'Update Note model dengan tags',
    'Filtering by kategori/pinned/search',
    'Toggle pin endpoint',
    'Stats endpoint per category',
    'Text index untuk search',
  ],
  referensi: [
    { judul: 'Mongoose — Queries', url: 'https://mongoosejs.com/docs/queries.html' },
    { judul: 'MongoDB — Text Search', url: 'https://www.mongodb.com/docs/manual/text-search/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Update Note model dengan tags dan indexes
cat > models/Note.js << 'EOF'
const mongoose = require("mongoose");
const noteSchema = new mongoose.Schema({
  judul: { type: String, required: true, trim: true },
  isi: { type: String, required: true },
  warna: { type: String, default: "#FFC20E" },
  kategori: { type: String, enum: ["kerja", "pribadi", "ide", "belajar"], default: "ide" },
  pinned: { type: Boolean, default: false },
  tags: [String],
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

noteSchema.index({ judul: "text", isi: "text" });
noteSchema.index({ authorId: 1, kategori: 1 });
module.exports = mongoose.model("Note", noteSchema);
EOF

# Update controller dengan filtering
cat >> controllers/noteController.js << 'EOF'

exports.getNoteStats = async (req, res, next) => {
  try {
    const stats = await Note.aggregate([
      { $match: { authorId: req.user._id } },
      { $group: { _id: "$kategori", count: { $sum: 1 } } }
    ]);
    res.json({ data: stats });
  } catch (err) { next(err); }
};

exports.togglePin = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, authorId: req.user._id });
    if (!note) return res.status(404).json({ error: "Note tidak ditemukan" });
    note.pinned = !note.pinned;
    await note.save();
    res.json({ data: note });
  } catch (err) { next(err); }
};
EOF

# Update routes
cat > routes/notes.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/noteController");
const { auth } = require("../middleware/auth");

router.get("/", auth, c.getMyNotes);
router.get("/stats", auth, c.getNoteStats);
router.get("/:id", auth, c.getNoteById);
router.post("/", auth, c.createNote);
router.put("/:id", auth, c.updateNote);
router.delete("/:id", auth, c.deleteNote);
router.patch("/:id/pin", auth, c.togglePin);
module.exports = router;
EOF

node index.js
# Test: GET /api/notes?kategori=ide&search=react
# Test: PATCH /api/notes/:id/pin
# Test: GET /api/notes/stats`,
    title: 'Notes Storage App II',
    note: 'Tambah categories, search, pin, dan stats ke Notes API.',
    steps: [
      'Update Note model dengan tags dan indexes.',
      'Update controller dengan filtering.',
      'Tambah togglePin dan stats endpoints.',
      'Test filtering, search, pin, stats.',
    ],
    checklist: [
      'Filter by kategori berfungsi',
      'Search notes berfungsi',
      'Toggle pin berfungsi',
      'Stats per category berfungsi',
      'Text index untuk search',
    ],
  },
}),

/* ---------- HARI 145 ---------- */
CQ_DAY({
  hari: 145,
  judul: 'Pagination & Filtering',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: '?page=&limit= dan query filter dinamis.',
  teori: `
## Pagination & Filtering — API yang Scalable

Untuk data yang banyak — pagination dan filtering dinamis sangat penting.

### Pagination

\`\`\`javascript
// GET /api/tasks?page=1&limit=10
exports.getAllTasks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const query = {};
    if (req.query.status) query.status = req.query.status;
    
    const [tasks, total] = await Promise.all([
      Task.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Task.countDocuments(query)
    ]);
    
    res.json({
      data: tasks,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (err) { next(err); }
};
\`\`\`

### Cursor-based pagination (lebih efisien)

\`\`\`javascript
// GET /api/tasks?cursor=xxx&limit=10
exports.getTasksCursor = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const cursor = req.query.cursor;
    
    const query = {};
    if (cursor) {
      query._id = { $gt: new mongoose.Types.ObjectId(cursor) };
    }
    
    const tasks = await Task.find(query)
      .sort({ _id: 1 })
      .limit(limit + 1);  // +1 untuk cek hasNext
    
    const hasNext = tasks.length > limit;
    const data = hasNext ? tasks.slice(0, limit) : tasks;
    const nextCursor = hasNext ? data[data.length - 1]._id : null;
    
    res.json({ data, nextCursor, hasNext });
  } catch (err) { next(err); }
};
\`\`\`

### Dynamic filtering

\`\`\`javascript
// Filter builder — dinamis berdasarkan query params
exports.getFilteredTasks = async (req, res, next) => {
  try {
    const { status, prioritas, kategori, dueBefore, dueAfter, search, tags } = req.query;
    const query = {};
    
    // Exact match filters
    if (status) query.status = status;
    if (prioritas) query.prioritas = prioritas;
    if (kategori) query.kategori = kategori;
    
    // Range filters
    if (dueBefore || dueAfter) {
      query.dueDate = {};
      if (dueBefore) query.dueDate.$lte = new Date(dueBefore);
      if (dueAfter) query.dueDate.$gte = new Date(dueAfter);
    }
    
    // Array filters
    if (tags) {
      const tagArray = tags.split(",");
      query.tags = { $in: tagArray };
    }
    
    // Search
    if (search) {
      query.$or = [
        { judul: { $regex: search, $options: "i" } },
        { deskripsi: { $regex: search, $options: "i" } }
      ];
    }
    
    const tasks = await Task.find(query)
      .sort({ createdAt: -1 })
      .limit(50);
    
    res.json({ data: tasks, total: tasks.length });
  } catch (err) { next(err); }
};
\`\`\`

### Sorting options

\`\`\`javascript
// GET /api/tasks?sort=dueDate&order=desc
const sortField = req.query.sort || "createdAt";
const sortOrder = req.query.order === "desc" ? -1 : 1;
const tasks = await Task.find(query).sort({ [sortField]: sortOrder });
\`\`\`

> **Pagination & filtering** membuat API scalable — handle ribuan records dengan efisien.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Pagination & Filtering ===
const Task = require("../models/Task");
const mongoose = require("mongoose");

// Offset-based pagination
exports.getAllTasks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 10, 100);  // max 100
    const skip = (page - 1) * limit;
    
    const query = {};
    // Add filters...
    
    const [tasks, total] = await Promise.all([
      Task.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Task.countDocuments(query)
    ]);
    
    res.json({
      data: tasks,
      pagination: {
        page, limit, total,
        pages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (err) { next(err); }
};

// Cursor-based pagination
exports.getTasksCursor = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const cursor = req.query.cursor;
    
    const query = {};
    if (cursor) {
      query._id = { $gt: new mongoose.Types.ObjectId(cursor) };
    }
    
    const tasks = await Task.find(query).sort({ _id: 1 }).limit(limit + 1);
    const hasNext = tasks.length > limit;
    const data = hasNext ? tasks.slice(0, limit) : tasks;
    const nextCursor = hasNext ? data[data.length - 1]._id : null;
    
    res.json({ data, nextCursor, hasNext });
  } catch (err) { next(err); }
};`,
      penjelasan: 'Pagination (offset & cursor) dan dynamic filtering untuk scalable API.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Implement offset-based pagination
2. Test: GET /api/tasks?page=1&limit=5
3. Test: GET /api/tasks?page=2&limit=5
4. Implement cursor-based pagination
5. Test dynamic filtering dengan multiple params
6. Test sorting dengan ?sort=dueDate&order=desc

**Target:** API dengan pagination dan filtering yang scalable.`,
  tantangan: 'Buat "infinite scroll" pagination — return nextCursor untuk load more.',
  subTugas: [
    'Implement offset-based pagination',
    'Implement cursor-based pagination',
    'Dynamic filtering dengan query params',
    'Sorting options',
    'Test pagination edge cases',
  ],
  referensi: [
    { judul: 'MongoDB — Skip & Limit', url: 'https://www.mongodb.com/docs/manual/reference/method/cursor.skip/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Update controller dengan pagination
cat > controllers/taskController.js << 'EOF'
const Task = require("../models/Task");

exports.getAllTasks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 10, 100);
    const skip = (page - 1) * limit;
    
    const query = {};
    if (req.query.status) query.status = req.query.status;
    if (req.query.search) query.judul = { $regex: req.query.search, $options: "i" };
    
    const [tasks, total] = await Promise.all([
      Task.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Task.countDocuments(query)
    ]);
    
    res.json({
      data: tasks,
      pagination: { page, limit, total, pages: Math.ceil(total / limit), hasNext: page < Math.ceil(total / limit), hasPrev: page > 1 }
    });
  } catch (err) { next(err); }
};
EOF

node index.js
# Test: http://localhost:3000/api/tasks?page=1&limit=5
# Test: http://localhost:3000/api/tasks?page=2&limit=5
# Test: http://localhost:3000/api/tasks?status=pending&limit=10`,
    title: 'Pagination & Filtering',
    note: 'Implement pagination dan dynamic filtering untuk scalable API.',
    steps: [
      'Implement offset-based pagination.',
      'Test page dan limit params.',
      'Implement dynamic filtering.',
      'Test sorting options.',
      'Test pagination edge cases.',
    ],
    checklist: [
      'Pagination berfungsi',
      'Filter dinamis berfungsi',
      'Sorting berfungsi',
      'Response include pagination info',
      'Edge cases ter-handle',
    ],
  },
}),

/* ---------- HARI 146 ---------- */
CQ_DAY({
  hari: 146,
  judul: 'Aggregation Basics',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Pipeline aggregation: $group, $match, $sort untuk statistik.',
  teori: `
## Aggregation Pipeline — Analisis Data

Aggregation adalah cara powerful untuk analisis data di MongoDB — seperti SQL GROUP BY tapi lebih fleksibel.

### Pipeline stages

\`\`\`javascript
// $match — filter documents
{ $match: { status: "pending" } }

// $group — group dan aggregate
{ $group: { 
  _id: "$status", 
  count: { $sum: 1 },
  avgPrioritas: { $avg: "$prioritas" }
}}

// $sort — sort results
{ $sort: { count: -1 } }

// $project — select fields
{ $project: { judul: 1, status: 1, _id: 0 } }

// $limit — limit results
{ $limit: 10 }

// $lookup — "JOIN" collections
{ $lookup: {
  from: "users",
  localField: "authorId",
  foreignField: "_id",
  as: "author"
}}
\`\`\`

### Contoh: Statistics

\`\`\`javascript
// Stats by status
const stats = await Task.aggregate([
  { $match: { authorId: req.user._id } },
  { $group: {
    _id: "$status",
    count: { $sum: 1 },
    avgPrioritas: { $avg: "$prioritas" }
  }},
  { $sort: { count: -1 } }
]);

// Stats by kategori
const kategoriStats = await Task.aggregate([
  { $match: { authorId: req.user._id } },
  { $group: { _id: "$kategori", count: { $sum: 1 } } }
]);

// Tasks per day (last 7 days)
const dailyTasks = await Task.aggregate([
  { $match: { 
    authorId: req.user._id,
    createdAt: { $gte: new Date(Date.now() - 7*24*60*60*1000) }
  }},
  { $group: {
    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
    count: { $sum: 1 }
  }},
  { $sort: { _id: 1 } }
]);
\`\`\`

### $lookup — Join collections

\`\`\`javascript
// Posts dengan author info
const posts = await Post.aggregate([
  { $lookup: {
    from: "users",
    localField: "authorId",
    foreignField: "_id",
    as: "author"
  }},
  { $unwind: "$author" },  // flatten array
  { $project: {
    judul: 1,
    "author.nama": 1,
    "author.email": 1
  }}
]);
\`\`\`

### $facet — multiple aggregations

\`\`\`javascript
// Stats dan data dalam satu query
const result = await Task.aggregate([
  { $facet: {
    stats: [
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ],
    recent: [
      { $sort: { createdAt: -1 } },
      { $limit: 5 }
    ]
  }}
]);
\`\`\`

> **Aggregation** adalah tool powerful untuk data analysis — statistics, reports, dashboards.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Aggregation examples ===
const Task = require("../models/Task");

// Stats by status
exports.getStats = async (req, res, next) => {
  try {
    const stats = await Task.aggregate([
      { $match: { authorId: req.user._id } },
      { $group: {
        _id: "$status",
        count: { $sum: 1 },
        avgPrioritas: { $avg: "$prioritas" }
      }},
      { $sort: { count: -1 } }
    ]);
    res.json({ data: stats });
  } catch (err) { next(err); }
};

// Tasks per day (last 7 days)
exports.getDailyTasks = async (req, res, next) => {
  try {
    const sevenDaysAgo = new Date(Date.now() - 7*24*60*60*1000);
    const daily = await Task.aggregate([
      { $match: { 
        authorId: req.user._id,
        createdAt: { $gte: sevenDaysAgo }
      }},
      { $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        count: { $sum: 1 }
      }},
      { $sort: { _id: 1 } }
    ]);
    res.json({ data: daily });
  } catch (err) { next(err); }
};

// Posts dengan author (lookup)
exports.getPostsWithAuthor = async (req, res, next) => {
  try {
    const posts = await Post.aggregate([
      { $lookup: {
        from: "users",
        localField: "authorId",
        foreignField: "_id",
        as: "author"
      }},
      { $unwind: "$author" },
      { $project: {
        judul: 1,
        isi: 1,
        "author.nama": 1,
        "author.email": 1,
        createdAt: 1
      }}
    ]);
    res.json({ data: posts });
  } catch (err) { next(err); }
};`,
      penjelasan: 'Aggregation pipeline: $match, $group, $sort, $lookup untuk data analysis.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Buat aggregation untuk stats by status
2. Buat aggregation untuk tasks per day
3. Buat aggregation untuk stats by kategori
4. Buat aggregation dengan $lookup untuk posts + author
5. Buat aggregation dengan $facet untuk multiple results
6. Test semua aggregation endpoints

**Target:** paham aggregation pipeline dan bisa buat statistics endpoints.`,
  tantangan: 'Buat "top users" — users dengan posts terbanyak.',
  subTugas: [
    'Pahami aggregation pipeline',
    'Pakai $match untuk filter',
    'Pakai $group untuk agregasi',
    'Pakai $lookup untuk join',
    'Pakai $facet untuk multiple results',
  ],
  referensi: [
    { judul: 'MongoDB — Aggregation', url: 'https://www.mongodb.com/docs/manual/aggregation/' },
    { judul: 'MongoDB — $group', url: 'https://www.mongodb.com/docs/manual/reference/operator/aggregation/group/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Update controller dengan aggregation
cat >> controllers/taskController.js << 'EOF'

exports.getStats = async (req, res, next) => {
  try {
    const stats = await Task.aggregate([
      { $match: { authorId: req.user._id } },
      { $group: { _id: "$status", count: { $sum: 1 }, avgPrioritas: { $avg: "$prioritas" } } },
      { $sort: { count: -1 } }
    ]);
    res.json({ data: stats });
  } catch (err) { next(err); }
};

exports.getDailyTasks = async (req, res, next) => {
  try {
    const sevenDaysAgo = new Date(Date.now() - 7*24*60*60*1000);
    const daily = await Task.aggregate([
      { $match: { authorId: req.user._id, createdAt: { $gte: sevenDaysAgo } } },
      { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    res.json({ data: daily });
  } catch (err) { next(err); }
};
EOF

# Update routes
echo 'router.get("/stats", auth, c.getStats);' >> routes/tasks.js
echo 'router.get("/daily", auth, c.getDailyTasks);' >> routes/tasks.js

node index.js
# Test: http://localhost:3000/api/tasks/stats
# Test: http://localhost:3000/api/tasks/daily`,
    title: 'Aggregation Basics',
    note: 'Implement aggregation pipeline untuk statistics dan data analysis.',
    steps: [
      'Buat aggregation untuk stats by status.',
      'Buat aggregation untuk tasks per day.',
      'Buat aggregation dengan $lookup.',
      'Test semua aggregation endpoints.',
    ],
    checklist: [
      '$match untuk filter berfungsi',
      '$group untuk agregasi berfungsi',
      '$sort untuk sorting berfungsi',
      '$lookup untuk join berfungsi',
      'Stats endpoints menampilkan data',
    ],
  },
}),

/* ---------- HARI 147 ---------- */
CQ_DAY({
  hari: 147,
  judul: 'Error Handling & Validation',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Validasi Mongoose + error middleware yang konsisten.',
  teori: `
## Error Handling & Validation — API yang Robust

Validasi input dan error handling yang konsisten membuat API production-ready.

### Mongoose validation

\`\`\`javascript
const taskSchema = new mongoose.Schema({
  judul: { 
    type: String, 
    required: [true, "Judul wajib diisi"],
    trim: true,
    minlength: [3, "Judul minimal 3 karakter"],
    maxlength: [100, "Judul maksimal 100 karakter"]
  },
  status: { 
    type: String, 
    enum: ["pending", "in_progress", "done"],
    default: "pending" 
  },
  prioritas: { 
    type: Number, 
    min: [1, "Prioritas minimal 1"],
    max: [5, "Prioritas maksimal 5"],
    default: 3 
  },
  dueDate: { 
    type: Date,
    validate: {
      validator: function(v) {
        return !v || v > new Date();  // dueDate harus di masa depan
      },
      message: "Due date harus di masa depan"
    }
  }
});
\`\`\`

### Error handling middleware

\`\`\`javascript
// middleware/errorHandler.js
exports.errorHandler = (err, req, res, next) => {
  console.error("Error:", err);
  
  // Mongoose validation error
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ 
      error: "Validation failed", 
      details: errors 
    });
  }
  
  // Mongoose cast error (invalid ObjectId)
  if (err.name === "CastError") {
    return res.status(400).json({ error: "ID tidak valid" });
  }
  
  // Duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({ error: \`\${field} sudah digunakan\` });
  }
  
  // JWT error
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ error: "Token tidak valid" });
  }
  if (err.name === "TokenExpiredError") {
    return res.status(401).json({ error: "Token expired" });
  }
  
  // Default error
  res.status(err.status || 500).json({ 
    error: err.message || "Internal server error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack })
  });
};
\`\`\`

### Async error handling

\`\`\`javascript
// Express 4 tidak catch async errors otomatis
// Solusi: wrap async functions
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Pakai di routes
router.post("/", asyncHandler(controller.createTask));
router.put("/:id", asyncHandler(controller.updateTask));
\`\`\`

### Custom error classes

\`\`\`javascript
// utils/errors.js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

class ValidationError extends AppError {
  constructor(message) {
    super(message, 400);
  }
}

class NotFoundError extends AppError {
  constructor(resource) {
    super(\`\${resource} tidak ditemukan\`, 404);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(message, 401);
  }
}

module.exports = { AppError, ValidationError, NotFoundError, UnauthorizedError };
\`\`\`

### Pakai di controller

\`\`\`javascript
const { NotFoundError, ValidationError } = require("../utils/errors");

exports.getTaskById = async (req, res, next) => {
  const task = await Task.findById(req.params.id);
  if (!task) throw new NotFoundError("Task");
  res.json({ data: task });
};
\`\`\`

> **Error handling yang baik** = API yang reliable dan debuggable!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Error handling lengkap ===

// utils/errors.js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

class ValidationError extends AppError {
  constructor(message, details = null) {
    super(message, 400);
    this.details = details;
  }
}

class NotFoundError extends AppError {
  constructor(resource) {
    super(\`\${resource} tidak ditemukan\`, 404);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(message, 401);
  }
}

class ForbiddenError extends AppError {
  constructor(message = "Forbidden") {
    super(message, 403);
  }
}

module.exports = { AppError, ValidationError, NotFoundError, UnauthorizedError, ForbiddenError };

// middleware/errorHandler.js
const { AppError } = require("../utils/errors");

exports.errorHandler = (err, req, res, next) => {
  console.error("Error:", err);
  
  // Known errors
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      error: err.message,
      ...(err.details && { details: err.details })
    });
  }
  
  // Mongoose errors
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ error: "Validation failed", details: errors });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ error: "ID tidak valid" });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: "Data sudah ada" });
  }
  
  // JWT errors
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ error: "Token tidak valid" });
  }
  if (err.name === "TokenExpiredError") {
    return res.status(401).json({ error: "Token expired" });
  }
  
  // Default
  res.status(500).json({ error: "Internal server error" });
};

// utils/asyncHandler.js
exports.asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};`,
      penjelasan: 'Error handling lengkap: custom error classes, Mongoose errors, JWT errors.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Buat utils/errors.js dengan custom error classes
2. Buat middleware/errorHandler.js
3. Buat utils/asyncHandler.js
4. Update controllers untuk pakai asyncHandler
5. Update controllers untuk throw custom errors
6. Test: invalid ID → 400, not found → 404, validation → 400
7. Test: duplicate email → 409

**Target:** Error handling yang robust dan konsisten.`,
  tantangan: 'Buat "error logging" — simpan errors ke file atau service.',
  subTugas: [
    'Buat custom error classes',
    'Buat error handler middleware',
    'Buat async handler wrapper',
    'Update controllers untuk error handling',
    'Test semua error cases',
  ],
  referensi: [
    { judul: 'Express — Error handling', url: 'https://expressjs.com/en/guide/error-handling.html' },
    { judul: 'Mongoose — Validation', url: 'https://mongoosejs.com/docs/validation.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Buat utils folder
mkdir -p utils

# Buat errors.js
cat > utils/errors.js << 'EOF'
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}
class ValidationError extends AppError {
  constructor(message, details = null) { super(message, 400); this.details = details; }
}
class NotFoundError extends AppError {
  constructor(resource) { super(resource + " tidak ditemukan", 404); }
}
class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") { super(message, 401); }
}
module.exports = { AppError, ValidationError, NotFoundError, UnauthorizedError };
EOF

# Buat asyncHandler
cat > utils/asyncHandler.js << 'EOF'
exports.asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
EOF

# Buat error handler
cat > middleware/errorHandler.js << 'EOF'
const { AppError } = require("../utils/errors");

exports.errorHandler = (err, req, res, next) => {
  console.error("Error:", err);
  
  if (err.isOperational) {
    return res.status(err.statusCode).json({ error: err.message, ...(err.details && { details: err.details }) });
  }
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ error: "Validation failed", details: errors });
  }
  if (err.name === "CastError") return res.status(400).json({ error: "ID tidak valid" });
  if (err.code === 11000) return res.status(409).json({ error: "Data sudah ada" });
  
  res.status(500).json({ error: "Internal server error" });
};
EOF

# Update index.js — tambah error handler di akhir
# app.use(require("./middleware/errorHandler").errorHandler);

# Update controllers untuk pakai asyncHandler
# (wrap semua async functions)

node index.js
# Test: invalid ID → 400
# Test: not found → 404
# Test: validation error → 400`,
    title: 'Error Handling & Validation',
    note: 'Implement error handling yang robust dengan custom error classes.',
    steps: [
      'Buat custom error classes.',
      'Buat error handler middleware.',
      'Buat async handler wrapper.',
      'Update controllers untuk error handling.',
      'Test semua error cases.',
    ],
    checklist: [
      'Custom error classes terbuat',
      'Error handler middleware aktif',
      'Async errors ter-handle',
      'Mongoose errors ter-handle',
      'JWT errors ter-handle',
      'Error responses konsisten',
    ],
  },
}),

/* ---------- HARI 148 ---------- */
CQ_DAY({
  hari: 148,
  judul: 'Seed Data & Backup',
  jenis: 'latihan',
  durasiMenit: 35,
  tujuan: 'Script seed data + backup database (mongodump/mongoexport).',
  teori: `
## Seed Data & Backup — Manage Database

Script untuk populate initial data dan backup database.

### Seed script

\`\`\`javascript
// seed.js — populate initial data
const mongoose = require("mongoose");
const User = require("./models/User");
const Task = require("./models/Task");
require("dotenv").config();

const users = [
  { nama: "Admin", email: "admin@test.com", password: "admin123", role: "admin" },
  { nama: "Raka", email: "raka@test.com", password: "user123" },
  { nama: "Sari", email: "sari@test.com", password: "user123" },
];

const tasks = [
  { judul: "Belajar React", status: "in_progress", prioritas: "high", authorEmail: "raka@test.com" },
  { judul: "Setup database", status: "pending", prioritas: "medium", authorEmail: "raka@test.com" },
  { judul: "Deploy API", status: "done", prioritas: "low", authorEmail: "sari@test.com" },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");
    
    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});
    
    // Create users
    const createdUsers = await User.insertMany(users);
    console.log(\`Created \${createdUsers.length} users\`);
    
    // Create tasks dengan authorId
    const userMap = {};
    createdUsers.forEach(u => userMap[u.email] = u._id);
    
    const tasksWithAuthor = tasks.map(t => ({
      ...t,
      authorId: userMap[t.authorEmail]
    }));
    
    await Task.insertMany(tasksWithAuthor);
    console.log(\`Created \${tasks.length} tasks\`);
    
    console.log("✅ Seed completed!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}

seed();
\`\`\`

Jalankan:
\`\`\`bash
node seed.js
# atau dengan npm script
npm run seed
\`\`\`

### Backup dengan mongodump

\`\`\`bash
# Backup seluruh database
mongodump --uri="mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net" --out=./backup

# Backup specific database
mongodump --uri="mongodb+srv://..." --db=codequest --out=./backup

# Restore
mongorestore --uri="mongodb+srv://..." --db=codequest ./backup/codequest
\`\`\`

### Export/import dengan mongoexport

\`\`\`bash
# Export collection ke JSON
mongoexport --uri="mongodb+srv://..." --db=codequest --collection=users --out=users.json

# Export ke CSV
mongoexport --uri="mongodb+srv://..." --db=codequest --collection=tasks --type=csv --out=tasks.csv
\`\`\`

### npm scripts

\`\`\`json
{
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "seed": "node seed.js",
    "seed:prod": "node seed.js --env=production"
  }
}
\`\`\`

> **Seed & backup** penting untuk development dan production — data management yang baik!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Seed script ===
const mongoose = require("mongoose");
const User = require("./models/User");
const Task = require("./models/Task");
require("dotenv").config();

const users = [
  { nama: "Admin", email: "admin@test.com", password: "admin123", role: "admin" },
  { nama: "Raka", email: "raka@test.com", password: "user123" },
  { nama: "Sari", email: "sari@test.com", password: "user123" },
];

const tasks = [
  { judul: "Belajar React", status: "in_progress", prioritas: "high", authorEmail: "raka@test.com" },
  { judul: "Setup DB", status: "pending", prioritas: "medium", authorEmail: "raka@test.com" },
  { judul: "Deploy API", status: "done", prioritas: "low", authorEmail: "sari@test.com" },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");
    
    // Clear existing
    await User.deleteMany({});
    await Task.deleteMany({});
    
    // Create users
    const createdUsers = await User.insertMany(users);
    console.log(\`✅ Created \${createdUsers.length} users\`);
    
    // Create tasks
    const userMap = {};
    createdUsers.forEach(u => userMap[u.email] = u._id);
    const tasksWithAuthor = tasks.map(t => ({ ...t, authorId: userMap[t.authorEmail] }));
    await Task.insertMany(tasksWithAuthor);
    console.log(\`✅ Created \${tasks.length} tasks\`);
    
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}
seed();`,
      penjelasan: 'Seed script untuk populate initial data ke MongoDB.'
    },
    {
      bahasa: 'bash',
      kode: `# === Backup commands ===
# Backup seluruh database
mongodump --uri="mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net" --out=./backup

# Backup specific database
mongodump --uri="mongodb+srv://..." --db=codequest --out=./backup

# Export collection ke JSON
mongoexport --uri="mongodb+srv://..." --db=codequest --collection=users --out=users.json

# Restore
mongorestore --uri="mongodb+srv://..." --db=codequest ./backup/codequest`,
      penjelasan: 'Backup dan restore database dengan mongodump/mongorestore.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Buat seed.js dengan sample data
2. Jalankan seed: \`node seed.js\`
3. Verifikasi data di MongoDB Compass
4. Backup database dengan mongodump
5. Restore database dengan mongorestore
6. Export collection ke JSON

**Target:** paham seed data dan backup/restore database.`,
  tantangan: 'Buat "seed dengan relations" — users dengan posts dan comments.',
  subTugas: [
    'Buat seed script',
    'Populate initial data',
    'Backup dengan mongodump',
    'Restore dengan mongorestore',
    'Export/import dengan mongoexport',
  ],
  referensi: [
    { judul: 'MongoDB — mongodump', url: 'https://www.mongodb.com/docs/database-tools/mongodump/' },
    { judul: 'MongoDB — mongoexport', url: 'https://www.mongodb.com/docs/database-tools/mongoexport/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Buat seed.js
cat > seed.js << 'EOF'
const mongoose = require("mongoose");
const User = require("./models/User");
const Task = require("./models/Task");
require("dotenv").config();

const users = [
  { nama: "Admin", email: "admin@test.com", password: "admin123", role: "admin" },
  { nama: "Raka", email: "raka@test.com", password: "user123" },
  { nama: "Sari", email: "sari@test.com", password: "user123" },
];

const tasks = [
  { judul: "Belajar React", status: "in_progress", prioritas: "high", authorEmail: "raka@test.com" },
  { judul: "Setup DB", status: "pending", prioritas: "medium", authorEmail: "raka@test.com" },
  { judul: "Deploy API", status: "done", prioritas: "low", authorEmail: "sari@test.com" },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await User.deleteMany({});
    await Task.deleteMany({});
    
    const createdUsers = await User.insertMany(users);
    console.log("Created", createdUsers.length, "users");
    
    const userMap = {};
    createdUsers.forEach(u => userMap[u.email] = u._id);
    const tasksWithAuthor = tasks.map(t => ({ ...t, authorId: userMap[t.authorEmail] }));
    await Task.insertMany(tasksWithAuthor);
    console.log("Created", tasks.length, "tasks");
    
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}
seed();
EOF

# Jalankan seed
node seed.js

# Backup (jika mongodump tersedia)
mongodump --uri="$MONGODB_URI" --db=codequest --out=./backup`,
    title: 'Seed Data & Backup',
    note: 'Buat seed script dan backup database.',
    steps: [
      'Buat seed.js dengan sample data.',
      'Jalankan seed untuk populate data.',
      'Verifikasi data di Compass.',
      'Backup dengan mongodump.',
      'Restore dengan mongorestore.',
    ],
    checklist: [
      'Seed script berfungsi',
      'Data ter-populate dengan benar',
      'Relations terjaga',
      'Backup berhasil',
      'Restore berhasil',
    ],
  },
}),

/* ---------- HARI 149 ---------- */
CQ_DAY({
  hari: 149,
  judul: 'Review & Optimasi Query',
  jenis: 'latihan',
  durasiMenit: 35,
  tujuan: 'Indexing, explain(), dan review performa query.',
  teori: `
## Query Optimization — Performa Database

Query yang lambat = API yang lambat. Optimasi dengan indexing dan query analysis.

### Indexes

\`\`\`javascript
// Single field index
taskSchema.index({ status: 1 });
taskSchema.index({ dueDate: 1 });

// Compound index (multiple fields)
taskSchema.index({ status: 1, dueDate: -1 });
taskSchema.index({ authorId: 1, createdAt: -1 });

// Text index (full-text search)
taskSchema.index({ judul: "text", deskripsi: "text" });

// Unique index
taskSchema.index({ email: 1 }, { unique: true });

// TTL index (auto-delete)
taskSchema.index({ createdAt: 1 }, { expireAfterSeconds: 86400 });  // hapus setelah 1 hari
\`\`\`

### Explain query

\`\`\`javascript
// Lihat query plan
const explain = await Task.find({ status: "pending" }).explain();
console.log(JSON.stringify(explain, null, 2));

// Yang penting:
// - executionTimeMillis — waktu eksekusi
// - totalDocsExamined — docs yang diperiksa
// - nReturned — docs yang dikembalikan
// - winningPlan — index yang dipakai
\`\`\`

### Query optimization tips

1. **Index fields yang sering di-query** — status, authorId, createdAt
2. **Compound index untuk multiple conditions** — { status: 1, dueDate: -1 }
3. **Select hanya fields yang dibutuhkan** — .select("judul status")
4. **Limit results** — .limit(50)
5. **Avoid regex di awal string** — { $regex: "^pattern" } lebih cepat
6. **Use lean() untuk read-only** — return plain object, lebih cepat
7. **Projection untuk exclude fields** — .select("-password")

### Bad vs Good queries

\`\`\`javascript
// ❌ Bad — no index, full scan
const tasks = await Task.find({ status: "pending" });

// ✅ Good — with index
// taskSchema.index({ status: 1 });
const tasks = await Task.find({ status: "pending" });

// ❌ Bad — regex di tengah string
const tasks = await Task.find({ judul: { $regex: "react", $options: "i" } });

// ✅ Good — text index
// taskSchema.index({ judul: "text" });
const tasks = await Task.find({ $text: { $search: "react" } });

// ❌ Bad — fetch semua fields
const users = await User.find();

// ✅ Good — select only needed
const users = await User.find().select("nama email");

// ❌ Bad — no limit
const tasks = await Task.find({});

// ✅ Good — with limit
const tasks = await Task.find({}).limit(50);
\`\`\`

### Monitoring

\`\`\`javascript
// Simple query timing
const start = Date.now();
const tasks = await Task.find({ status: "pending" });
const duration = Date.now() - start;
console.log(\`Query took \${duration}ms\`);

// MongoDB profiler (production)
// db.setProfilingLevel(2)  // log slow queries
\`\`\`

> **Query optimization** adalah skill penting — database yang cepat = API yang cepat!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Query optimization ===
const Task = require("../models/Task");

// Add indexes to schema
taskSchema.index({ status: 1, dueDate: -1 });
taskSchema.index({ authorId: 1, createdAt: -1 });
taskSchema.index({ judul: "text", deskripsi: "text" });

// Optimized query
exports.getTasksOptimized = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const query = {};
    
    if (status) query.status = status;
    if (search) query.$text = { $search: search };  // text index!
    
    // Optimized: select fields, sort, limit
    const tasks = await Task.find(query)
      .select("judul status dueDate prioritas")  // only needed fields
      .sort({ dueDate: 1 })
      .limit(50)
      .lean();  // plain object, faster
    
    res.json({ data: tasks });
  } catch (err) { next(err); }
};

// Explain query
exports.explainQuery = async (req, res, next) => {
  try {
    const explain = await Task.find({ status: "pending" }).explain();
    res.json({ data: {
      executionTime: explain.executionTimeMillis,
      docsExamined: explain.executionStats.totalDocsExamined,
      docsReturned: explain.executionStats.nReturned,
      indexUsed: explain.queryPlanner.winningPlan.inputStage?.indexName
    }});
  } catch (err) { next(err); }
};`,
      penjelasan: 'Query optimization: indexes, explain, select, lean, limit.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Tambah indexes ke Task schema
2. Test query dengan dan tanpa index
3. Pakai explain() untuk lihat query plan
4. Optimasi queries dengan select dan lean
5. Test text search dengan $text
6. Bandingkan performa sebelum dan sesudah

**Target:** paham query optimization dan bisa improve performa.`,
  tantangan: 'Buat "slow query log" — log queries yang > 100ms.',
  subTugas: [
    'Tambah indexes ke schema',
    'Pakai explain() untuk analysis',
    'Optimasi queries dengan select/lean',
    'Test text search',
    'Monitor query performance',
  ],
  referensi: [
    { judul: 'MongoDB — Indexes', url: 'https://www.mongodb.com/docs/manual/indexes/' },
    { judul: 'MongoDB — explain()', url: 'https://www.mongodb.com/docs/manual/reference/method/db.collection.explain/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd task-api

# Update Task model dengan indexes
cat > models/Task.js << 'EOF'
const mongoose = require("mongoose");
const taskSchema = new mongoose.Schema({
  judul: { type: String, required: true },
  deskripsi: String,
  status: { type: String, enum: ["pending", "in_progress", "done"], default: "pending" },
  prioritas: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  dueDate: Date,
  tags: [String],
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

// Indexes
taskSchema.index({ status: 1, dueDate: -1 });
taskSchema.index({ authorId: 1, createdAt: -1 });
taskSchema.index({ judul: "text", deskripsi: "text" });

module.exports = mongoose.model("Task", taskSchema);
EOF

# Test query dengan explain
node -e "
const mongoose = require('mongoose');
const Task = require('./models/Task');
require('dotenv').config();
mongoose.connect(process.env.MONGODB_URI).then(async () => {
  const explain = await Task.find({ status: 'pending' }).explain();
  console.log('Execution time:', explain.executionTimeMillis, 'ms');
  console.log('Docs examined:', explain.executionStats.totalDocsExamined);
  await mongoose.disconnect();
});
"`,
    title: 'Review & Optimasi Query',
    note: 'Optimasi queries dengan indexes, explain(), dan query analysis.',
    steps: [
      'Tambah indexes ke Task schema.',
      'Test query dengan dan tanpa index.',
      'Pakai explain() untuk query analysis.',
      'Optimasi queries dengan select dan lean.',
      'Test text search dengan $text.',
    ],
    checklist: [
      'Indexes terdefinisi dengan benar',
      'Explain menunjukkan index usage',
      'Queries dioptimasi',
      'Text search berfungsi',
      'Performa meningkat',
    ],
  },
}),

/* ---------- HARI 150 ---------- */
CQ_DAY({
  hari: 150,
  judul: 'PROYEK: CRUD App (dengan Database)',
  jenis: 'proyek',
  durasiMenit: 60,
  tujuan: 'Proyek Fase 13: CRUD app backend lengkap — MongoDB + Mongoose + Express + validasi + auth sederhana.',
  teori: `
## 🏆 BOSS BATTLE: CRUD App dengan Database

Ini boss terbesar di Fase 13 — bangun CRUD app backend **production-ready** dengan MongoDB.

### Requirements

Pilih satu domain dan bangun app lengkap:

**Opsi A: Inventory Management**
- Products CRUD dengan categories
- Stock tracking
- Supplier relations
- Low stock alerts

**Opsi B: Blog Platform**
- Posts CRUD dengan author
- Comments nested resource
- Tags & categories
- Search & filter

**Opsi C: Task Manager**
- Tasks CRUD dengan subtasks
- Projects & categories
- Statistics & dashboard
- Due dates & priorities

### Checklist Proyek

- [ ] MongoDB Atlas cluster setup
- [ ] Mongoose models untuk semua resources
- [ ] Schema design dengan validation
- [ ] Indexes untuk performance
- [ ] CRUD endpoints lengkap
- [ ] Auth: register, login, JWT, protected routes
- [ ] Filtering, sorting, search
- [ ] Pagination
- [ ] Aggregation untuk statistics
- [ ] Error handling yang robust
- [ ] Seed data script
- [ ] Postman collection lengkap
- [ ] README dokumentasi
- [ ] Deploy ke Render/Railway

### Rubrik Penilaian

| Aspek | Poin |
|-------|------|
| Database Design | 25 |
| API Fungsionalitas | 30 |
| Auth & Security | 20 |
| Code Quality | 15 |
| Dokumentasi & Deploy | 10 |

> **Kamu bebas memilih domain** — yang penting app **kamu bangun sendiri** dan **production-ready**!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Complete app structure ===

// config/db.js
const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB error:", err);
    process.exit(1);
  }
};
module.exports = connectDB;

// models/User.js
const userSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false }
}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);

// models/Task.js
const taskSchema = new mongoose.Schema({
  judul: { type: String, required: true },
  status: { type: String, enum: ["pending", "in_progress", "done"], default: "pending" },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });
module.exports = mongoose.model("Task", taskSchema);

// index.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();
app.use(cors());
app.use(express.json());

app.use("/api/users", require("./routes/users"));
app.use("/api/tasks", require("./routes/tasks"));

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", db: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.use(require("./middleware/errorHandler").errorHandler);
app.listen(PORT, () => console.log("API di :" + PORT));`,
      penjelasan: 'Template struktur app lengkap untuk proyek boss.'
    }
  ],
  latihan: `**Proyek Boss (~60 menit):**

1. Pilih domain: Inventory / Blog / Task Manager
2. Setup MongoDB Atlas cluster
3. Desain schema & relasi
4. Implement models dengan validation
5. Implement CRUD endpoints
6. Tambah auth: register, login, JWT, protected routes
7. Tambah filtering, sorting, search, pagination
8. Tambah aggregation untuk statistics
9. Buat seed data script
10. Test semua endpoints dengan Postman
11. Deploy ke Render/Railway

**Target:** CRUD app backend production-ready dengan database!`,
  tantangan: 'Tambahkan "API versioning" — /api/v1/users, /api/v2/users.',
  subTugas: [
    'Pilih domain (inventory/blog/keuangan)',
    'Desain schema & relasi',
    'API CRUD lengkap',
    'Auth sederhana',
    'Testing Postman + Compass',
    'README dokumentasi',
  ],
  referensi: [
    { judul: 'Mongoose Docs', url: 'https://mongoosejs.com/docs/' },
    { judul: 'MongoDB Atlas', url: 'https://www.mongodb.com/atlas' },
    { judul: 'Render Docs', url: 'https://render.com/docs' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Proyek Boss: CRUD App dengan Database
# Pilih domain dan bangun app production-ready

# Setup project
mkdir boss-app && cd boss-app
npm init -y
npm install express cors dotenv mongoose bcrypt jsonwebtoken express-validator
npm install nodemon --save-dev

# Setup environment
echo "MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/bossapp" > .env
echo "JWT_SECRET=$(openssl rand -hex 32)" >> .env
echo "NODE_ENV=development" >> .env

# Buat struktur
mkdir config models routes controllers middleware utils

# Setup .gitignore
cat > .gitignore << 'EOF'
node_modules/
.env
*.log
EOF

# Buat db connection
cat > config/db.js << 'EOF'
const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB error:", err);
    process.exit(1);
  }
};
module.exports = connectDB;
EOF

# Lanjutkan implementasi...
# - models, controllers, routes
# - auth middleware
# - validation
# - testing
# - deploy

npm run dev`,
    title: 'PROYEK: CRUD App (dengan Database)',
    note: 'Boss battle! Bangun CRUD app backend dengan MongoDB dalam satu hari.',
    steps: [
      'Pilih domain: Inventory / Blog / Task Manager.',
      'Setup MongoDB Atlas cluster.',
      'Desain schema dan relasi.',
      'Implement models dengan validation.',
      'Implement CRUD endpoints.',
      'Tambah auth: register, login, JWT.',
      'Tambah filtering, search, pagination.',
      'Tambah aggregation untuk statistics.',
      'Buat seed data script.',
      'Test semua endpoints dengan Postman.',
      'Deploy ke Render/Railway.',
    ],
    checklist: [
      'MongoDB Atlas cluster setup',
      'Models dengan validation berfungsi',
      'Indexes untuk performance',
      'CRUD endpoints lengkap',
      'Auth JWT berfungsi',
      'Filtering & search berfungsi',
      'Pagination berfungsi',
      'Aggregation statistics berfungsi',
      'Error handling robust',
      'Seed data script',
      'Postman collection lengkap',
      'README dokumentasi',
      'API terdeploy di cloud',
    ],
  },
}),

]);
