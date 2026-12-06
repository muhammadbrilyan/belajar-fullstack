/* ============================================================
   FASE 15 — Build Full App (Hari 156-170)
   Proyek MERN penuh: backend + frontend + auth + deploy preview.
   ============================================================ */
CQ_DAYS(15, [

/* ---------- HARI 156 ---------- */
CQ_DAY({
  hari: 156,
  judul: 'Perencanaan Proyek & Fitur',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Pilih ide proyek & tulis PRD mini.',
  teori: `
## Perencanaan Proyek — Sebelum Nulis Kode

Proyek MERN butuh rencana — tanpa ini kamu akan tersesat di tengah jalan.

### Pilih ide: 3 opsi

**Opsi A: E-commerce Mini**
- Produk CRUD, kategori, keranjang
- Checkout flow (mock payment)
- Order history per user

**Opsi B: SaaS Dashboard**
- Analytics dashboard dengan charts
- User management (admin)
- Settings & profile

**Opsi C: Social Media Mini**
- Posts CRUD dengan likes/comments
- Follow system
- Feed dengan pagination

### PRD Mini (Product Requirements Document)

\`\`\`
# [Nama Proyek]

## Deskripsi
Satu paragraf: apa app ini dan untuk siapa.

## User Stories
- Sebagai [role], saya ingin [fitur] agar [manfaat].

## Fitur MVP (Minimum Viable Product)
- [ ] Fitur 1 (harus ada)
- [ ] Fitur 2 (harus ada)
- [ ] Fitur 3 (nice to have)

## Tech Stack
- Frontend: React + Vite + Tailwind/CSS
- Backend: Node.js + Express
- Database: MongoDB Atlas + Mongoose
- Auth: JWT + bcrypt

## Data Model (sketsa)
- User: nama, email, password, role
- [Resource]: field1, field2, ref ke User

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET /api/[resource]
- POST /api/[resource]
- PUT /api/[resource]/:id
- DELETE /api/[resource]/:id
\`\`\`

### Breakdown jadi task harian

| Hari | Task |
|------|------|
| 157 | Database schema |
| 158 | Backend setup |
| 159 | API endpoints |
| 160 | Frontend setup |
| 161 | Auth flow |
| 162-164 | Fitur inti |
| 165 | Integrasi |
| 166-167 | Testing & polish |
| 168 | Deploy preview |
| 169 | Dokumentasi |
| 170 | Boss final |

> **Rencana yang baik** = proyek yang selesai. Mulai dengan PRD mini!
`,
  contohKode: [
    {
      bahasa: 'markdown',
      kode: `# TaskFlow — Task Manager App

## Deskripsi
App task manager untuk tim kecil: buat task, assign ke member, track progress.

## User Stories
- Sebagai user, saya ingin membuat task dengan deadline agar saya tidak lupa.
- Sebagai user, saya ingin melihat task yang di-assign ke saya.
- Sebagai admin, saya ingin melihat semua task di tim.

## Fitur MVP
- [x] Auth (register/login/JWT)
- [x] Task CRUD
- [x] Task assign ke user
- [x] Filter by status/assignee
- [ ] Comment di task (v2)
- [ ] File attachment (v2)

## Tech Stack
- Frontend: React + Vite
- Backend: Express + Mongoose
- DB: MongoDB Atlas
- Auth: JWT + bcrypt

## Data Model
- User: nama, email, password, role(user/admin)
- Task: judul, deskripsi, status, prioritas, dueDate, assigneeId→User, createdById→User
- Project: nama, deskripsi, members[]→User

## API Endpoints
POST /api/auth/register, /login
GET/POST /api/tasks, PUT/DELETE /api/tasks/:id
GET /api/tasks?status=pending&assignee=me
GET /api/stats/dashboard`,
      penjelasan: 'Contoh PRD mini untuk Task Manager App.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Pilih salah satu ide (E-commerce / SaaS / Social)
2. Tulis PRD mini sesuai template
3. Buat data model sketsa (collections & fields)
4. List API endpoints yang dibutuhkan
5. Breakdown task ke harian 157-170

**Target:** PRD mini selesai dan task breakdown jelas.`,
  tantangan: 'Tulis "user journey" — alur user dari buka app sampai selesai task.',
  subTugas: [
    'Pilih ide proyek',
    'Tulis daftar fitur MVP',
    'Wireframe kasar di kertas/figma',
    'Breakdown jadi task harian',
  ],
  referensi: [
    { judul: 'MERN Stack Overview', url: 'https://www.mongodb.com/resources/languages/mern-stack' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Hari ini: planning — tidak ada kode, tapi siapkan struktur folder

# Buat folder proyek utama
mkdir merstack-app && cd merstack-app
mkdir frontend backend

# Buat PRD file
cat > PRD.md << 'EOF'
# [Nama Proyek] — PRD Mini

## Deskripsi
[Isi di sini]

## Fitur MVP
- [ ] Auth (register/login)
- [ ] [Resource] CRUD
- [ ] [Fitur inti]

## Tech Stack
- Frontend: React + Vite
- Backend: Express + Mongoose
- DB: MongoDB Atlas
EOF

# Catat ide dan breakdown harian di Catatan halaman
ls -la`,
    title: 'Perencanaan Proyek & Fitur',
    note: 'Pilih ide dan tulis PRD mini sebelum mulai coding.',
    steps: [
      'Pilih ide: E-commerce / SaaS / Social Media.',
      'Tulis PRD mini dengan template.',
      'Buat data model sketsa.',
      'List API endpoints.',
      'Breakdown task ke harian.',
    ],
    checklist: [
      'Ide proyek dipilih',
      'PRD mini tertulis',
      'Data model sketsa ada',
      'API endpoints terlist',
      'Task breakdown ke 157-170',
    ],
  },
}),

/* ---------- HARI 157 ---------- */
CQ_DAY({
  hari: 157,
  judul: 'Desain Database Schema',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Rancang collections, field, dan relasi untuk proyekmu.',
  teori: `
## Desain Database Schema — Pondasi Proyek

Schema yang baik = API yang mudah dibangun. Desain dulu, baru kode.

### Prinsip desain

1. **Embedded vs Referenced** — data kecil & selalu bersamaan → embed; data besar / sering berubah sendiri → reference
2. **Normalisasi secukupnya** — hindari duplikasi data
3. **Index field yang sering di-query**
4. **Timestamps** — selalu \`createdAt\` dan \`updatedAt\`

### Contoh schema: Task Manager

\`\`\`javascript
// models/User.js
const userSchema = new mongoose.Schema({
  nama: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  avatar: String
}, { timestamps: true });

// models/Project.js
const projectSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  deskripsi: String,
  ownerId: { type: ObjectId, ref: "User", required: true },
  members: [{ type: ObjectId, ref: "User" }]  // array of refs
}, { timestamps: true });

// models/Task.js
const taskSchema = new mongoose.Schema({
  judul: { type: String, required: true },
  deskripsi: String,
  status: { type: String, enum: ["todo", "in_progress", "done"], default: "todo" },
  prioritas: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  dueDate: Date,
  projectId: { type: ObjectId, ref: "Project", required: true },
  assigneeId: { type: ObjectId, ref: "User" },
  createdById: { type: ObjectId, ref: "User", required: true }
}, { timestamps: true });

taskSchema.index({ projectId: 1, status: 1 });
taskSchema.index({ assigneeId: 1, dueDate: 1 });
\`\`\`

### ERD sederhana

\`\`\`
User ──< Task >── Project >── User (owner)
 │                     │
 └──< members[] ───────┘
\`\`\`

### Checklist desain

- [ ] Semua entity teridentifikasi
- [ ] Field & tipe data jelas
- [ ] Relations ditentukan (ref/embedded)
- [ ] Indexes untuk field yang sering di-query
- [ ] Validation rules (required, enum, min/max)

> **Schema yang baik** membuat backend development 2x lebih cepat!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Schema files untuk Task Manager ===

// models/User.js
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  nama: { type: String, required: [true, "Nama wajib"], trim: true, minlength: 3 },
  email: { type: String, required: [true, "Email wajib"], unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["user", "admin"], default: "user" }
}, { timestamps: true });

userSchema.pre("save", async function() {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

userSchema.methods.comparePassword = function(pw) {
  return bcrypt.compare(pw, this.password);
};

module.exports = mongoose.model("User", userSchema);

// models/Project.js
const projectSchema = new mongoose.Schema({
  nama: { type: String, required: true, trim: true },
  deskripsi: { type: String, maxlength: 500 },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);

// models/Task.js
const taskSchema = new mongoose.Schema({
  judul: { type: String, required: [true, "Judul wajib"], trim: true },
  deskripsi: String,
  status: { type: String, enum: ["todo", "in_progress", "done"], default: "todo" },
  prioritas: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  dueDate: { type: Date },
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true },
  assigneeId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdById: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

taskSchema.index({ projectId: 1, status: 1 });
taskSchema.index({ assigneeId: 1, dueDate: 1 });
taskSchema.index({ judul: "text", deskripsi: "text" });

module.exports = mongoose.model("Task", taskSchema);`,
      penjelasan: 'Contoh schema lengkap untuk Task Manager project.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Tentukan entities untuk proyekmu (minimal 3)
2. Desain schema Mongoose untuk setiap entity
3. Tentukan relations (ObjectId refs / embedded)
4. Tambah indexes untuk field yang sering di-query
5. Tulis validation rules
6. Buat file models di backend

**Target:** Semua model files terbuat dengan schema lengkap.`,
  tantangan: 'Desain schema untuk fitur "comments" — embedded atau referenced?',
  subTugas: [
    'Tentukan entities proyek',
    'Desain schema Mongoose',
    'Tentukan relations antar collections',
    'Tambah indexes',
    'Buat file models',
  ],
  referensi: [
    { judul: 'Mongoose — Schemas', url: 'https://mongoosejs.com/docs/guide.html' },
    { judul: 'MongoDB — Data Modeling', url: 'https://www.mongodb.com/docs/manual/data-modeling/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd backend

# Buat models folder
mkdir models

# User model
cat > models/User.js << 'EOF'
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const userSchema = new mongoose.Schema({
  nama: { type: String, required: true, trim: true, minlength: 3 },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["user", "admin"], default: "user" }
}, { timestamps: true });
userSchema.pre("save", async function() {
  if (this.isModified("password")) this.password = await bcrypt.hash(this.password, 10);
});
userSchema.methods.comparePassword = function(pw) { return bcrypt.compare(pw, this.password); };
module.exports = mongoose.model("User", userSchema);
EOF

# Buat model lain sesuai proyekmu
# models/Task.js, models/Project.js, dll.
ls models/`,
    title: 'Desain Database Schema',
    note: 'Rancang collections, fields, dan relasi untuk proyek MERN-mu.',
    steps: [
      'Tentukan entities proyek.',
      'Desain schema Mongoose untuk setiap entity.',
      'Tentukan relations (ObjectId refs).',
      'Tambah indexes untuk performa.',
      'Buat file models di backend.',
    ],
    checklist: [
      'Semua entities teridentifikasi',
      'Schema dengan validation lengkap',
      'Relations ditentukan',
      'Indexes ditambahkan',
      'Model files terbuat',
    ],
  },
}),

/* ---------- HARI 158 ---------- */
CQ_DAY({
  hari: 158,
  judul: 'Setup Backend Proyek',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Setup Express + MongoDB + struktur folder proyek.',
  teori: `
## Setup Backend Proyek — Struktur yang Benar

Struktur folder yang rapi = development yang menyenangkan.

### Struktur folder backend

\`\`\`
backend/
├── config/
│   └── db.js           — MongoDB connection
├── models/             — Mongoose schemas
│   ├── User.js
│   ├── Task.js
│   └── Project.js
├── controllers/        — Business logic
│   ├── authController.js
│   ├── taskController.js
│   └── projectController.js
├── routes/             — Express routes
│   ├── auth.js
│   ├── tasks.js
│   └── projects.js
├── middleware/         — Auth, error handler
│   ├── auth.js
│   └── errorHandler.js
├── utils/              — Helpers
│   ├── errors.js
│   └── asyncHandler.js
├── .env                — Environment variables
├── .gitignore
├── package.json
├── seed.js             — Seed data
└── index.js            — Entry point
\`\`\`

### index.js lengkap

\`\`\`javascript
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

// CORS untuk frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/tasks", require("./routes/tasks"));
app.use("/api/projects", require("./routes/projects"));
app.use("/api/users", require("./routes/users"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
  });
});

// Error handler (terakhir!)
app.use(require("./middleware/errorHandler").errorHandler);

app.listen(PORT, () => console.log(\`🚀 API di http://localhost:\${PORT}\`));
\`\`\`

### .env & .gitignore

\`\`\`
# .env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=rahasia-super-panjang
PORT=3000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
\`\`\`

\`\`\`
# .gitignore
node_modules/
.env
*.log
\`\`\`

> **Setup yang benar** = fondasi yang kuat untuk proyek besar!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === index.js lengkap ===
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/tasks", require("./routes/tasks"));
app.use("/api/projects", require("./routes/projects"));
app.use("/api/users", require("./routes/users"));

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", db: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.use(require("./middleware/errorHandler").errorHandler);

app.listen(PORT, () => console.log("API di :" + PORT));

// === config/db.js ===
const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ DB error:", err.message);
    process.exit(1);
  }
};
module.exports = connectDB;`,
      penjelasan: 'Backend setup lengkap dengan struktur folder dan entry point.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Setup folder structure backend
2. Install dependencies: express, mongoose, cors, dotenv, bcrypt, jsonwebtoken
3. Buat config/db.js
4. Buat index.js dengan routes & middleware
5. Setup .env dan .gitignore
6. Test: node index.js → server jalan
7. Test: GET /api/health → db connected

**Target:** Backend skeleton berjalan dengan koneksi DB.`,
  tantangan: 'Buat "graceful shutdown" — handle SIGTERM untuk close DB connection.',
  subTugas: [
    'Setup struktur folder backend',
    'Install dependencies',
    'Buat config/db.js',
    'Buat index.js lengkap',
    'Setup .env dan .gitignore',
  ],
  referensi: [
    { judul: 'Express — Getting Started', url: 'https://expressjs.com/en/starter/installing.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd backend

# Install dependencies
npm install express mongoose cors dotenv bcrypt jsonwebtoken
npm install nodemon --save-dev

# Setup struktur
mkdir config models controllers routes middleware utils

# .env
echo "MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/myapp" > .env
echo "JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")" >> .env
echo "PORT=3000" >> .env
echo "FRONTEND_URL=http://localhost:5173" >> .env

# .gitignore
cat > .gitignore << 'EOF'
node_modules/
.env
*.log
EOF

# package.json scripts
npm pkg set scripts.dev="nodemon index.js" scripts.start="node index.js" scripts.seed="node seed.js"

# Buat config/db.js
cat > config/db.js << 'EOF'
const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ DB error:", err.message);
    process.exit(1);
  }
};
module.exports = connectDB;
EOF

# Buat index.js skeleton
cat > index.js << 'EOF'
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;
connectDB();

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173", credentials: true }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", db: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.use(require("./middleware/errorHandler").errorHandler);
app.listen(PORT, () => console.log("API di :" + PORT));
EOF

mkdir -p middleware
cat > middleware/errorHandler.js << 'EOF'
exports.errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
};
EOF

npm run dev`,
    title: 'Setup Backend Proyek',
    note: 'Setup struktur folder Express + MongoDB yang rapi.',
    steps: [
      'Install dependencies backend.',
      'Buat struktur folder (config/models/routes/dll).',
      'Setup .env dan .gitignore.',
      'Buat config/db.js.',
      'Buat index.js lengkap.',
      'Test server jalan.',
    ],
    checklist: [
      'Dependencies terinstall',
      'Struktur folder rapi',
      'DB connection berhasil',
      'Server jalan di port 3000',
      'Health check menampilkan status',
    ],
  },
}),

/* ---------- HARI 159 ---------- */
CQ_DAY({
  hari: 159,
  judul: 'API Endpoints Proyek',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Implementasi endpoint inti: auth, CRUD resource utama.',
  teori: `
## API Endpoints Proyek — Backend Inti

Hari ini fokus: implementasi semua endpoint inti backend.

### Auth endpoints

\`\`\`javascript
// controllers/authController.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const SECRET = process.env.JWT_SECRET;

exports.register = async (req, res, next) => {
  try {
    const { nama, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ error: "Email sudah terdaftar" });
    
    const user = await User.create({ nama, email, password });
    const token = jwt.sign({ userId: user._id }, SECRET, { expiresIn: "7d" });
    
    res.status(201).json({ token, user: { id: user._id, nama: user.nama, email: user.email } });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: "Email atau password salah" });
    }
    
    const token = jwt.sign({ userId: user._id }, SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user._id, nama: user.nama, email: user.email, role: user.role } });
  } catch (err) { next(err); }
};
\`\`\`

### Resource CRUD endpoints

\`\`\`javascript
// controllers/taskController.js
const Task = require("../models/Task");

exports.getAll = async (req, res, next) => {
  try {
    const { status, projectId, assigneeId, search } = req.query;
    const query = {};
    if (status) query.status = status;
    if (projectId) query.projectId = projectId;
    if (assigneeId === "me") query.assigneeId = req.user._id;
    if (search) query.judul = { $regex: search, $options: "i" };
    
    const tasks = await Task.find(query)
      .populate("assigneeId", "nama email")
      .populate("projectId", "nama")
      .sort({ dueDate: 1, createdAt: -1 });
    
    res.json({ data: tasks });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assigneeId", "nama email")
      .populate("projectId", "nama");
    if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
    res.json({ data: task });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, createdById: req.user._id });
    res.status(201).json({ data: task });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
    res.json({ data: task });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task tidak ditemukan" });
    res.status(204).send();
  } catch (err) { next(err); }
};
\`\`\`

### Auth middleware

\`\`\`javascript
// middleware/auth.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Token tidak ada" });
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    if (!user) return res.status(401).json({ error: "User tidak ditemukan" });
    
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tidak valid" });
  }
};

exports.adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") return res.status(403).json({ error: "Admin only" });
  next();
};
\`\`\`

### Routes

\`\`\`javascript
// routes/auth.js
const express = require("express");
const router = express.Router();
const c = require("../controllers/authController");
router.post("/register", c.register);
router.post("/login", c.login);
module.exports = router;

// routes/tasks.js
const { auth } = require("../middleware/auth");
router.get("/", auth, c.getAll);
router.get("/:id", auth, c.getById);
router.post("/", auth, c.create);
router.put("/:id", auth, c.update);
router.delete("/:id", auth, c.remove);
\`\`\`

> **Semua endpoint inti** harus jalan sebelum lanjut ke frontend!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === routes/tasks.js ===
const express = require("express");
const router = express.Router();
const c = require("../controllers/taskController");
const { auth } = require("../middleware/auth");

router.get("/", auth, c.getAll);
router.get("/:id", auth, c.getById);
router.post("/", auth, c.create);
router.put("/:id", auth, c.update);
router.delete("/:id", auth, c.remove);
module.exports = router;

// === middleware/auth.js ===
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Token tidak ada" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    if (!user) return res.status(401).json({ error: "User tidak ditemukan" });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tidak valid" });
  }
};

exports.adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") return res.status(403).json({ error: "Admin only" });
  next();
};`,
      penjelasan: 'Routes dengan auth middleware dan controller lengkap.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat authController (register + login)
2. Buat auth middleware
3. Buat taskController dengan CRUD lengkap
4. Buat routes untuk auth dan tasks
5. Test semua endpoints dengan Postman/curl:
   - Register → login → token
   - GET /api/tasks dengan token
   - POST /api/tasks
   - PUT /api/tasks/:id
   - DELETE /api/tasks/:id

**Target:** Semua endpoint inti backend berfungsi dengan auth.`,
  tantangan: 'Buat "dashboard stats" endpoint — aggregate task stats per user.',
  subTugas: [
    'Buat auth endpoints (register/login)',
    'Buat auth middleware',
    'Buat CRUD endpoints resource utama',
    'Buat routes dengan auth protection',
    'Test semua endpoints',
  ],
  referensi: [
    { judul: 'Express — Routing', url: 'https://expressjs.com/en/guide/routing.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd backend

# Buat auth controller
cat > controllers/authController.js << 'EOF'
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const SECRET = process.env.JWT_SECRET;

exports.register = async (req, res, next) => {
  try {
    const { nama, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ error: "Email sudah terdaftar" });
    const user = await User.create({ nama, email, password });
    const token = jwt.sign({ userId: user._id }, SECRET, { expiresIn: "7d" });
    res.status(201).json({ token, user: { id: user._id, nama: user.nama, email: user.email } });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: "Email atau password salah" });
    }
    const token = jwt.sign({ userId: user._id }, SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user._id, nama: user.nama, email: user.email, role: user.role } });
  } catch (err) { next(err); }
};
EOF

# Buat auth middleware
cat > middleware/auth.js << 'EOF'
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Token tidak ada" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    if (!user) return res.status(401).json({ error: "User tidak ditemukan" });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tidak valid" });
  }
};
EOF

# Buat routes
mkdir -p routes controllers
cat > routes/auth.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/authController");
router.post("/register", c.register);
router.post("/login", c.login);
module.exports = router;
EOF

# Update index.js — tambah routes
echo 'app.use("/api/auth", require("./routes/auth"));' >> index.js

npm run dev
# Test: POST /api/auth/register → POST /api/auth/login → token
# Test: GET /api/tasks dengan Authorization header`,
    title: 'API Endpoints Proyek',
    note: 'Implementasi endpoint inti: auth + CRUD resource utama.',
    steps: [
      'Buat authController (register + login).',
      'Buat auth middleware.',
      'Buat CRUD endpoints resource utama.',
      'Buat routes dengan auth protection.',
      'Test semua endpoints.',
    ],
    checklist: [
      'Register & login berfungsi',
      'JWT token dihasilkan',
      'Protected routes berfungsi',
      'CRUD endpoints lengkap',
      'Filter & search berfungsi',
    ],
  },
}),

/* ---------- HARI 160 ---------- */
CQ_DAY({
  hari: 160,
  judul: 'Setup Frontend Proyek',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Setup React + routing + layout dasar proyek.',
  teori: `
## Setup Frontend Proyek — React + Vite

Setup frontend dengan Vite, React Router, dan struktur yang rapi.

### Setup Vite project

\`\`\`bash
npm create vite@latest frontend -- --template react
cd frontend
npm install react-router-dom
npm run dev
\`\`\`

### Struktur folder frontend

\`\`\`
frontend/src/
├── components/         — Reusable components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProtectedRoute.jsx
│   └── ui/             — Small UI components
│       ├── Button.jsx
│       ├── Card.jsx
│       └── Input.jsx
├── pages/              — Page components
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── Tasks.jsx
│   └── Profile.jsx
├── context/            — Context providers
│   └── AuthContext.jsx
├── hooks/              — Custom hooks
│   ├── useFetch.js
│   └── useTasks.js
├── services/           — API calls
│   ├── api.js
│   ├── authService.js
│   └── taskService.js
├── App.jsx
├── main.jsx
└── index.css
\`\`\`

### App.jsx dengan routing

\`\`\`javascript
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
            
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}
\`\`\`

### Layout component

\`\`\`javascript
// components/Layout.jsx — wrapper untuk protected pages
export default function Layout({ children }) {
  return (
    <div className="layout">
      <aside className="sidebar">
        <nav>
          <a href="/dashboard">📊 Dashboard</a>
          <a href="/tasks">✅ Tasks</a>
          <a href="/profile">👤 Profile</a>
        </nav>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
\`\`\`

> **Setup yang baik** = struktur folder yang jelas = development yang lancar!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === main.jsx ===
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// === App.jsx ===
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

// === services/api.js ===
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function api(endpoint, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: \`Bearer \${token}\` }),
    ...options.headers
  };
  
  const response = await fetch(\`\${API_URL}\${endpoint}\`, { ...options, headers });
  
  if (response.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || \`HTTP \${response.status}\`);
  }
  
  return response.json();
}
export default api;`,
      penjelasan: 'Setup frontend lengkap dengan routing, layout, dan API service.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Setup Vite React project
2. Install react-router-dom
3. Buat struktur folder (components/pages/context/hooks/services)
4. Setup App.jsx dengan routing
5. Buat API service (api.js)
6. Test: npm run dev → app jalan

**Target:** Frontend skeleton berjalan dengan routing dan API service.`,
  tantangan: 'Buat "loading skeleton" component untuk pending states.',
  subTugas: [
    'Setup Vite React project',
    'Install dependencies',
    'Buat struktur folder',
    'Setup routing di App.jsx',
    'Buat API service',
  ],
  referensi: [
    { judul: 'Vite — Getting Started', url: 'https://vite.dev/guide/' },
    { judul: 'React Router', url: 'https://reactrouter.com/en/main' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Frontend setup ===
npm create vite@latest frontend -- --template react
cd frontend
npm install react-router-dom axios

# Setup struktur
mkdir -p src/components/ui src/pages src/context src/hooks src/services

# Buat .env
echo "VITE_API_URL=http://localhost:3000/api" > .env

# Buat API service
cat > src/services/api.js << 'EOF'
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function api(endpoint, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: \`Bearer \${token}\` }),
    ...options.headers
  };
  const response = await fetch(\`\${API_URL}\${endpoint}\`, { ...options, headers });
  if (response.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || \`HTTP \${response.status}\`);
  }
  return response.json();
}
export default api;
EOF

npm run dev
# Frontend jalan di http://localhost:5173`,
    title: 'Setup Frontend Proyek',
    note: 'Setup React + Vite dengan struktur folder yang rapi.',
    steps: [
      'Setup Vite React project.',
      'Install react-router-dom.',
      'Buat struktur folder lengkap.',
      'Setup routing di App.jsx.',
      'Buat API service.',
      'Test dev server jalan.',
    ],
    checklist: [
      'Vite project ter-setup',
      'Struktur folder rapi',
      'Routing berfungsi',
      'API service siap',
      'Dev server jalan di :5173',
    ],
  },
}),

/* ---------- HARI 161 ---------- */
CQ_DAY({
  hari: 161,
  judul: 'Auth Flow Proyek',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Register/login/logout terhubung backend + proteksi route.',
  teori: `
## Auth Flow Proyek — Login Nyata ke Backend

Hubungkan auth frontend ke backend — register, login, logout, protected routes.

### AuthContext lengkap

\`\`\`javascript
// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Check token saat app load
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { setLoading(false); return; }
    
    api("/users/profile")
      .then(res => setUser(res.data))
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);
  
  const login = useCallback(async (email, password) => {
    const res = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
    localStorage.setItem("token", res.token);
    setUser(res.user);
    return res;
  }, []);
  
  const register = useCallback(async (nama, email, password) => {
    const res = await api("/auth/register", {
      method: "POST",
      body: JSON.stringify({ nama, email, password })
    });
    localStorage.setItem("token", res.token);
    setUser(res.user);
    return res;
  }, []);
  
  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
  }, []);
  
  return (
    <AuthContext.Provider value={{ 
      user, loading, login, register, logout,
      isAuthenticated: !!user,
      isAdmin: user?.role === "admin"
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
\`\`\`

### Login page

\`\`\`javascript
// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="auth-page">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Login</h2>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>{loading ? "Loading..." : "Login"}</button>
        <p>Belum punya akun? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
}
\`\`\`

### ProtectedRoute dengan redirect URL

\`\`\`javascript
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  
  if (loading) return <div className="loading">⏳ Loading...</div>;
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <Outlet />;
}
\`\`\`

### Navbar dengan auth state

\`\`\`javascript
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  
  return (
    <nav className="navbar">
      <Link to="/" className="logo">TaskFlow</Link>
      <div className="nav-links">
        {isAuthenticated ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/tasks">Tasks</Link>
            <span className="user-name">{user?.nama}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
\`\`\`

> **Auth flow lengkap** — register, login, token, protected routes, logout.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === AuthContext.jsx ===
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { setLoading(false); return; }
    api("/users/profile")
      .then(res => setUser(res.data))
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);
  
  const login = useCallback(async (email, password) => {
    const res = await api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    localStorage.setItem("token", res.token);
    setUser(res.user);
    return res;
  }, []);
  
  const register = useCallback(async (nama, email, password) => {
    const res = await api("/auth/register", { method: "POST", body: JSON.stringify({ nama, email, password }) });
    localStorage.setItem("token", res.token);
    setUser(res.user);
    return res;
  }, []);
  
  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
  }, []);
  
  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAuthenticated: !!user, isAdmin: user?.role === "admin" }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

// === pages/Login.jsx ===
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="auth-page">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Login</h2>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>{loading ? "Loading..." : "Login"}</button>
        <p>Belum punya akun? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
}`,
      penjelasan: 'Auth flow lengkap: context, login page, protected routes.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat AuthContext dengan login/register/logout
2. Buat Login dan Register pages
3. Update api.js untuk auto-attach token
4. Test: register → login → token tersimpan
5. Test: protected routes redirect ke login
6. Test: logout → token cleared → redirect

**Target:** Auth flow end-to-end berfungsi dengan backend.`,
  tantangan: 'Buat "refresh token" mechanism — access token pendek + refresh token panjang.',
  subTugas: [
    'Buat AuthContext dengan semua actions',
    'Buat Login/Register pages',
    'Auto-attach token di API calls',
    'Protected routes berfungsi',
    'Test auth flow end-to-end',
  ],
  referensi: [
    { judul: 'React — Context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Frontend: auth setup ===
cd frontend/src

# Buat context
cat > context/AuthContext.jsx << 'EOF'
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { setLoading(false); return; }
    api("/users/profile")
      .then(res => setUser(res.data))
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);
  
  const login = useCallback(async (email, password) => {
    const res = await api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    localStorage.setItem("token", res.token);
    setUser(res.user);
    return res;
  }, []);
  
  const register = useCallback(async (nama, email, password) => {
    const res = await api("/auth/register", { method: "POST", body: JSON.stringify({ nama, email, password }) });
    localStorage.setItem("token", res.token);
    setUser(res.user);
    return res;
  }, []);
  
  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
  }, []);
  
  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAuthenticated: !!user, isAdmin: user?.role === "admin" }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
EOF

# Buat pages
cat > pages/Login.jsx << 'EOF'
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="auth-page">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Login</h2>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>{loading ? "Loading..." : "Login"}</button>
        <p>Belum punya akun? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
}
EOF

# Test: register → login → dashboard`,
    title: 'Auth Flow Proyek',
    note: 'Hubungkan auth frontend ke backend — register, login, protected routes.',
    steps: [
      'Buat AuthContext dengan login/register/logout.',
      'Buat Login dan Register pages.',
      'Update api.js untuk auto-attach token.',
      'Test register → login → token tersimpan.',
      'Test protected routes dan logout.',
    ],
    checklist: [
      'Register berhasil → token tersimpan',
      'Login berhasil → user state ter-update',
      'Protected routes redirect dengan benar',
      'Logout membersihkan state',
      'Token auto-attached ke API calls',
    ],
  },
}),

/* ---------- HARI 162 ---------- */
CQ_DAY({
  hari: 162,
  judul: 'Dashboard UI',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Bangun dashboard utama: sidebar, header, kartu statistik.',
  teori: `
## Dashboard UI — Pusat Komando User

Dashboard adalah halaman pertama setelah login — harus informatif dan menarik.

### Layout dashboard

\`\`\`javascript
// src/pages/Dashboard.jsx
import { useAuth } from "../context/AuthContext";
import StatsCard from "../components/StatsCard";
import RecentTasks from "../components/RecentTasks";

export default function Dashboard() {
  const { user } = useAuth();
  
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Halo, {user?.nama}! 👋</h1>
        <p>Berikut ringkasan aktivitasmu hari ini.</p>
      </header>
      
      <div className="stats-grid">
        <StatsCard title="Total Tasks" value="12" icon="📋" color="#3B82F6" />
        <StatsCard title="Selesai" value="8" icon="✅" color="#10B981" />
        <StatsCard title="In Progress" value="3" icon="⏳" color="#F59E0B" />
        <StatsCard title="Overdue" value="1" icon="⚠️" color="#EF4444" />
      </div>
      
      <div className="dashboard-grid">
        <RecentTasks />
        <ActivityFeed />
      </div>
    </div>
  );
}
\`\`\`

### StatsCard component

\`\`\`javascript
// src/components/StatsCard.jsx
export default function StatsCard({ title, value, icon, color, trend }) {
  return (
    <div className="stats-card" style={{ borderLeft: \`4px solid \${color}\` }}>
      <div className="stats-icon">{icon}</div>
      <div className="stats-info">
        <span className="stats-value">{value}</span>
        <span className="stats-title">{title}</span>
        {trend && <span className={\`trend \${trend > 0 ? 'up' : 'down'}\`}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
        </span>}
      </div>
    </div>
  );
}
\`\`\`

### Fetch stats dari backend

\`\`\`javascript
// GET /api/stats/dashboard
exports.getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    
    const stats = await Task.aggregate([
      { $match: { $or: [{ createdById: userId }, { assigneeId: userId }] } },
      { $group: {
        _id: null,
        total: { $sum: 1 },
        done: { $sum: { $cond: [{ $eq: ["$status", "done"] }, 1, 0] } },
        inProgress: { $sum: { $cond: [{ $eq: ["$status", "in_progress"] }, 1, 0] } },
        todo: { $sum: { $cond: [{ $eq: ["$status", "todo"] }, 1, 0] } }
      }}
    ]);
    
    const overdue = await Task.countDocuments({
      assigneeId: userId,
      dueDate: { $lt: new Date() },
      status: { $ne: "done" }
    });
    
    res.json({ data: { ...stats[0], overdue } });
  } catch (err) { next(err); }
};
\`\`\`

### Dashboard CSS

\`\`\`css
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
}

.stats-card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stats-icon { font-size: 2rem; }
.stats-value { font-size: 1.5rem; font-weight: bold; display: block; }
.stats-title { color: #666; font-size: 0.9rem; }
\`\`\`

> **Dashboard yang baik** = user langsung paham situasi tanpa scroll!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Dashboard page ===
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import StatsCard from "../components/StatsCard";
import RecentTasks from "../components/RecentTasks";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    api("/stats/dashboard")
      .then(res => setStats(res.data))
      .finally(() => setLoading(false));
  }, []);
  
  if (loading) return <div className="loading">⏳ Loading dashboard...</div>;
  
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Halo, {user?.nama}! 👋</h1>
        <p>Ringkasan aktivitasmu.</p>
      </header>
      
      <div className="stats-grid">
        <StatsCard title="Total Tasks" value={stats?.total || 0} icon="📋" color="#3B82F6" />
        <StatsCard title="Selesai" value={stats?.done || 0} icon="✅" color="#10B981" />
        <StatsCard title="In Progress" value={stats?.inProgress || 0} icon="⏳" color="#F59E0B" />
        <StatsCard title="Overdue" value={stats?.overdue || 0} icon="⚠️" color="#EF4444" />
      </div>
      
      <RecentTasks />
    </div>
  );
}

// === components/StatsCard.jsx ===
export default function StatsCard({ title, value, icon, color }) {
  return (
    <div className="stats-card" style={{ borderLeft: \`4px solid \${color}\` }}>
      <div className="stats-icon">{icon}</div>
      <div>
        <span className="stats-value">{value}</span>
        <span className="stats-title">{title}</span>
      </div>
    </div>
  );
}

// === backend: stats endpoint ===
exports.getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const stats = await Task.aggregate([
      { $match: { $or: [{ createdById: userId }, { assigneeId: userId }] } },
      { $group: {
        _id: null,
        total: { $sum: 1 },
        done: { $sum: { $cond: [{ $eq: ["$status", "done"] }, 1, 0] } },
        inProgress: { $sum: { $cond: [{ $eq: ["$status", "in_progress"] }, 1, 0] } }
      }}
    ]);
    const overdue = await Task.countDocuments({
      assigneeId: userId, dueDate: { $lt: new Date() }, status: { $ne: "done" }
    });
    res.json({ data: { ...stats[0], overdue } });
  } catch (err) { next(err); }
};`,
      penjelasan: 'Dashboard dengan stats cards, aggregation endpoint, dan clean layout.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat StatsCard component
2. Buat Dashboard page dengan stats grid
3. Buat backend stats endpoint dengan aggregation
4. Fetch stats dan tampilkan di cards
5. Tambah RecentTasks component
6. Style dashboard dengan CSS

**Target:** Dashboard menampilkan stats real-time dari database.`,
  tantangan: 'Buat "activity feed" — log aktivitas user terbaru.',
  subTugas: [
    'Buat StatsCard component',
    'Buat Dashboard page',
    'Backend stats endpoint',
    'Fetch dan display stats',
    'Style dashboard',
  ],
  referensi: [
    { judul: 'MongoDB — Aggregation', url: 'https://www.mongodb.com/docs/manual/aggregation/' },
  ],
  playground: {
    mode: 'react',
    starterJS: `const { useState, useEffect } = React;

// Dashboard demo dengan mock data
function StatsCard({ title, value, icon, color }) {
  return (
    <div style={{
      background: "white", borderRadius: "8px", padding: "1.5rem",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)", borderLeft: \`4px solid \${color}\`,
      display: "flex", alignItems: "center", gap: "1rem", minWidth: "180px"
    }}>
      <span style={{ fontSize: "2rem" }}>{icon}</span>
      <div>
        <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{value}</div>
        <div style={{ color: "#666", fontSize: "0.85rem" }}>{title}</div>
      </div>
    </div>
  );
}

function TaskRow({ task }) {
  const colors = { todo: "#F59E0B", in_progress: "#3B82F6", done: "#10B981" };
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "0.75rem",
      padding: "0.75rem", borderBottom: "1px solid #eee", background: "white"
    }}>
      <span style={{
        padding: "2px 10px", borderRadius: "12px", fontSize: "0.75rem",
        background: colors[task.status] + "20", color: colors[task.status], fontWeight: "bold"
      }}>{task.status}</span>
      <span style={{ flex: 1 }}>{task.judul}</span>
      <span style={{ color: "#999", fontSize: "0.8rem" }}>{task.dueDate}</span>
    </div>
  );
}

function Dashboard() {
  const [stats, setStats] = useState({ total: 12, done: 8, inProgress: 3, overdue: 1 });
  const [tasks, setTasks] = useState([
    { judul: "Setup database schema", status: "done", dueDate: "2026-10-14" },
    { judul: "Implement auth endpoints", status: "in_progress", dueDate: "2026-10-16" },
    { judul: "Dashboard UI", status: "in_progress", dueDate: "2026-10-17" },
    { judul: "Deploy preview", status: "todo", dueDate: "2026-10-20" },
    { judul: "Fix login bug", status: "todo", dueDate: "2026-10-15" },
  ]);
  
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "1rem" }}>
      <h1 style={{ marginBottom: "0.5rem" }}>Halo, Developer! 👋</h1>
      <p style={{ color: "#666", marginBottom: "1.5rem" }}>Ringkasan aktivitasmu hari ini.</p>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        <StatsCard title="Total Tasks" value={stats.total} icon="📋" color="#3B82F6" />
        <StatsCard title="Selesai" value={stats.done} icon="✅" color="#10B981" />
        <StatsCard title="In Progress" value={stats.inProgress} icon="⏳" color="#F59E0B" />
        <StatsCard title="Overdue" value={stats.overdue} icon="⚠️" color="#EF4444" />
      </div>
      
      <div style={{ background: "#f5f5f5", borderRadius: "8px", overflow: "hidden" }}>
        <div style={{ padding: "1rem", fontWeight: "bold", borderBottom: "1px solid #ddd" }}>Tasks Terbaru</div>
        {tasks.map((t, i) => <TaskRow key={i} task={t} />)}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Dashboard />);`,
    title: 'Dashboard UI',
    note: 'Coba demo dashboard dengan stats cards dan task list.',
  },
}),

/* ---------- HARI 163 ---------- */
CQ_DAY({
  hari: 163,
  judul: 'Fitur Inti 1',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Implementasi fitur inti pertama (CRUD resource utama).',
  teori: `
## Fitur Inti 1 — CRUD Resource Utama

Hari ini: implementasi fitur pertama — CRUD untuk resource utama proyekmu.

### Pattern CRUD page yang lengkap

\`\`\`javascript
// src/pages/Tasks.jsx
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

export default function Tasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ status: "", search: "" });
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  
  const loadTasks = async () => {
    try {
      const params = new URLSearchParams();
      if (filter.status) params.set("status", filter.status);
      if (filter.search) params.set("search", filter.search);
      const res = await api(\`/tasks?\${params}\`);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => { loadTasks(); }, [filter]);
  
  const handleDelete = async (id) => {
    if (!confirm("Hapus task ini?")) return;
    await api(\`/tasks/\${id}\`, { method: "DELETE" });
    setTasks(prev => prev.filter(t => t._id !== id));
  };
  
  const handleSave = async (data) => {
    if (editingTask) {
      const res = await api(\`/tasks/\${editingTask._id}\`, {
        method: "PUT",
        body: JSON.stringify(data)
      });
      setTasks(prev => prev.map(t => t._id === editingTask._id ? res.data : t));
    } else {
      const res = await api("/tasks", {
        method: "POST",
        body: JSON.stringify(data)
      });
      setTasks(prev => [res.data, ...prev]);
    }
    setShowForm(false);
    setEditingTask(null);
  };
  
  if (loading) return <div className="loading">⏳ Loading tasks...</div>;
  
  return (
    <div className="tasks-page">
      <div className="page-header">
        <h1>Tasks</h1>
        <button onClick={() => setShowForm(true)}>+ Task Baru</button>
      </div>
      
      <div className="filters">
        <select value={filter.status} onChange={e => setFilter(f => ({...f, status: e.target.value}))}>
          <option value="">Semua Status</option>
          <option value="todo">Todo</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <input 
          type="search" 
          placeholder="Cari task..." 
          value={filter.search}
          onChange={e => setFilter(f => ({...f, search: e.target.value}))}
        />
      </div>
      
      <div className="tasks-grid">
        {tasks.map(task => (
          <TaskCard 
            key={task._id} 
            task={task} 
            onEdit={() => { setEditingTask(task); setShowForm(true); }}
            onDelete={() => handleDelete(task._id)}
          />
        ))}
      </div>
      
      {tasks.length === 0 && <p className="empty">Belum ada tasks. Buat yang pertama!</p>}
      
      {showForm && (
        <TaskForm 
          task={editingTask} 
          onSave={handleSave} 
          onCancel={() => { setShowForm(false); setEditingTask(null); }}
        />
      )}
    </div>
  );
}
\`\`\`

### TaskForm component

\`\`\`javascript
// src/components/TaskForm.jsx
import { useState } from "react";

export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState({
    judul: task?.judul || "",
    deskripsi: task?.deskripsi || "",
    status: task?.status || "todo",
    prioritas: task?.prioritas || "medium",
    dueDate: task?.dueDate?.split("T")[0] || ""
  });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };
  
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>{task ? "Edit Task" : "Task Baru"}</h3>
        <form onSubmit={handleSubmit}>
          <input 
            placeholder="Judul task" 
            value={form.judul}
            onChange={e => setForm(f => ({...f, judul: e.target.value}))}
            required 
          />
          <textarea 
            placeholder="Deskripsi" 
            value={form.deskripsi}
            onChange={e => setForm(f => ({...f, deskripsi: e.target.value}))}
          />
          <select value={form.status} onChange={e => setForm(f => ({...f, status: e.target.value}))}>
            <option value="todo">Todo</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <select value={form.prioritas} onChange={e => setForm(f => ({...f, prioritas: e.target.value}))}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <input 
            type="date" 
            value={form.dueDate}
            onChange={e => setForm(f => ({...f, dueDate: e.target.value}))}
          />
          <div className="modal-actions">
            <button type="button" onClick={onCancel}>Batal</button>
            <button type="submit">{task ? "Update" : "Simpan"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
\`\`\`

> **CRUD page lengkap** — list, filter, search, create, edit, delete.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === pages/Tasks.jsx ===
import { useState, useEffect } from "react";
import api from "../services/api";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ status: "", search: "" });
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  
  const loadTasks = async () => {
    try {
      const params = new URLSearchParams();
      if (filter.status) params.set("status", filter.status);
      if (filter.search) params.set("search", filter.search);
      const res = await api(\`/tasks?\${params}\`);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => { loadTasks(); }, [filter]);
  
  const handleDelete = async (id) => {
    if (!confirm("Hapus task ini?")) return;
    await api(\`/tasks/\${id}\`, { method: "DELETE" });
    setTasks(prev => prev.filter(t => t._id !== id));
  };
  
  const handleSave = async (data) => {
    if (editingTask) {
      const res = await api(\`/tasks/\${editingTask._id}\`, { method: "PUT", body: JSON.stringify(data) });
      setTasks(prev => prev.map(t => t._id === editingTask._id ? res.data : t));
    } else {
      const res = await api("/tasks", { method: "POST", body: JSON.stringify(data) });
      setTasks(prev => [res.data, ...prev]);
    }
    setShowForm(false);
    setEditingTask(null);
  };
  
  if (loading) return <div className="loading">⏳ Loading...</div>;
  
  return (
    <div className="tasks-page">
      <div className="page-header">
        <h1>Tasks</h1>
        <button onClick={() => setShowForm(true)}>+ Task Baru</button>
      </div>
      <div className="filters">
        <select value={filter.status} onChange={e => setFilter(f => ({...f, status: e.target.value}))}>
          <option value="">Semua</option>
          <option value="todo">Todo</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <input type="search" placeholder="Cari..." value={filter.search} onChange={e => setFilter(f => ({...f, search: e.target.value}))} />
      </div>
      <div className="tasks-grid">
        {tasks.map(task => (
          <TaskCard key={task._id} task={task} onEdit={() => { setEditingTask(task); setShowForm(true); }} onDelete={() => handleDelete(task._id)} />
        ))}
      </div>
      {showForm && <TaskForm task={editingTask} onSave={handleSave} onCancel={() => { setShowForm(false); setEditingTask(null); }} />}
    </div>
  );
}

// === components/TaskForm.jsx ===
import { useState } from "react";
export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState({
    judul: task?.judul || "", deskripsi: task?.deskripsi || "",
    status: task?.status || "todo", prioritas: task?.prioritas || "medium",
    dueDate: task?.dueDate?.split("T")[0] || ""
  });
  const handleSubmit = (e) => { e.preventDefault(); onSave(form); };
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>{task ? "Edit Task" : "Task Baru"}</h3>
        <form onSubmit={handleSubmit}>
          <input placeholder="Judul" value={form.judul} onChange={e => setForm(f => ({...f, judul: e.target.value}))} required />
          <textarea placeholder="Deskripsi" value={form.deskripsi} onChange={e => setForm(f => ({...f, deskripsi: e.target.value}))} />
          <select value={form.status} onChange={e => setForm(f => ({...f, status: e.target.value}))}>
            <option value="todo">Todo</option><option value="in_progress">In Progress</option><option value="done">Done</option>
          </select>
          <select value={form.prioritas} onChange={e => setForm(f => ({...f, prioritas: e.target.value}))}>
            <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
          </select>
          <input type="date" value={form.dueDate} onChange={e => setForm(f => ({...f, dueDate: e.target.value}))} />
          <div className="modal-actions">
            <button type="button" onClick={onCancel}>Batal</button>
            <button type="submit">{task ? "Update" : "Simpan"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}`,
      penjelasan: 'CRUD page lengkap dengan filter, search, modal form.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat Tasks page dengan CRUD lengkap
2. Buat TaskCard component
3. Buat TaskForm modal component
4. Implement filter by status dan search
5. Test: create, edit, delete task
6. Test: filter dan search berfungsi

**Target:** CRUD resource utama berfungsi end-to-end.`,
  tantangan: 'Buat "drag & drop" — pindahkan task antar status columns (Kanban).',
  subTugas: [
    'Buat CRUD page untuk resource utama',
    'Buat form component (modal)',
    'Implement filter dan search',
    'Test create/edit/delete',
    'Style halaman',
  ],
  referensi: [
    { judul: 'React — Forms', url: 'https://react.dev/learn/reacting-to-input-with-state' },
  ],
  playground: {
    mode: 'react',
    starterJS: `const { useState } = React;

function TaskCard({ task, onEdit, onDelete }) {
  const colors = { todo: "#F59E0B", in_progress: "#3B82F6", done: "#10B981" };
  const labels = { todo: "Todo", in_progress: "In Progress", done: "Done" };
  return (
    <div style={{
      background: "white", borderRadius: "8px", padding: "1rem",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)", borderLeft: \`4px solid \${colors[task.status]}\`
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "0.5rem" }}>
        <h4 style={{ margin: 0 }}>{task.judul}</h4>
        <span style={{
          padding: "2px 8px", borderRadius: "10px", fontSize: "0.75rem",
          background: colors[task.status] + "20", color: colors[task.status], fontWeight: "bold"
        }}>{labels[task.status]}</span>
      </div>
      {task.deskripsi && <p style={{ color: "#666", fontSize: "0.9rem", margin: "0.5rem 0" }}>{task.deskripsi}</p>}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "0.75rem" }}>
        <span style={{ color: "#999", fontSize: "0.8rem" }}>📅 {task.dueDate || "No deadline"}</span>
        <div>
          <button onClick={onEdit} style={{ padding: "4px 8px", marginRight: "4px", background: "#3B82F6", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "0.8rem" }}>Edit</button>
          <button onClick={onDelete} style={{ padding: "4px 8px", background: "#EF4444", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "0.8rem" }}>Hapus</button>
        </div>
      </div>
    </div>
  );
}

function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState({
    judul: task?.judul || "", deskripsi: task?.deskripsi || "",
    status: task?.status || "todo", prioritas: task?.prioritas || "medium",
    dueDate: task?.dueDate || ""
  });
  const handleSubmit = (e) => { e.preventDefault(); onSave(form); };
  
  const inputStyle = { width: "100%", padding: "8px", marginBottom: "8px", border: "1px solid #ddd", borderRadius: "4px" };
  
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }} onClick={onCancel}>
      <div style={{ background: "white", padding: "1.5rem", borderRadius: "8px", width: "90%", maxWidth: "400px" }} onClick={e => e.stopPropagation()}>
        <h3>{task ? "Edit Task" : "Task Baru"}</h3>
        <form onSubmit={handleSubmit}>
          <input style={inputStyle} placeholder="Judul task" value={form.judul} onChange={e => setForm(f => ({...f, judul: e.target.value}))} required />
          <textarea style={{...inputStyle, height: "60px"}} placeholder="Deskripsi" value={form.deskripsi} onChange={e => setForm(f => ({...f, deskripsi: e.target.value}))} />
          <select style={inputStyle} value={form.status} onChange={e => setForm(f => ({...f, status: e.target.value}))}>
            <option value="todo">Todo</option><option value="in_progress">In Progress</option><option value="done">Done</option>
          </select>
          <select style={inputStyle} value={form.prioritas} onChange={e => setForm(f => ({...f, prioritas: e.target.value}))}>
            <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
          </select>
          <input style={inputStyle} type="date" value={form.dueDate} onChange={e => setForm(f => ({...f, dueDate: e.target.value}))} />
          <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
            <button type="button" onClick={onCancel} style={{ padding: "8px 16px", background: "#eee", border: "none", borderRadius: "4px", cursor: "pointer" }}>Batal</button>
            <button type="submit" style={{ padding: "8px 16px", background: "#DC2626", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>{task ? "Update" : "Simpan"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function TasksPage() {
  const [tasks, setTasks] = useState([
    { _id: "1", judul: "Setup database", deskripsi: "Buat schema dan koneksi", status: "done", prioritas: "high", dueDate: "2026-10-14" },
    { _id: "2", judul: "Implement auth", deskripsi: "JWT login/register", status: "in_progress", prioritas: "high", dueDate: "2026-10-16" },
    { _id: "3", judul: "Dashboard UI", deskripsi: "Stats cards + charts", status: "todo", prioritas: "medium", dueDate: "2026-10-18" },
    { _id: "4", judul: "Deploy preview", deskripsi: "Vercel + Render", status: "todo", prioritas: "low", dueDate: "2026-10-20" },
  ]);
  const [filter, setFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  
  const filtered = filter ? tasks.filter(t => t.status === filter) : tasks;
  
  const handleSave = (data) => {
    if (editingTask) {
      setTasks(prev => prev.map(t => t._id === editingTask._id ? { ...t, ...data } : t));
    } else {
      setTasks(prev => [{ ...data, _id: Date.now().toString() }, ...prev]);
    }
    setShowForm(false);
    setEditingTask(null);
  };
  
  const handleDelete = (id) => {
    if (confirm("Hapus task ini?")) setTasks(prev => prev.filter(t => t._id !== id));
  };
  
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <h1>Tasks</h1>
        <button onClick={() => { setEditingTask(null); setShowForm(true); }} style={{ padding: "8px 16px", background: "#DC2626", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}>+ Task Baru</button>
      </div>
      
      <div style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}>
        {["", "todo", "in_progress", "done"].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{
            padding: "6px 12px", border: "none", borderRadius: "16px", cursor: "pointer",
            background: filter === s ? "#DC2626" : "#eee", color: filter === s ? "white" : "#333"
          }}>{s || "Semua"}</button>
        ))}
      </div>
      
      <div style={{ display: "grid", gap: "0.75rem" }}>
        {filtered.map(task => (
          <TaskCard key={task._id} task={task} onEdit={() => { setEditingTask(task); setShowForm(true); }} onDelete={() => handleDelete(task._id)} />
        ))}
      </div>
      
      {showForm && <TaskForm task={editingTask} onSave={handleSave} onCancel={() => { setShowForm(false); setEditingTask(null); }} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<TasksPage />);`,
    title: 'Fitur Inti 1',
    note: 'Coba demo CRUD tasks dengan filter dan modal form.',
  },
}),

/* ---------- HARI 164 ---------- */
CQ_DAY({
  hari: 164,
  judul: 'Fitur Inti 2',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Fitur inti kedua (search, filter, upload, atau relasi).',
  teori: `
## Fitur Inti 2 — Tambah Fitur Kedua

Setelah CRUD dasar jalan, tambah fitur kedua untuk membuat app lebih berharga.

### Pilihan fitur kedua

**Opsi A: Search & Filter Lanjutan**
- Full-text search dengan regex
- Multi-filter (status + prioritas + date range)
- Sort options (dueDate, createdAt, judul)

**Opsi B: Relasi & Nested Resources**
- Comments di tasks/posts
- Subtasks
- Likes/reactions

**Opsi C: File Upload**
- Avatar upload
- Attachment di tasks
- Image gallery

### Implementasi: Comments (nested resource)

\`\`\`javascript
// models/Comment.js
const commentSchema = new mongoose.Schema({
  isi: { type: String, required: true, maxlength: 500 },
  taskId: { type: ObjectId, ref: "Task", required: true },
  authorId: { type: ObjectId, ref: "User", required: true }
}, { timestamps: true });

// GET /api/tasks/:id/comments
exports.getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ taskId: req.params.id })
      .populate("authorId", "nama avatar")
      .sort({ createdAt: -1 });
    res.json({ data: comments });
  } catch (err) { next(err); }
};

// POST /api/tasks/:id/comments
exports.addComment = async (req, res, next) => {
  try {
    const comment = await Comment.create({
      isi: req.body.isi,
      taskId: req.params.id,
      authorId: req.user._id
    });
    res.status(201).json({ data: comment });
  } catch (err) { next(err); }
};
\`\`\`

### Implementasi: Advanced filtering

\`\`\`javascript
// GET /api/tasks?status=pending&prioritas=high&dueBefore=2026-10-31&search=react
exports.getFilteredTasks = async (req, res, next) => {
  try {
    const { status, prioritas, dueBefore, dueAfter, search, sort, order } = req.query;
    const query = { assigneeId: req.user._id };
    
    if (status) query.status = status;
    if (prioritas) query.prioritas = prioritas;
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
    
    const sortField = sort || "createdAt";
    const sortOrder = order === "asc" ? 1 : -1;
    
    const tasks = await Task.find(query)
      .sort({ [sortField]: sortOrder })
      .limit(50);
    
    res.json({ data: tasks });
  } catch (err) { next(err); }
};
\`\`\`

### Frontend: filter panel

\`\`\`javascript
// src/components/FilterPanel.jsx
export default function FilterPanel({ filters, onChange }) {
  return (
    <div className="filter-panel">
      <select value={filters.status} onChange={e => onChange({ ...filters, status: e.target.value })}>
        <option value="">Semua Status</option>
        <option value="todo">Todo</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <select value={filters.prioritas} onChange={e => onChange({ ...filters, prioritas: e.target.value })}>
        <option value="">Semua Prioritas</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <input type="date" value={filters.dueBefore} onChange={e => onChange({ ...filters, dueBefore: e.target.value })} placeholder="Sebelum" />
      <input type="date" value={filters.dueAfter} onChange={e => onChange({ ...filters, dueAfter: e.target.value })} placeholder="Sesudah" />
      <input type="search" placeholder="Cari..." value={filters.search} onChange={e => onChange({ ...filters, search: e.target.value })} />
    </div>
  );
}
\`\`\`

> **Fitur kedua** membuat app lebih berguna — pilih yang paling sesuai proyekmu!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Backend: comments + advanced filter ===

// models/Comment.js
const commentSchema = new mongoose.Schema({
  isi: { type: String, required: true, maxlength: 500 },
  taskId: { type: mongoose.Schema.Types.ObjectId, ref: "Task", required: true },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });
module.exports = mongoose.model("Comment", commentSchema);

// controllers/commentController.js
const Comment = require("../models/Comment");

exports.getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ taskId: req.params.taskId })
      .populate("authorId", "nama avatar")
      .sort({ createdAt: -1 });
    res.json({ data: comments });
  } catch (err) { next(err); }
};

exports.addComment = async (req, res, next) => {
  try {
    const comment = await Comment.create({
      isi: req.body.isi,
      taskId: req.params.taskId,
      authorId: req.user._id
    });
    res.status(201).json({ data: comment });
  } catch (err) { next(err); }
};

// Advanced task filter
exports.getFilteredTasks = async (req, res, next) => {
  try {
    const { status, prioritas, dueBefore, dueAfter, search, sort, order } = req.query;
    const query = {};
    if (status) query.status = status;
    if (prioritas) query.prioritas = prioritas;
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
    const sortField = sort || "createdAt";
    const sortOrder = order === "asc" ? 1 : -1;
    const tasks = await Task.find(query).sort({ [sortField]: sortOrder }).limit(50);
    res.json({ data: tasks });
  } catch (err) { next(err); }
};

// === Frontend: FilterPanel ===
export default function FilterPanel({ filters, onChange }) {
  return (
    <div className="filter-panel">
      <select value={filters.status} onChange={e => onChange({ ...filters, status: e.target.value })}>
        <option value="">Semua Status</option>
        <option value="todo">Todo</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <select value={filters.prioritas} onChange={e => onChange({ ...filters, prioritas: e.target.value })}>
        <option value="">Semua Prioritas</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <input type="search" placeholder="Cari..." value={filters.search} onChange={e => onChange({ ...filters, search: e.target.value })} />
    </div>
  );
}`,
      penjelasan: 'Fitur kedua: comments nested resource dan advanced filtering.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Pilih fitur kedua: comments / advanced filter / file upload
2. Implement backend (model + controller + routes)
3. Implement frontend UI untuk fitur tersebut
4. Test end-to-end
5. Pastikan integrasi dengan fitur pertama berjalan baik

**Target:** Fitur kedua berfungsi dan terintegrasi dengan fitur pertama.`,
  tantangan: 'Buat "real-time" update — polling atau WebSocket untuk live updates.',
  subTugas: [
    'Pilih fitur kedua',
    'Implement backend',
    'Implement frontend',
    'Test integrasi',
    'Polish UX',
  ],
  referensi: [
    { judul: 'Mongoose — Populate', url: 'https://mongoosejs.com/docs/populate.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Fitur kedua: comments ===
cd backend

# Buat Comment model
cat > models/Comment.js << 'EOF'
const mongoose = require("mongoose");
const commentSchema = new mongoose.Schema({
  isi: { type: String, required: true, maxlength: 500 },
  taskId: { type: mongoose.Schema.Types.ObjectId, ref: "Task", required: true },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });
module.exports = mongoose.model("Comment", commentSchema);
EOF

# Buat comment controller
cat > controllers/commentController.js << 'EOF'
const Comment = require("../models/Comment");

exports.getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ taskId: req.params.taskId })
      .populate("authorId", "nama avatar")
      .sort({ createdAt: -1 });
    res.json({ data: comments });
  } catch (err) { next(err); }
};

exports.addComment = async (req, res, next) => {
  try {
    const comment = await Comment.create({
      isi: req.body.isi,
      taskId: req.params.taskId,
      authorId: req.user._id
    });
    res.status(201).json({ data: comment });
  } catch (err) { next(err); }
};

exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findOneAndDelete({ 
      _id: req.params.id, 
      authorId: req.user._id 
    });
    if (!comment) return res.status(404).json({ error: "Comment tidak ditemukan" });
    res.status(204).send();
  } catch (err) { next(err); }
};
EOF

# Buat comments route
cat > routes/comments.js << 'EOF'
const express = require("express");
const router = express.Router();
const c = require("../controllers/commentController");
const { auth } = require("../middleware/auth");

router.get("/tasks/:taskId/comments", auth, c.getComments);
router.post("/tasks/:taskId/comments", auth, c.addComment);
router.delete("/comments/:id", auth, c.deleteComment);
module.exports = router;
EOF

# Update index.js
echo 'app.use("/api", require("./routes/comments"));' >> index.js

npm run dev
# Test: GET /api/tasks/:id/comments`,
    title: 'Fitur Inti 2',
    note: 'Implement fitur kedua — comments, advanced filter, atau file upload.',
    steps: [
      'Pilih fitur kedua.',
      'Implement backend (model + controller + routes).',
      'Implement frontend UI.',
      'Test end-to-end.',
      'Integrasi dengan fitur pertama.',
    ],
    checklist: [
      'Backend endpoint berfungsi',
      'Frontend UI terhubung',
      'Data tersimpan di database',
      'Error handling bekerja',
      'UX smooth',
    ],
  },
}),

/* ---------- HARI 165 ---------- */
CQ_DAY({
  hari: 165,
  judul: 'Integrasi API ↔ UI',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Sambungkan semua endpoint ke UI; loading & error states.',
  teori: `
## Integrasi API ↔ UI — Semua Fitur Terhubung

Hari ini: pastikan semua endpoint backend terhubung ke UI dengan sempurna.

### Checklist integrasi

- [ ] Semua API calls pakai service layer
- [ ] Loading states di semua async operations
- [ ] Error handling dengan user-friendly messages
- [ ] Empty states untuk data kosong
- [ ] Optimistic updates untuk UX yang baik
- [ ] Token auto-attach di semua requests

### Pattern integrasi yang baik

\`\`\`javascript
// src/services/taskService.js — semua API calls di sini
import api from "./api";

export const taskService = {
  getAll: (filters) => {
    const params = new URLSearchParams();
    Object.entries(filters || {}).forEach(([k, v]) => v && params.set(k, v));
    return api(\`/tasks?\${params}\`);
  },
  getById: (id) => api(\`/tasks/\${id}\`),
  create: (data) => api("/tasks", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => api(\`/tasks/\${id}\`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => api(\`/tasks/\${id}\`, { method: "DELETE" }),
  getComments: (taskId) => api(\`/tasks/\${taskId}/comments\`),
  addComment: (taskId, data) => api(\`/tasks/\${taskId}/comments\`, { method: "POST", body: JSON.stringify(data) })
};
\`\`\`

### Custom hook untuk tasks

\`\`\`javascript
// src/hooks/useTasks.js
import { useState, useCallback } from "react";
import taskService from "../services/taskService";

export function useTasks(filters = {}) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await taskService.getAll(filters);
      setTasks(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);
  
  const addTask = async (data) => {
    try {
      const res = await taskService.create(data);
      setTasks(prev => [res.data, ...prev]);
      return res.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };
  
  const updateTask = async (id, data) => {
    try {
      const res = await taskService.update(id, data);
      setTasks(prev => prev.map(t => t._id === id ? res.data : t));
      return res.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };
  
  const deleteTask = async (id) => {
    try {
      await taskService.delete(id);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      setError(err.message);
      loadTasks();  // rollback
    }
  };
  
  return { tasks, loading, error, loadTasks, addTask, updateTask, deleteTask };
}
\`\`\`

### Error handling di UI

\`\`\`javascript
// Toast notification untuk errors
const [toast, setToast] = useState(null);

const showError = (msg) => {
  setToast({ type: "error", msg });
  setTimeout(() => setToast(null), 3000);
};

// Di component
try {
  await addTask(data);
} catch (err) {
  showError("Gagal menambah task: " + err.message);
}
\`\`\`

### Loading skeleton

\`\`\`javascript
function TaskSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-line" style={{ width: "60%" }} />
      <div className="skeleton-line" style={{ width: "40%" }} />
      <div className="skeleton-line" style={{ width: "80%" }} />
    </div>
  );
}

// Pakai saat loading
{loading ? (
  <div className="tasks-grid">
    {[...Array(6)].map((_, i) => <TaskSkeleton key={i} />)}
  </div>
) : (
  <div className="tasks-grid">{tasks.map(...)}</div>
)}
\`\`\`

> **Integrasi yang baik** = semua endpoint terhubung, semua states ter-handle!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === services/taskService.js ===
import api from "./api";

export const taskService = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => v && params.set(k, v));
    return api(\`/tasks?\${params}\`);
  },
  getById: (id) => api(\`/tasks/\${id}\`),
  create: (data) => api("/tasks", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => api(\`/tasks/\${id}\`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => api(\`/tasks/\${id}\`, { method: "DELETE" }),
  getComments: (taskId) => api(\`/tasks/\${taskId}/comments\`),
  addComment: (taskId, data) => api(\`/tasks/\${taskId}/comments\`, { method: "POST", body: JSON.stringify(data) }),
  getStats: () => api("/stats/dashboard")
};

// === hooks/useTasks.js ===
import { useState, useCallback } from "react";
import taskService from "../services/taskService";

export function useTasks(filters = {}) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await taskService.getAll(filters);
      setTasks(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);
  
  const addTask = async (data) => {
    try {
      const res = await taskService.create(data);
      setTasks(prev => [res.data, ...prev]);
      return res.data;
    } catch (err) { setError(err.message); throw err; }
  };
  
  const updateTask = async (id, data) => {
    try {
      const res = await taskService.update(id, data);
      setTasks(prev => prev.map(t => t._id === id ? res.data : t));
      return res.data;
    } catch (err) { setError(err.message); throw err; }
  };
  
  const deleteTask = async (id) => {
    try {
      await taskService.delete(id);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) { setError(err.message); loadTasks(); }
  };
  
  return { tasks, loading, error, loadTasks, addTask, updateTask, deleteTask };
}

// === components/TaskSkeleton.jsx ===
export default function TaskSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-line" style={{ width: "60%" }} />
      <div className="skeleton-line" style={{ width: "40%" }} />
      <div className="skeleton-line" style={{ width: "80%" }} />
    </div>
  );
}`,
      penjelasan: 'Service layer, custom hook, dan loading skeleton untuk integrasi yang robust.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat service layer untuk semua resources
2. Buat custom hooks untuk data fetching
3. Implement loading skeletons
4. Implement error handling dengan toast
5. Test: semua CRUD operations end-to-end
6. Test: filter, search, pagination
7. Test: error states (network error, 404, 401)

**Target:** Semua endpoint terhubung dengan UI yang smooth.`,
  tantangan: 'Buat "offline support" — cache data di localStorage untuk offline access.',
  subTugas: [
    'Buat service layer lengkap',
    'Buat custom hooks',
    'Implement loading skeletons',
    'Error handling dengan toast',
    'Test semua integrasi',
  ],
  referensi: [
    { judul: 'React — Custom Hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Frontend: service layer + hooks ===
cd frontend/src

# Buat services
cat > services/taskService.js << 'EOF'
import api from "./api";

export const taskService = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => v && params.set(k, v));
    return api(\`/tasks?\${params}\`);
  },
  getById: (id) => api(\`/tasks/\${id}\`),
  create: (data) => api("/tasks", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => api(\`/tasks/\${id}\`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => api(\`/tasks/\${id}\`, { method: "DELETE" }),
  getComments: (taskId) => api(\`/tasks/\${taskId}/comments\`),
  addComment: (taskId, data) => api(\`/tasks/\${taskId}/comments\`, { method: "POST", body: JSON.stringify(data) })
};
EOF

# Buat hooks
cat > hooks/useTasks.js << 'EOF'
import { useState, useCallback } from "react";
import taskService from "../services/taskService";

export function useTasks(filters = {}) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await taskService.getAll(filters);
      setTasks(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);
  
  const addTask = async (data) => {
    try {
      const res = await taskService.create(data);
      setTasks(prev => [res.data, ...prev]);
      return res.data;
    } catch (err) { setError(err.message); throw err; }
  };
  
  const updateTask = async (id, data) => {
    try {
      const res = await taskService.update(id, data);
      setTasks(prev => prev.map(t => t._id === id ? res.data : t));
      return res.data;
    } catch (err) { setError(err.message); throw err; }
  };
  
  const deleteTask = async (id) => {
    try {
      await taskService.delete(id);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) { setError(err.message); loadTasks(); }
  };
  
  return { tasks, loading, error, loadTasks, addTask, updateTask, deleteTask };
}
EOF

# Test: npm run dev
# Semua API calls sekarang lewat service layer`,
    title: 'Integrasi API ↔ UI',
    note: 'Sambungkan semua endpoint ke UI dengan service layer dan custom hooks.',
    steps: [
      'Buat service layer untuk semua resources.',
      'Buat custom hooks untuk data fetching.',
      'Implement loading skeletons.',
      'Implement error handling dengan toast.',
      'Test semua CRUD end-to-end.',
    ],
    checklist: [
      'Semua API calls lewat service layer',
      'Loading states ditampilkan',
      'Error handling robust',
      'Empty states ada',
      'Optimistic updates bekerja',
    ],
  },
}),

/* ---------- HARI 166 ---------- */
CQ_DAY({
  hari: 166,
  judul: 'Testing Menyeluruh',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Test happy path & error path; catat bug.',
  teori: `
## Testing Menyeluruh — Pastikan Semua Berfungsi

Sebelum deploy, test semua fitur — happy path dan error path.

### Testing checklist

**Auth:**
- [ ] Register dengan data valid → 201 + token
- [ ] Register email duplikat → 409
- [ ] Register data invalid → 400
- [ ] Login dengan credentials benar → 200 + token
- [ ] Login credentials salah → 401
- [ ] Access protected route tanpa token → 401
- [ ] Access protected route dengan token expired → 401
- [ ] Logout → token cleared

**CRUD:**
- [ ] Create resource → 201
- [ ] Read all resources → 200 + data
- [ ] Read single resource → 200
- [ ] Read non-existent → 404
- [ ] Update resource → 200
- [ ] Delete resource → 204
- [ ] Filter by status → correct results
- [ ] Search → correct results
- [ ] Pagination → correct pages

**Frontend:**
- [ ] Login page → redirect ke dashboard
- [ ] Register page → auto login
- [ ] Dashboard → stats tampil
- [ ] Tasks page → CRUD berfungsi
- [ ] Filter/search → results update
- [ ] Error states → user-friendly messages
- [ ] Loading states → skeleton/spinner
- [ ] Empty states → helpful message

### Manual testing script

\`\`\`bash
# 1. Register
curl -X POST http://localhost:3000/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Test","email":"test@test.com","password":"test123"}'

# 2. Login
curl -X POST http://localhost:3000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"test@test.com","password":"test123"}'

# 3. Get tasks (dengan token)
curl http://localhost:3000/api/tasks \\
  -H "Authorization: Bearer TOKEN"

# 4. Create task
curl -X POST http://localhost:3000/api/tasks \\
  -H "Authorization: Bearer TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"judul":"Test task","status":"todo"}'
\`\`\`

### Bug tracking

Buat list bug yang ditemukan:

| # | Bug | Severity | Status |
|---|-----|----------|--------|
| 1 | Login gagal dengan email uppercase | Medium | Fixed |
| 2 | Tasks tidak refresh setelah create | Low | Fixed |
| 3 | ... | ... | ... |

> **Testing yang teliti** = bug yang sedikit = user yang senang!
`,
  contohKode: [
    {
      bahasa: 'bash',
      kode: `# === Testing script ===
# Test auth flow
curl -X POST http://localhost:3000/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Test User","email":"test@test.com","password":"test123"}'

TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"test@test.com","password":"test123"}' | jq -r '.token')

echo "Token: $TOKEN"

# Test protected route
curl http://localhost:3000/api/tasks \\
  -H "Authorization: Bearer $TOKEN"

# Test CRUD
curl -X POST http://localhost:3000/api/tasks \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"judul":"Test","status":"todo","prioritas":"medium"}'

# Test filter
curl "http://localhost:3000/api/tasks?status=todo" \\
  -H "Authorization: Bearer $TOKEN"

# Test error cases
curl http://localhost:3000/api/tasks/invalid-id \\
  -H "Authorization: Bearer $TOKEN"

curl http://localhost:3000/api/tasks \\
  -H "Authorization: Bearer invalid-token"`,
      penjelasan: 'Script testing untuk API endpoints.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Test semua auth endpoints (register, login, profile)
2. Test semua CRUD endpoints
3. Test filter, search, pagination
4. Test error cases (401, 404, 400, 409)
5. Test frontend flows (login, CRUD, filter)
6. Catat semua bug yang ditemukan
7. Prioritaskan bug untuk fixing

**Target:** Semua fitur ter-test, bug teridentifikasi.`,
  tantangan: 'Buat "automated test" — simple test script dengan Node.js.',
  subTugas: [
    'Test auth flow lengkap',
    'Test CRUD endpoints',
    'Test filter/search/pagination',
    'Test error cases',
    'Test frontend flows',
    'Catat bug',
  ],
  referensi: [
    { judul: 'Postman — Testing', url: 'https://learning.postman.com/docs/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Testing checklist ===
# Test auth
curl -X POST http://localhost:3000/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Test","email":"test@test.com","password":"test123"}'

# Test login
curl -X POST http://localhost:3000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"test@test.com","password":"test123"}'

# Test tasks (ganti TOKEN dengan token dari login)
curl http://localhost:3000/api/tasks \\
  -H "Authorization: Bearer YOUR_TOKEN"

# Test CRUD
curl -X POST http://localhost:3000/api/tasks \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"judul":"Test","status":"todo"}'

# Test filter
curl "http://localhost:3000/api/tasks?status=todo" \\
  -H "Authorization: Bearer YOUR_TOKEN"

# Test error: invalid token
curl http://localhost:3000/api/tasks \\
  -H "Authorization: Bearer invalid"

# Test error: not found
curl http://localhost:3000/api/tasks/000000000000000000000000 \\
  -H "Authorization: Bearer YOUR_TOKEN"`,
    title: 'Testing Menyeluruh',
    note: 'Test semua fitur — happy path dan error path.',
    steps: [
      'Test auth flow (register, login, profile).',
      'Test CRUD endpoints.',
      'Test filter, search, pagination.',
      'Test error cases.',
      'Test frontend flows.',
      'Catat bug.',
    ],
    checklist: [
      'Auth flow ter-test',
      'CRUD endpoints ter-test',
      'Filter/search ter-test',
      'Error cases ter-test',
      'Frontend flows ter-test',
      'Bug list dibuat',
    ],
  },
}),

/* ---------- HARI 167 ---------- */
CQ_DAY({
  hari: 167,
  judul: 'Bug Fixing & Polish',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Perbaiki bug + polish UI/UX.',
  teori: `
## Bug Fixing & Polish — Rapikan Sebelum Deploy

Perbaiki bug yang ditemukan dan polish UI/UX sebelum deploy.

### Bug fixing workflow

1. **Prioritaskan** — critical > high > medium > low
2. **Reproduce** — pastikan bug bisa di-reproduce
3. **Fix** — perbaiki root cause, bukan symptom
4. **Test** — pastikan fix tidak break fitur lain
5. **Document** — catat apa yang diperbaiki

### Common bugs & fixes

**CORS error:**
\`\`\`javascript
// Backend: pastikan CORS include frontend URL
app.use(cors({ origin: "http://localhost:5173" }));
\`\`\`

**Token not attached:**
\`\`\`javascript
// Frontend: pastikan token di localStorage
const token = localStorage.getItem("token");
// Pastikan api.js include Authorization header
\`\`\`

**Date serialization:**
\`\`\`javascript
// Backend: MongoDB Date → JSON string
// Frontend: parse date dengan new Date()
const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString("id-ID") : "-";
\`\`\`

### UI/UX polish checklist

- [ ] Loading states untuk semua async operations
- [ ] Error messages yang user-friendly
- [ ] Empty states dengan helpful message
- [ ] Success feedback (toast/notification)
- [ ] Form validation dengan inline errors
- [ ] Responsive design (mobile friendly)
- [ ] Consistent spacing & typography
- [ ] Hover & active states untuk interactivity
- [ ] Disabled states untuk buttons saat loading
- [ ] Confirm dialogs untuk destructive actions

### CSS polish

\`\`\`css
/* Smooth transitions */
* { transition: all 0.2s ease; }

/* Better buttons */
button {
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-weight: 500;
}
button:hover { opacity: 0.9; transform: translateY(-1px); }
button:active { transform: translateY(0); }
button:disabled { opacity: 0.5; cursor: not-allowed; }

/* Card hover effect */
.card { transition: box-shadow 0.2s, transform 0.2s; }
.card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.15); transform: translateY(-2px); }

/* Loading spinner */
.spinner {
  width: 24px; height: 24px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #DC2626;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
\`\`\`

> **Polish** membuat perbedaan antara "bekerja" dan "professional"!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Toast notification ===
// src/components/Toast.jsx
export default function Toast({ toast }) {
  if (!toast) return null;
  
  const colors = { success: "#10B981", error: "#EF4444", info: "#3B82F6" };
  
  return (
    <div style={{
      position: "fixed", top: "20px", right: "20px", zIndex: 1000,
      padding: "12px 20px", borderRadius: "8px", color: "white",
      background: colors[toast.type] || colors.info,
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      animation: "slideIn 0.3s ease"
    }}>
      {toast.msg}
    </div>
  );
}

// src/hooks/useToast.js
import { useState, useCallback } from "react";

export function useToast() {
  const [toast, setToast] = useState(null);
  
  const showToast = useCallback((msg, type = "info") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);
  
  return { toast, showToast };
}

// Pakai di component
const { toast, showToast } = useToast();

try {
  await addTask(data);
  showToast("Task berhasil ditambahkan!", "success");
} catch (err) {
  showToast("Gagal: " + err.message, "error");
}`,
      penjelasan: 'Toast notification dan UI polish untuk better UX.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Fix semua bug yang ditemukan di hari 166
2. Tambah loading states untuk semua async operations
3. Tambah error handling dengan toast notifications
4. Tambah empty states
5. Polish CSS: transitions, hover effects, spacing
6. Test responsive design di mobile
7. Test semua flows lagi setelah polish

**Target:** App polished dan siap deploy.`,
  tantangan: 'Buat "dark mode" — toggle theme dengan CSS variables.',
  subTugas: [
    'Fix semua bug',
    'Tambah loading states',
    'Tambah toast notifications',
    'Tambah empty states',
    'Polish CSS',
    'Test responsive',
  ],
  referensi: [
    { judul: 'CSS — Transitions', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Bug fixing & polish ===
cd frontend/src

# Buat Toast component
cat > components/Toast.jsx << 'EOF'
export default function Toast({ toast }) {
  if (!toast) return null;
  const colors = { success: "#10B981", error: "#EF4444", info: "#3B82F6" };
  return (
    <div style={{
      position: "fixed", top: "20px", right: "20px", zIndex: 1000,
      padding: "12px 20px", borderRadius: "8px", color: "white",
      background: colors[toast.type] || colors.info,
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
    }}>
      {toast.msg}
    </div>
  );
}
EOF

# Buat useToast hook
cat > hooks/useToast.js << 'EOF'
import { useState, useCallback } from "react";

export function useToast() {
  const [toast, setToast] = useState(null);
  const showToast = useCallback((msg, type = "info") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);
  return { toast, showToast };
}
EOF

# Update CSS untuk polish
cat >> index.css << 'EOF'

/* Polish */
* { transition: all 0.2s ease; }
button:hover { opacity: 0.9; transform: translateY(-1px); }
button:active { transform: translateY(0); }
.card:hover { boxShadow: 0 4px 12px rgba(0,0,0,0.15); transform: translateY(-2px); }

.spinner {
  width: 24px; height: 24px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #DC2626;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
EOF

npm run dev`,
    title: 'Bug Fixing & Polish',
    note: 'Perbaiki bug dan polish UI/UX sebelum deploy.',
    steps: [
      'Fix semua bug yang ditemukan.',
      'Tambah loading states.',
      'Tambah toast notifications.',
      'Tambah empty states.',
      'Polish CSS.',
      'Test responsive.',
    ],
    checklist: [
      'Semua bug ter-fix',
      'Loading states ada',
      'Error handling robust',
      'Empty states ada',
      'UI polished',
      'Responsive berfungsi',
    ],
  },
}),

/* ---------- HARI 168 ---------- */
CQ_DAY({
  hari: 168,
  judul: 'Deploy Preview',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Deploy versi awal ke Vercel/Render untuk testing publik.',
  teori: `
## Deploy Preview — Live di Internet

Deploy versi awal ke cloud — test di device nyata dan share ke teman.

### Deploy frontend ke Vercel

1. Push kode ke GitHub
2. Buka [vercel.com](https://vercel.com) → Sign up dengan GitHub
3. Import repository → Vercel auto-detect React
4. Set environment variables:
   - \`VITE_API_URL\` = URL backend (untuk saat ini: http://localhost:3000/api — nanti diganti)
5. Deploy → dapat URL seperti \`myapp.vercel.app\`

### Deploy backend ke Render

1. Push kode backend ke GitHub (bisa repo terpisah atau monorepo)
2. Buka [render.com](https://render.com) → Sign up
3. New → Web Service → connect GitHub repo
4. Settings:
   - Build Command: \`npm install\`
   - Start Command: \`node index.js\`
   - Environment Variables: \`MONGODB_URI\`, \`JWT_SECRET\`, \`FRONTEND_URL\` (URL Vercel)
5. Deploy → dapat URL seperti \`myapp.onrender.com\`

### Update frontend untuk production

\`\`\`javascript
// .env.production
VITE_API_URL=https://myapp.onrender.com/api
\`\`\`

Atau set di Vercel dashboard → Environment Variables.

### Update backend CORS untuk production

\`\`\`javascript
// Backend: index.js
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));
\`\`\`

### Test checklist

- [ ] Frontend live di Vercel
- [ ] Backend live di Render
- [ ] Frontend bisa akses backend (CORS OK)
- [ ] Auth flow berfungsi di production
- [ ] CRUD operations berfungsi
- [ ] Database terhubung (MongoDB Atlas)
- [ ] Error handling bekerja di production

> **Deploy preview** = test di dunia nyata — bug yang tidak terlihat di localhost akan muncul!
`,
  contohKode: [
    {
      bahasa: 'bash',
      kode: `# === Deploy commands ===

# 1. Push ke GitHub
git add .
git commit -m "feat: full stack app ready for deploy"
git push origin main

# 2. Deploy frontend ke Vercel
# Buka vercel.com → Import repo → Set env vars → Deploy
# Atau via CLI:
npm i -g vercel
vercel --prod

# 3. Deploy backend ke Render
# Buka render.com → New Web Service → Connect GitHub
# Settings:
#   Build: npm install
#   Start: node index.js
#   Env: MONGODB_URI, JWT_SECRET, FRONTEND_URL

# 4. Update frontend .env untuk production
# VITE_API_URL=https://your-app.onrender.com/api

# 5. Test production
# Buka https://your-app.vercel.app
# Test: register → login → CRUD tasks`,
      penjelasan: 'Commands untuk deploy frontend dan backend ke cloud.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Push kode ke GitHub
2. Deploy frontend ke Vercel
3. Deploy backend ke Render
4. Set environment variables di kedua platform
5. Update CORS untuk production domain
6. Test semua fitur di production URL
7. Catat bug yang muncul di production

**Target:** App live di internet dan berfungsi penuh.`,
  tantangan: 'Buat "staging environment" — deploy branch development terpisah.',
  subTugas: [
    'Push kode ke GitHub',
    'Deploy frontend ke Vercel',
    'Deploy backend ke Render',
    'Set environment variables',
    'Test production',
  ],
  referensi: [
    { judul: 'Vercel Docs', url: 'https://vercel.com/docs' },
    { judul: 'Render Docs', url: 'https://render.com/docs' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Deploy preview ===
# 1. Push ke GitHub
git add .
git commit -m "feat: deploy preview"
git push origin main

# 2. Frontend → Vercel
# Buka vercel.com → Import GitHub repo
# Set env: VITE_API_URL=http://localhost:3000/api (sementara)
# Deploy → dapat URL

# 3. Backend → Render
# Buka render.com → New Web Service
# Build: npm install
# Start: node index.js
# Env vars:
#   MONGODB_URI=mongodb+srv://...
#   JWT_SECRET=...
#   FRONTEND_URL=https://your-app.vercel.app
# Deploy → dapat URL

# 4. Update frontend env di Vercel
# VITE_API_URL=https://your-app.onrender.com/api

# 5. Test production
curl https://your-app.onrender.com/api/health
# Buka https://your-app.vercel.app
# Test register → login → CRUD`,
    title: 'Deploy Preview',
    note: 'Deploy versi awal ke Vercel dan Render untuk testing publik.',
    steps: [
      'Push kode ke GitHub.',
      'Deploy frontend ke Vercel.',
      'Deploy backend ke Render.',
      'Set environment variables.',
      'Update CORS untuk production.',
      'Test semua fitur di production.',
    ],
    checklist: [
      'Frontend live di Vercel',
      'Backend live di Render',
      'CORS berfungsi di production',
      'Auth flow berfungsi',
      'CRUD berfungsi',
      'Database terhubung',
    ],
  },
}),

/* ---------- HARI 169 ---------- */
CQ_DAY({
  hari: 169,
  judul: 'Dokumentasi & README',
  jenis: 'latihan',
  durasiMenit: 30,
  tujuan: 'README proyek: fitur, tech stack, cara menjalankan.',
  teori: `
## Dokumentasi & README — Proyek yang Bisa Di-share

README yang baik = orang lain bisa menjalankan proyekmu.

### README template

\`\`\`markdown
# TaskFlow — Task Manager App

App task manager untuk tim kecil dengan React + Express + MongoDB.

## Fitur

- ✅ User authentication (register/login/JWT)
- ✅ Task CRUD dengan filter & search
- ✅ Task assignment ke team members
- ✅ Dashboard dengan statistics
- ✅ Comments di tasks
- ✅ Responsive design

## Tech Stack

- **Frontend**: React 18, Vite, React Router, Context API
- **Backend**: Node.js, Express, Mongoose
- **Database**: MongoDB Atlas
- **Auth**: JWT + bcrypt
- **Deploy**: Vercel (frontend) + Render (backend)

## Demo

🔗 Live Demo: [https://your-app.vercel.app](https://your-app.vercel.app)

## Screenshots

![Dashboard](screenshots/dashboard.png)
![Tasks](screenshots/tasks.png)

## Menjalankan Secara Lokal

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (atau MongoDB lokal)

### Backend
\`\`\`bash
cd backend
npm install
cp .env.example .env  # isi MONGODB_URI dan JWT_SECRET
npm run dev
# API jalan di http://localhost:3000
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm install
npm run dev
# App jalan di http://localhost:5173
\`\`\`

### Environment Variables

**Backend (.env):**
\`\`\`
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-secret
PORT=3000
FRONTEND_URL=http://localhost:5173
\`\`\`

**Frontend (.env):**
\`\`\`
VITE_API_URL=http://localhost:3000/api
\`\`\`

## API Documentation

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user baru |
| POST | /api/auth/login | Login user |
| GET | /api/tasks | Get semua tasks |
| POST | /api/tasks | Create task baru |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/stats/dashboard | Dashboard statistics |

## Struktur Proyek

\`\`\`
├── backend/
│   ├── config/      # DB connection
│   ├── models/      # Mongoose schemas
│   ├── controllers/ # Business logic
│   ├── routes/      # Express routes
│   ├── middleware/  # Auth, error handler
│   └── index.js     # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── context/     # Auth context
│   │   ├── hooks/       # Custom hooks
│   │   └── services/    # API services
│   └── index.html
└── README.md
\`\`\`

## Roadmap

- [ ] File upload untuk attachments
- [ ] Real-time notifications
- [ ] Team collaboration features
- [ ] Mobile app (React Native)

## Kontribusi

Kontribusi welcome! Silakan buat issue atau pull request.

## Lisensi

MIT License
\`\`\`

### Tips dokumentasi

1. **Jelaskan apa app ini** dalam 1-2 kalimat
2. **List fitur** yang sudah ada
3. **Cara menjalankan** harus jelas dan tested
4. **Environment variables** didokumentasikan
5. **API documentation** untuk developer lain
6. **Screenshots** untuk visual appeal
7. **Roadmap** untuk future plans

> **README yang baik** = portfolio yang berbicara sendiri!
`,
  contohKode: [
    {
      bahasa: 'markdown',
      kode: `# TaskFlow — Task Manager App

App task manager untuk tim kecil dengan React + Express + MongoDB.

## Fitur

- ✅ User authentication (register/login/JWT)
- ✅ Task CRUD dengan filter & search
- ✅ Task assignment ke team members
- ✅ Dashboard dengan statistics
- ✅ Comments di tasks
- ✅ Responsive design

## Tech Stack

- **Frontend**: React 18, Vite, React Router, Context API
- **Backend**: Node.js, Express, Mongoose
- **Database**: MongoDB Atlas
- **Auth**: JWT + bcrypt
- **Deploy**: Vercel + Render

## Demo

🔗 Live Demo: https://your-app.vercel.app

## Menjalankan Secara Lokal

### Backend
\`\`\`bash
cd backend
npm install
cp .env.example .env
npm run dev
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## Environment Variables

**Backend:** MONGODB_URI, JWT_SECRET, PORT, FRONTEND_URL
**Frontend:** VITE_API_URL

## API Documentation

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/tasks | Get tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Struktur Proyek

\`\`\`
├── backend/    # Express API
├── frontend/   # React app
└── README.md
\`\`\`

## Lisensi

MIT License`,
      penjelasan: 'README template lengkap untuk proyek MERN.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Tulis README.md dengan template di atas
2. Tambah screenshots dari app live
3. Test: ikuti instruksi README dari awal
4. Pastikan semua steps berjalan tanpa error
5. Tambah .env.example untuk reference

**Target:** README lengkap dan tested.`,
  tantangan: 'Buat "API documentation" — Swagger/OpenAPI spec untuk endpoints.',
  subTugas: [
    'Tulis README lengkap',
    'Tambah screenshots',
    'Test instruksi dari awal',
    'Buat .env.example',
    'Tambah API documentation',
  ],
  referensi: [
    { judul: 'README Best Practices', url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === README & dokumentasi ===
cd merstack-app  # atau folder proyekmu

# Buat README.md
cat > README.md << 'EOF'
# TaskFlow — Task Manager App

App task manager untuk tim kecil dengan React + Express + MongoDB.

## Fitur
- ✅ Auth (register/login/JWT)
- ✅ Task CRUD dengan filter & search
- ✅ Dashboard statistics
- ✅ Comments di tasks
- ✅ Responsive design

## Tech Stack
- Frontend: React 18 + Vite + React Router
- Backend: Node.js + Express + Mongoose
- Database: MongoDB Atlas
- Auth: JWT + bcrypt

## Demo
🔗 Live: https://your-app.vercel.app

## Menjalankan Lokal

### Backend
\`\`\`bash
cd backend && npm install
cp .env.example .env  # isi MONGODB_URI & JWT_SECRET
npm run dev
\`\`\`

### Frontend
\`\`\`bash
cd frontend && npm install
npm run dev
\`\`\`

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/tasks | Get tasks |
| POST | /api/tasks | Create task |

## Lisensi
MIT
EOF

# Buat .env.example
cat > backend/.env.example << 'EOF'
MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/myapp
JWT_SECRET=your-super-secret-key
PORT=3000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
EOF

# Buat screenshots folder
mkdir -p screenshots
# (tambahkan screenshots manual)

echo "README selesai!"`,
    title: 'Dokumentasi & README',
    note: 'Tulis README lengkap untuk proyekmu.',
    steps: [
      'Tulis README.md dengan template.',
      'Tambah screenshots.',
      'Test instruksi dari awal.',
      'Buat .env.example.',
      'Tambah API documentation.',
    ],
    checklist: [
      'README lengkap',
      'Screenshots ada',
      'Instruksi tested',
      '.env.example ada',
      'API docs ada',
    ],
  },
}),

/* ---------- HARI 170 ---------- */
CQ_DAY({
  hari: 170,
  judul: 'PROYEK: MERN App',
  jenis: 'proyek',
  durasiMenit: 60,
  tujuan: 'TITIK AKHIR FASE 15: MERN App lengkap — frontend React + backend Express + MongoDB + auth + deploy preview.',
  teori: `
## 🏆 BOSS BATTLE: MERN App Lengkap

Ini momen besar — kamu telah belajar semua skill yang dibutuhkan untuk membangun aplikasi full-stack. Hari ini: **selesaikan dan polish proyekmu**.

### Final checklist

**Backend:**
- [ ] MongoDB Atlas cluster setup
- [ ] Mongoose models untuk semua entities
- [ ] Auth: register, login, JWT, protected routes
- [ ] CRUD endpoints untuk resource utama
- [ ] Fitur kedua (comments/filter/upload)
- [ ] Dashboard stats endpoint
- [ ] Error handling robust
- [ ] CORS untuk frontend

**Frontend:**
- [ ] Vite React project setup
- [ ] Routing dengan protected routes
- [ ] Auth flow (login/register/logout)
- [ ] Dashboard dengan stats
- [ ] CRUD pages untuk resource utama
- [ ] Filter, search, pagination
- [ ] Loading/error/empty states
- [ ] Responsive design

**Deploy:**
- [ ] Backend deployed ke Render
- [ ] Frontend deployed ke Vercel
- [ ] Environment variables set
- [ ] CORS configured untuk production
- [ ] Semua fitur berfungsi di production

**Dokumentasi:**
- [ ] README lengkap
- [ ] API documentation
- [ ] Screenshots
- [ ] .env.example

### Rubrik Penilaian

| Aspek | Poin |
|-------|------|
| Fungsionalitas (semua fitur jalan) | 30 |
| UI/UX (desain, responsive, states) | 25 |
| Code Quality (struktur, clean code) | 20 |
| Auth & Security (JWT, validation) | 15 |
| Dokumentasi & Deploy | 10 |

> **Ini adalah proyek terbesarmu sejauh ini** — kamu telah belajar semuanya dari HTML sampai deployment!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Final checklist reminder ===
// Backend endpoints yang harus ada:
// POST /api/auth/register
// POST /api/auth/login
// GET /api/users/profile
// GET /api/tasks (dengan filter)
// POST /api/tasks
// PUT /api/tasks/:id
// DELETE /api/tasks/:id
// GET /api/tasks/:id/comments
// POST /api/tasks/:id/comments
// GET /api/stats/dashboard
// GET /api/health

// Frontend pages yang harus ada:
// /login — Login form
// /register — Register form
// /dashboard — Stats + recent tasks
// /tasks — Task list dengan CRUD
// /profile — User profile
// /admin — Admin panel (optional)

// States yang harus ditangani:
// Loading → skeleton/spinner
// Error → toast/alert
// Empty → helpful message
// Success → feedback`,
      penjelasan: 'Final checklist untuk boss battle.'
    }
  ],
  latihan: `**Proyek Boss (~60 menit):**

1. Review semua checklist di atas
2. Fix bug yang tersisa
3. Polish UI/UX
4. Test semua flows end-to-end
5. Deploy final ke production
6. Test di production URL
7. Tulis README final
8. Rayakan — kamu baru saja menyelesaikan MERN App!

**Target:** MERN App lengkap, deployed, dan production-ready!`,
  tantangan: 'Tambahkan "one more feature" — file upload, notifications, atau real-time.',
  subTugas: [
    'Semua fitur MVP jalan end-to-end',
    'Auth & protected routes',
    'UI rapi & responsif',
    'Deploy frontend & backend',
    'README lengkap',
    'Demo ke diri sendiri: coba gunakan seperti user nyata',
  ],
  referensi: [
    { judul: 'MERN Stack Docs', url: 'https://www.mongodb.com/resources/languages/mern-stack' },
    { judul: 'React Docs', url: 'https://react.dev' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === BOSS: MERN App Final ===
# Review checklist dan polish

# 1. Test backend
cd backend
curl http://localhost:3000/api/health
curl -X POST http://localhost:3000/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Boss","email":"boss@test.com","password":"boss123"}'

# 2. Test frontend
cd ../frontend
npm run dev
# Buka http://localhost:5173
# Test: register → login → dashboard → CRUD tasks

# 3. Deploy production
# Backend → Render
git add . && git commit -m "feat: boss app complete" && git push origin main
# Render auto-deploy

# 4. Frontend → Vercel
# Vercel auto-deploy dari GitHub

# 5. Test production
# Buka https://your-app.vercel.app
# Test semua fitur

# 6. Final README
echo "# MERN App — Selesai! 🎉" > FINAL.md

# Selamat! Kamu telah menyelesaikan MERN App!`,
    title: 'PROYEK: MERN App',
    note: 'Boss battle! Selesaikan MERN App lengkap — frontend + backend + database + auth + deploy.',
    steps: [
      'Review semua checklist.',
      'Fix bug yang tersisa.',
      'Polish UI/UX.',
      'Test semua flows end-to-end.',
      'Deploy final ke production.',
      'Test di production URL.',
      'Tulis README final.',
      'Rayakan pencapaian!',
    ],
    checklist: [
      'Semua fitur MVP jalan',
      'Auth & protected routes berfungsi',
      'UI rapi & responsif',
      'Backend deployed',
      'Frontend deployed',
      'README lengkap',
      'Production tested',
    ],
  },
}),

]);
