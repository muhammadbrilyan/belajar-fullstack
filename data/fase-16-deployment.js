/* ============================================================
   FASE 16 — Deployment + Final (Hari 171-180)
   Deploy ke produksi, optimasi, portfolio, dan final project.
   ============================================================ */
CQ_DAYS(16, [

/* ---------- HARI 171 ---------- */
CQ_DAY({
  hari: 171,
  judul: 'GitHub Final Setup & Repo',
  jenis: 'latihan',
  durasiMenit: 35,
  tujuan: 'Rapikan repo: README, .gitignore, branch main, release pertama.',
  teori: `
## GitHub Final Setup — Repo yang Profesional

Repo yang rapi = kesan pertama yang baik untuk recruiter dan kolaborator.

### Repo structure yang ideal

\`\`\`
my-merstack-app/
├── README.md           ← Wajib! Jujur: harus ada
├── .gitignore          ← node_modules, .env, dist
├── LICENSE             ← MIT (opsional tapi bagus)
├── backend/            ← Express API
│   ├── .env.example    ← Template env vars
│   ├── package.json
│   └── ...
├── frontend/           ← React app
│   ├── .env.example
│   ├── package.json
│   └── ...
└── docs/               ← Dokumentasi tambahan (opsional)
\`\`\`

### .gitignore yang benar

\`\`\`
# Dependencies
node_modules/

# Environment
.env
.env.local
.env.*.local

# Build
frontend/dist/
build/

# IDE
.vscode/
.idea/
*.swp

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*

# Coverage
coverage/
\`\`\`

### README checklist

- [ ] Nama project & deskripsi 1-2 kalimat
- [ ] Live demo URL
- [ ] Screenshots
- [ ] Fitur utama
- [ ] Tech stack
- [ ] Cara menjalankan lokal
- [ ] Environment variables
- [ ] API documentation (ringkas)
- [ ] Lisensi

### Git workflow untuk production

\`\`\`bash
# Commit message convention
git commit -m "feat: add task comments"
git commit -m "fix: login redirect bug"
git commit -m "docs: update README"

# Branch strategy (simple)
main        ← production-ready
feature/*   ← fitur baru (optional untuk solo project)
\`\`\`

### GitHub repo settings

- **Description** — 1 kalimat tentang project
- **Topics/tags** — react, nodejs, mongodb, express, mern
- **Website** — URL live demo
- **About** — deskripsi + website + topics

> **Repo yang rapi** = portfolio yang berbicara sebelum kamu bicara!
`,
  contohKode: [
    {
      bahasa: 'bash',
      kode: `# === GitHub setup commands ===
cd merstack-app

# Pastikan .gitignore benar
cat > .gitignore << 'EOF'
node_modules/
.env
.env.local
frontend/dist/
*.log
.DS_Store
.vscode/
.idea/
EOF

# Pastikan .env tidak ter-commit
git rm --cached backend/.env 2>/dev/null || true
git rm --cached frontend/.env 2>/dev/null || true

# Buat .env.example untuk dokumentasi
cat > backend/.env.example << 'EOF'
MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/myapp
JWT_SECRET=your-super-secret-key-here
PORT=3000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
EOF

cat > frontend/.env.example << 'EOF'
VITE_API_URL=http://localhost:3000/api
EOF

# Commit dan push
git add .
git commit -m "chore: setup repo for production"
git push origin main

# Buat release pertama di GitHub
# Buka repo → Releases → Create new release → Tag: v1.0.0`,
      penjelasan: 'Commands untuk setup repo GitHub yang profesional.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Review .gitignore — pastikan .env dan node_modules tidak ter-commit
2. Buat .env.example untuk backend dan frontend
3. Finalisasi README.md
4. Commit dan push ke GitHub
5. Set repo description, topics, website di GitHub
6. Buat release v1.0.0

**Target:** Repo GitHub profesional dan siap di-share.`,
  tantangan: 'Buat "CONTRIBUTING.md" — panduan untuk kontributor.',
  subTugas: [
    'Rapikan .gitignore',
    'Buat .env.example',
    'Finalisasi README',
    'Commit dan push',
    'Set GitHub repo settings',
  ],
  referensi: [
    { judul: 'GitHub — About repositories', url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-repositories' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd merstack-app

# Pastikan .env tidak ter-commit
git rm --cached backend/.env 2>/dev/null || true
git rm --cached frontend/.env 2>/dev/null || true

# Buat .env.example
cat > backend/.env.example << 'EOF'
MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/myapp
JWT_SECRET=your-secret-key
PORT=3000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
EOF

cat > frontend/.env.example << 'EOF'
VITE_API_URL=http://localhost:3000/api
EOF

# Commit dan push
git add .
git commit -m "chore: setup repo for production"
git push origin main

# Buat release di GitHub (manual via web)
echo "Repo siap! Buka GitHub → Releases → Create v1.0.0"`,
    title: 'GitHub Final Setup & Repo',
    note: 'Rapikan repo GitHub untuk portfolio profesional.',
    steps: [
      'Review .gitignore.',
      'Buat .env.example files.',
      'Finalisasi README.',
      'Commit dan push.',
      'Set GitHub repo settings.',
      'Buat release v1.0.0.',
    ],
    checklist: [
      '.gitignore benar',
      '.env tidak ter-commit',
      '.env.example ada',
      'README lengkap',
      'Repo settings di-set',
      'Release dibuat',
    ],
  },
}),

/* ---------- HARI 172 ---------- */
CQ_DAY({
  hari: 172,
  judul: 'Deploy Frontend (Vercel/Netlify)',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Deploy React app ke Vercel/Netlify — gratis & auto-deploy dari GitHub.',
  teori: `
## Deploy Frontend — Vercel & Netlify

Deploy React app ke cloud gratis dengan auto-deploy dari GitHub.

### Vercel (recommended untuk React)

**Cara deploy:**
1. Push kode ke GitHub
2. Buka [vercel.com](https://vercel.com) → Sign up dengan GitHub
3. "Add New Project" → Import repository
4. Vercel auto-detect Vite/React
5. Set environment variables:
   - \`VITE_API_URL\` = \`https://your-backend.onrender.com/api\`
6. Click "Deploy" → dapat URL \`your-app.vercel.app\`

**Keuntungan Vercel:**
- Auto-deploy setiap push ke main
- Preview deployments untuk PR
- Edge network (cepat)
- Gratis untuk personal projects
- Custom domain support

### Netlify (alternatif)

**Cara deploy:**
1. Push kode ke GitHub
2. Buka [netlify.com](https://netlify.com) → Sign up
3. "Add new site" → "Import from Git"
4. Build settings:
   - Build command: \`npm run build\`
   - Publish directory: \`dist\`
5. Set environment variables
6. Deploy

### Vercel CLI (alternatif)

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd frontend
vercel --prod

# Set env vars
vercel env add VITE_API_URL
\`\`\`

### Environment variables di Vercel

Dashboard → Project → Settings → Environment Variables:

| Name | Value | Environment |
|------|-------|-------------|
| VITE_API_URL | https://api.onrender.com/api | Production, Preview, Development |

### Custom domain (opsional)

Vercel → Settings → Domains → Add domain → follow instructions (DNS setup).

### SPA routing fix

Untuk React Router, tambahkan \`vercel.json\`:

\`\`\`json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
\`\`\`

Atau \`_redirects\` file untuk Netlify:

\`\`\`
/* /index.html 200
\`\`\`

> **Deploy frontend** = app kamu live di internet dalam hitungan menit!
`,
  contohKode: [
    {
      bahasa: 'json',
      kode: `// === vercel.json untuk SPA routing ===
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" }
      ]
    }
  ]
}

// === netlify.toml ===
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

// === .env.production ===
VITE_API_URL=https://your-backend.onrender.com/api`,
      penjelasan: 'Config files untuk Vercel dan Netlify deployment.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Push kode frontend ke GitHub
2. Deploy ke Vercel (import dari GitHub)
3. Set VITE_API_URL environment variable
4. Tambah vercel.json untuk SPA routing
5. Test: buka URL Vercel → app jalan
6. Test: refresh di route /dashboard → tidak 404

**Target:** Frontend live di Vercel dengan routing yang benar.`,
  tantangan: 'Setup custom domain — beli domain murah dan hubungkan ke Vercel.',
  subTugas: [
    'Push kode ke GitHub',
    'Deploy ke Vercel/Netlify',
    'Set environment variables',
    'Setup SPA routing',
    'Test production URL',
  ],
  referensi: [
    { judul: 'Vercel — Deploy React', url: 'https://vercel.com/docs/frameworks/react' },
    { judul: 'Netlify — Deploy React', url: 'https://docs.netlify.com/frameworks/react/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Deploy frontend ke Vercel ===
cd frontend

# Pastikan build berhasil
npm run build

# Push ke GitHub
git add .
git commit -m "chore: prepare for deployment"
git push origin main

# Deploy via Vercel CLI (opsional)
npm i -g vercel
vercel login
vercel --prod

# Atau via web:
# 1. Buka vercel.com
# 2. Import GitHub repo
# 3. Set VITE_API_URL=https://your-backend.onrender.com/api
# 4. Deploy

# Test
curl https://your-app.vercel.app`,
    title: 'Deploy Frontend (Vercel/Netlify)',
    note: 'Deploy React app ke Vercel atau Netlify.',
    steps: [
      'Push kode ke GitHub.',
      'Deploy ke Vercel/Netlify.',
      'Set environment variables.',
      'Setup SPA routing.',
      'Test production URL.',
    ],
    checklist: [
      'Frontend deployed',
      'Environment variables set',
      'SPA routing berfungsi',
      'App accessible di URL',
      'Build sukses',
    ],
  },
}),

/* ---------- HARI 173 ---------- */
CQ_DAY({
  hari: 173,
  judul: 'Deploy Backend (Render/Railway)',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Deploy Express API ke Render/Railway dengan MongoDB Atlas.',
  teori: `
## Deploy Backend — Render & Railway

Deploy Express API ke cloud dengan MongoDB Atlas.

### Render (recommended)

**Cara deploy:**
1. Push kode backend ke GitHub
2. Buka [render.com](https://render.com) → Sign up
3. "New" → "Web Service"
4. Connect GitHub repository
5. Settings:
   - **Name**: your-api-name
   - **Region**: Singapore (terdekat untuk Indonesia)
   - **Branch**: main
   - **Build Command**: \`npm install\`
   - **Start Command**: \`node index.js\`
   - **Instance Type**: Free
6. Environment Variables:
   - \`MONGODB_URI\` = MongoDB Atlas connection string
   - \`JWT_SECRET\` = secret key
   - \`FRONTEND_URL\` = https://your-app.vercel.app
   - \`NODE_ENV\` = production
   - \`PORT\` = (auto-set by Render)
7. "Create Web Service" → tunggu deploy
8. Dapat URL: \`https://your-api.onrender.com\`

### Railway (alternatif)

1. Buka [railway.app](https://railway.app)
2. "New Project" → "Deploy from GitHub repo"
3. Select repository → Railway auto-detect Node.js
4. Set environment variables
5. Deploy → dapat URL \`your-app.up.railway.app\`

### MongoDB Atlas untuk production

1. Buka [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create cluster (Free tier)
3. Database Access → Add user
4. Network Access → Add IP: \`0.0.0.0/0\` (untuk Render/Railway)
5. Get connection string → update \`MONGODB_URI\` di Render

### Health check endpoint

Pastikan backend punya health check untuk monitoring:

\`\`\`javascript
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "OK", 
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    uptime: Math.floor(process.uptime())
  });
});
\`\`\`

### Keep-alive untuk free tier

Render free tier sleeps setelah 15 menit idle. Solusi:
- Gunakan [cron-job.org](https://cron-job.org) untuk ping health endpoint setiap 10 menit
- Atau upgrade ke paid plan

### CORS untuk production

\`\`\`javascript
app.use(cors({
  origin: process.env.FRONTEND_URL,  // https://your-app.vercel.app
  credentials: true
}));
\`\`\`

> **Deploy backend** = API kamu live 24/7 di internet!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === render.yaml untuk auto-deploy ===
// Simpan di root project
services:
  - type: web
    name: my-api
    runtime: node
    buildCommand: npm install
    startCommand: node index.js
    envVars:
      - key: NODE_ENV
        value: production
      - key: MONGODB_URI
        sync: false  # Set manual di dashboard
      - key: JWT_SECRET
        sync: false
      - key: FRONTEND_URL
        sync: false

// === Health check ===
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "OK", 
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    uptime: Math.floor(process.uptime())
  });
});

// === CORS production ===
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));`,
      penjelasan: 'Config untuk Render deployment dan production CORS.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Push backend ke GitHub
2. Deploy ke Render (Web Service)
3. Set environment variables di Render
4. Update MongoDB Atlas network access (0.0.0.0/0)
5. Test: GET https://your-api.onrender.com/api/health
6. Update frontend VITE_API_URL ke backend URL
7. Test: frontend bisa akses backend

**Target:** Backend live di Render dan terhubung ke MongoDB.`,
  tantangan: 'Setup "auto-scaling" — Render bisa scale instances berdasarkan traffic.',
  subTugas: [
    'Push backend ke GitHub',
    'Deploy ke Render/Railway',
    'Set environment variables',
    'Update MongoDB Atlas access',
    'Test health endpoint',
    'Update frontend API URL',
  ],
  referensi: [
    { judul: 'Render — Deploy Node.js', url: 'https://render.com/docs/deploy-node-express-app' },
    { judul: 'MongoDB Atlas — Network Access', url: 'https://www.mongodb.com/docs/atlas/security/ip-access-list/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Deploy backend ke Render ===
cd backend

# Pastikan .env tidak ter-commit
git rm --cached .env 2>/dev/null || true

# Push ke GitHub
git add .
git commit -m "chore: prepare backend for deploy"
git push origin main

# Deploy via Render web:
# 1. render.com → New Web Service
# 2. Connect GitHub repo
# 3. Build: npm install
# 4. Start: node index.js
# 5. Env vars:
#    MONGODB_URI=mongodb+srv://...
#    JWT_SECRET=...
#    FRONTEND_URL=https://your-app.vercel.app
#    NODE_ENV=production
# 6. Create Web Service

# Atau via render.yaml (sudah disiapkan)
# render.yaml ada di root project

# Test health
echo "Test: curl https://your-api.onrender.com/api/health"`,
    title: 'Deploy Backend (Render/Railway)',
    note: 'Deploy Express API ke Render atau Railway.',
    steps: [
      'Push backend ke GitHub.',
      'Deploy ke Render/Railway.',
      'Set environment variables.',
      'Update MongoDB Atlas access.',
      'Test health endpoint.',
      'Update frontend API URL.',
    ],
    checklist: [
      'Backend deployed',
      'Environment variables set',
      'MongoDB Atlas accessible',
      'Health check berfungsi',
      'Frontend terhubung',
      'CORS production OK',
    ],
  },
}),

/* ---------- HARI 174 ---------- */
CQ_DAY({
  hari: 174,
  judul: 'Environment Variables & Config',
  jenis: 'materi',
  durasiMenit: 35,
  tujuan: '.env, process.env, dan config production vs development.',
  teori: `
## Environment Variables & Config — Secrets & Configuration

Environment variables menyimpan secrets dan config yang berbeda antara development dan production.

### Frontend (Vite)

\`\`\`javascript
// .env (development)
VITE_API_URL=http://localhost:3000/api

// .env.production
VITE_API_URL=https://your-api.onrender.com/api

// .env.staging
VITE_API_URL=https://staging-api.onrender.com/api

// Pakai di kode
const API_URL = import.meta.env.VITE_API_URL;
\`\`\`

**Penting:** Semua env vars frontend harus diawali \`VITE_\` untuk bisa diakses.

### Backend (Node.js)

\`\`\`javascript
// .env (development)
MONGODB_URI=mongodb+srv://localhost:27017/myapp
JWT_SECRET=dev-secret
PORT=3000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development

// .env.production (di Render dashboard)
MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/myapp
JWT_SECRET=super-secret-production-key
PORT=3000
FRONTEND_URL=https://your-app.vercel.app
NODE_ENV=production

// Pakai di kode
const PORT = process.env.PORT || 3000;
const SECRET = process.env.JWT_SECRET;
\`\`\`

### Config file untuk multi-environment

\`\`\`javascript
// config/index.js — central config
const config = {
  development: {
    port: 3000,
    mongoUri: process.env.MONGODB_URI || "mongodb://localhost:27017/myapp",
    jwtSecret: "dev-secret",
    frontendUrl: "http://localhost:5173"
  },
  production: {
    port: process.env.PORT || 3000,
    mongoUri: process.env.MONGODB_URI,
    jwtSecret: process.env.JWT_SECRET,
    frontendUrl: process.env.FRONTEND_URL
  }
};

module.exports = config[process.env.NODE_ENV || "development"];
\`\`\`

### Secrets management best practices

1. **Jangan pernah commit .env** — selalu di .gitignore
2. **Gunakan .env.example** — template untuk developer lain
3. **Generate strong secrets** — \`openssl rand -hex 32\`
4. **Rotate secrets** — ganti JWT_SECRET secara berkala
5. **Gunakan platform secrets** — Vercel/Render env vars, bukan file

### Debug config issues

\`\`\`javascript
// Cek env vars di backend
console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("PORT:", process.env.PORT);
console.log("MONGODB_URI:", process.env.MONGODB_URI ? "SET" : "NOT SET");

// Cek env vars di frontend (browser console)
console.log("API_URL:", import.meta.env.VITE_API_URL);
\`\`\`

> **Env vars yang benar** = secrets aman = app yang bisa di-deploy di mana saja!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === config/index.js ===
const config = {
  development: {
    port: 3000,
    mongoUri: process.env.MONGODB_URI || "mongodb://localhost:27017/myapp",
    jwtSecret: "dev-secret-change-in-production",
    jwtExpiresIn: "7d",
    frontendUrl: "http://localhost:5173",
    corsOrigin: ["http://localhost:5173", "http://localhost:3000"]
  },
  production: {
    port: process.env.PORT || 3000,
    mongoUri: process.env.MONGODB_URI,
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: "7d",
    frontendUrl: process.env.FRONTEND_URL,
    corsOrigin: [process.env.FRONTEND_URL]
  }
};

module.exports = config[process.env.NODE_ENV || "development"];

// === Pakai di index.js ===
const config = require("./config");
const app = express();

app.use(cors({
  origin: config.corsOrigin,
  credentials: true
}));

app.listen(config.port, () => {
  console.log(\`API di port \${config.port} (\${process.env.NODE_ENV || "development"})\`);
});

// === Generate secret ===
// node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`,
      penjelasan: 'Central config untuk multi-environment setup.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Buat config/index.js untuk backend
2. Refactor index.js untuk pakai config
3. Setup .env.example untuk development
4. Set environment variables di Vercel dan Render
5. Test: development vs production config
6. Generate strong JWT_SECRET

**Target:** Config yang clean dan environment-aware.`,
  tantangan: 'Buat "feature flags" — enable/disable features via env vars.',
  subTugas: [
    'Buat config file',
    'Refactor untuk pakai config',
    'Setup .env.example',
    'Set production env vars',
    'Generate strong secrets',
  ],
  referensi: [
    { judul: 'Node.js — Environment Variables', url: 'https://nodejs.org/en/learn/command-line/how-to-read-environment-variables-from-nodejs' },
    { judul: 'Vercel — Environment Variables', url: 'https://vercel.com/docs/concepts/projects/environment-variables' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Environment config ===
cd backend

# Buat config folder
mkdir config

# config/index.js
cat > config/index.js << 'EOF'
const config = {
  development: {
    port: 3000,
    mongoUri: process.env.MONGODB_URI || "mongodb://localhost:27017/myapp",
    jwtSecret: "dev-secret-change-in-production",
    jwtExpiresIn: "7d",
    frontendUrl: "http://localhost:5173",
    corsOrigin: ["http://localhost:5173", "http://localhost:3000"]
  },
  production: {
    port: process.env.PORT || 3000,
    mongoUri: process.env.MONGODB_URI,
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: "7d",
    frontendUrl: process.env.FRONTEND_URL,
    corsOrigin: [process.env.FRONTEND_URL]
  }
};

module.exports = config[process.env.NODE_ENV || "development"];
EOF

# Update index.js untuk pakai config
# (refactor untuk import config)

# Generate strong secret
echo "JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")"

# Test config
node -e "const c = require('./config'); console.log('Config loaded:', Object.keys(c))"`,
    title: 'Environment Variables & Config',
    note: 'Setup environment variables untuk development dan production.',
    steps: [
      'Buat config file untuk multi-environment.',
      'Refactor code untuk pakai config.',
      'Setup .env.example.',
      'Set production env vars di Vercel/Render.',
      'Generate strong secrets.',
    ],
    checklist: [
      'Config file terbuat',
      'Code pakai config',
      '.env.example ada',
      'Production env vars set',
      'Secrets kuat',
    ],
  },
}),

/* ---------- HARI 175 ---------- */
CQ_DAY({
  hari: 175,
  judul: 'Debugging Produksi',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Debug app live: logs, CORS produksi, mixed content.',
  teori: `
## Debugging Produksi — App Live Bermasalah?

Debug app yang sudah deployed — masalah yang tidak muncul di localhost.

### Common production issues

**1. CORS errors**
\`\`\`javascript
// Gejala: "Access to fetch blocked by CORS policy"
// Penyebab: FRONTEND_URL tidak match atau tidak di-set
// Fix: pastikan FRONTEND_URL di backend = URL Vercel
app.use(cors({ origin: process.env.FRONTEND_URL }));
\`\`\`

**2. Mixed content (HTTPS → HTTP)**
\`\`\`javascript
// Gejala: "Mixed Content: The page was loaded over HTTPS but requested insecure HTTP"
// Penyebab: frontend HTTPS memanggil backend HTTP
// Fix: pastikan backend URL pakai https:// (Render/Railway auto-HTTPS)
const API_URL = "https://your-api.onrender.com/api";  // bukan http://
\`\`\`

**3. Environment variables kosong**
\`\`\`javascript
// Gejala: "Cannot read property of undefined" atau DB connection gagal
// Penyebab: env vars tidak di-set di production
// Fix: cek Vercel/Render dashboard → Environment Variables
\`\`\`

**4. MongoDB connection gagal**
\`\`\`javascript
// Gejala: "MongoNetworkError" atau timeout
// Penyebab: MongoDB Atlas network access tidak include Render IP
// Fix: Atlas → Network Access → Add 0.0.0.0/0
\`\`\`

### Logging untuk debugging

\`\`\`javascript
// Backend: structured logging
const logger = {
  info: (msg, data) => console.log(\`[INFO] \${msg}\`, data || ""),
  error: (msg, err) => console.error(\`[ERROR] \${msg}\`, err?.message || err),
  warn: (msg) => console.warn(\`[WARN] \${msg}\`)
};

// Pakai di routes
router.post("/tasks", async (req, res, next) => {
  try {
    logger.info("Creating task", { userId: req.user._id });
    const task = await Task.create(req.body);
    res.status(201).json({ data: task });
  } catch (err) {
    logger.error("Failed to create task", err);
    next(err);
  }
});
\`\`\`

### Error tracking

Untuk production, pertimbangkan error tracking service:
- **Sentry** — free tier, excellent untuk React + Node
- **LogRocket** — session replay + error tracking

### Debug checklist

- [ ] Cek browser console untuk errors
- [ ] Cek Network tab untuk failed requests
- [ ] Cek backend logs di Render dashboard
- [ ] Cek environment variables ter-set
- [ ] Cek MongoDB Atlas connection
- [ ] Test health endpoint
- [ ] Test CORS dengan curl

\`\`\`bash
# Test CORS
curl -H "Origin: https://your-app.vercel.app" \\
  -H "Access-Control-Request-Method: POST" \\
  -X OPTIONS \\
  https://your-api.onrender.com/api/tasks

# Test health
curl https://your-api.onrender.com/api/health
\`\`\`

> **Debugging produksi** = patient + systematic = bug ditemukan dan fixed!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Logging utility ===
// utils/logger.js
const logger = {
  info: (msg, data) => console.log(\`[INFO] \${new Date().toISOString()} \${msg}\`, data || ""),
  error: (msg, err) => console.error(\`[ERROR] \${new Date().toISOString()} \${msg}\`, err?.message || err),
  warn: (msg, data) => console.warn(\`[WARN] \${new Date().toISOString()} \${msg}\`, data || "")
};

module.exports = logger;

// === Pakai di controller ===
const logger = require("../utils/logger");

exports.createTask = async (req, res, next) => {
  try {
    logger.info("Creating task", { userId: req.user._id, judul: req.body.judul });
    const task = await Task.create({ ...req.body, createdById: req.user._id });
    logger.info("Task created", { taskId: task._id });
    res.status(201).json({ data: task });
  } catch (err) {
    logger.error("Failed to create task", err);
    next(err);
  }
};

// === Health check dengan detail ===
app.get("/api/health", async (req, res) => {
  const dbStatus = mongoose.connection.readyState;
  const statusMap = { 0: "disconnected", 1: "connected", 2: "connecting", 3: "disconnecting" };
  
  res.json({
    status: "OK",
    db: statusMap[dbStatus],
    uptime: Math.floor(process.uptime()),
    memory: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + "MB",
    env: process.env.NODE_ENV
  });
});`,
      penjelasan: 'Logging dan health check untuk debugging produksi.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Test app di production URL
2. Cek browser console untuk errors
3. Cek backend logs di Render dashboard
4. Test CORS dengan curl
5. Test health endpoint
6. Fix bugs yang ditemukan
7. Dokumentasikan solusi untuk common issues

**Target:** App production berjalan tanpa errors.`,
  tantangan: 'Setup Sentry untuk error tracking di production.',
  subTugas: [
    'Test app di production',
    'Debug CORS issues',
    'Debug environment variables',
    'Debug MongoDB connection',
    'Setup logging',
  ],
  referensi: [
    { judul: 'Render — Logs', url: 'https://render.com/docs/logging' },
    { judul: 'Sentry — React', url: 'https://docs.sentry.io/platforms/javascript/guides/react/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Debugging produksi ===

# 1. Test health endpoint
echo "=== Health Check ==="
curl https://your-api.onrender.com/api/health

# 2. Test CORS
echo "=== CORS Test ==="
curl -H "Origin: https://your-app.vercel.app" \\
  -H "Access-Control-Request-Method: GET" \\
  -X OPTIONS \\
  https://your-api.onrender.com/api/tasks

# 3. Test API endpoint
echo "=== API Test ==="
curl https://your-api.onrender.com/api/tasks

# 4. Check backend logs
echo "Check Render dashboard → Logs untuk error details"

# 5. Common fixes:
# - CORS: update FRONTEND_URL di Render env vars
# - DB: update MongoDB Atlas network access
# - Mixed content: pastikan API_URL pakai https://
# - Env vars: cek semua di Vercel/Render dashboard`,
    title: 'Debugging Produksi',
    note: 'Debug app live — CORS, env vars, database connection.',
    steps: [
      'Test app di production URL.',
      'Cek browser console dan network tab.',
      'Cek backend logs di Render.',
      'Test CORS dan health endpoint.',
      'Fix bugs yang ditemukan.',
    ],
    checklist: [
      'App accessible di production',
      'CORS berfungsi',
      'Database terhubung',
      'Env vars ter-set',
      'Errors ter-identifikasi dan fixed',
    ],
  },
}),

/* ---------- HARI 176 ---------- */
CQ_DAY({
  hari: 176,
  judul: 'Performance Optimization',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Lighthouse audit, lazy loading, bundle size, image optimization.',
  teori: `
## Performance Optimization — App yang Cepat

App yang lambat = user yang pergi. Optimasi performa untuk pengalaman terbaik.

### Lighthouse audit

Jalankan Lighthouse di Chrome DevTools:
1. Buka app → F12 → Lighthouse tab
2. Pilih "Performance" → "Analyze page load"
3. Dapat score 0-100 untuk Performance, Accessibility, Best Practices, SEO

### Optimasi frontend

**1. Code splitting & lazy loading**
\`\`\`javascript
// React.lazy untuk code splitting
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Tasks = lazy(() => import("./pages/Tasks"));
const Profile = lazy(() => import("./pages/Profile"));

// Pakai dengan Suspense
<Suspense fallback={<div>Loading...</div>}>
  <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/tasks" element={<Tasks />} />
  </Routes>
</Suspense>
\`\`\`

**2. Image optimization**
\`\`\`javascript
// Gunakan WebP format, compress images
// Atau pakai library seperti next/image (Next.js)
// Untuk Vite: import image dan optimize sebelum deploy
\`\`\`

**3. Bundle size**
\`\`\`bash
# Analisis bundle
npm run build
npx vite-bundle-visualizer

# Tips:
# - Gunakan dynamic imports untuk large libraries
# - Tree-shake unused code
# - Compress dengan gzip/brotli (Vercel auto)
\`\`\`

**4. Memoization**
\`\`\`javascript
import { memo, useMemo, useCallback } from "react";

// Memoize expensive components
const TaskCard = memo(function TaskCard({ task }) {
  return <div>{task.judul}</div>;
});

// Memoize expensive calculations
const stats = useMemo(() => {
  return tasks.reduce((acc, t) => ({ ...acc, [t.status]: (acc[t.status] || 0) + 1 }), {});
}, [tasks]);

// Memoize callbacks
const handleDelete = useCallback((id) => {
  deleteTask(id);
}, [deleteTask]);
\`\`\`

### Optimasi backend

**1. Database indexing**
\`\`\`javascript
taskSchema.index({ status: 1, dueDate: -1 });
taskSchema.index({ assigneeId: 1, createdAt: -1 });
\`\`\`

**2. Query optimization**
\`\`\`javascript
// Select only needed fields
const tasks = await Task.find(query).select("judul status dueDate").lean();

// Pagination untuk large datasets
const tasks = await Task.find(query).skip(skip).limit(limit);
\`\`\`

**3. Caching**
\`\`\`javascript
// Simple in-memory cache
const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

exports.getDashboardStats = async (req, res) => {
  const key = \`stats:\${req.user._id}\`;
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return res.json(cached.data);
  }
  
  const stats = await Task.aggregate([...]);
  cache.set(key, { data: stats, timestamp: Date.now() });
  res.json(stats);
};
\`\`\`

**4. Compression**
\`\`\`javascript
// Express compression middleware
const compression = require("compression");
app.use(compression());
\`\`\`

### Performance checklist

- [ ] Lighthouse score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3s
- [ ] Bundle size < 500KB (gzipped)
- [ ] Images optimized (WebP, lazy load)
- [ ] API response time < 200ms
- [ ] Database queries indexed

> **Performance** = user experience = success!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Lazy loading routes ===
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Tasks = lazy(() => import("./pages/Tasks"));
const Profile = lazy(() => import("./pages/Profile"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="loading">⏳ Loading...</div>}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

// === Memoized component ===
import { memo, useMemo, useCallback } from "react";

const TaskCard = memo(function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="task-card">
      <h4>{task.judul}</h4>
      <p>{task.deskripsi}</p>
      <button onClick={() => onEdit(task)}>Edit</button>
      <button onClick={() => onDelete(task._id)}>Hapus</button>
    </div>
  );
});

// === Backend: compression ===
const compression = require("compression");
app.use(compression());

// === Backend: query optimization ===
const tasks = await Task.find(query)
  .select("judul status dueDate prioritas")  // only needed fields
  .sort({ dueDate: 1 })
  .limit(50)
  .lean();  // plain objects, faster`,
      penjelasan: 'Performance optimization: lazy loading, memoization, compression, query optimization.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Jalankan Lighthouse audit di app live
2. Implement lazy loading untuk routes
3. Memoize expensive components dan calculations
4. Optimize images (WebP, lazy load)
5. Tambah compression middleware di backend
6. Optimize database queries (select, lean, index)
7. Test bundle size dengan vite-bundle-visualizer

**Target:** Lighthouse score > 90, app terasa cepat.`,
  tantangan: 'Implement "service worker" untuk offline support (PWA).',
  subTugas: [
    'Jalankan Lighthouse audit',
    'Implement lazy loading',
    'Memoize components',
    'Optimize images',
    'Tambah compression',
    'Optimize queries',
  ],
  referensi: [
    { judul: 'React — Lazy Loading', url: 'https://react.dev/reference/react/lazy' },
    { judul: 'web.dev — Performance', url: 'https://web.dev/performance/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Performance optimization ===
cd frontend

# 1. Install bundle analyzer
npm install -D vite-bundle-visualizer

# 2. Update vite.config.js untuk analyzer
cat > vite.config.js << 'EOF'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'vite-bundle-visualizer'

export default defineConfig({
  plugins: [
    react(),
    visualizer({ open: true, gzipSize: true })
  ]
})
EOF

# 3. Build dan analyze
npm run build
# Buka dist/stats.html untuk lihat bundle breakdown

# 4. Backend: compression
cd ../backend
npm install compression

# 5. Update index.js
# const compression = require("compression");
# app.use(compression());

# 6. Database indexes (sudah ada di models)
# 7. Query optimization (select, lean)

echo "Performance optimization selesai!"`,
    title: 'Performance Optimization',
    note: 'Optimasi performa frontend dan backend.',
    steps: [
      'Jalankan Lighthouse audit.',
      'Implement lazy loading.',
      'Memoize components.',
      'Optimize images.',
      'Tambah compression.',
      'Optimize queries.',
    ],
    checklist: [
      'Lighthouse score > 90',
      'Bundle size optimal',
      'Images optimized',
      'API response cepat',
      'Queries indexed',
    ],
  },
}),

/* ---------- HARI 177 ---------- */
CQ_DAY({
  hari: 177,
  judul: 'SEO untuk App Live',
  jenis: 'latihan',
  durasiMenit: 35,
  tujuan: 'Meta tags React (react-helmet), sitemap, robots.txt.',
  teori: `
## SEO untuk App Live — Discoverable di Google

Bahkan untuk web app, SEO penting — supaya orang bisa menemukan projectmu.

### Meta tags dengan react-helmet

\`\`\`bash
npm install react-helmet-async
\`\`\`

\`\`\`javascript
// src/components/SEO.jsx
import { Helmet } from "react-helmet-async";

export default function SEO({ title, description, image, url }) {
  const siteName = "TaskFlow";
  const fullTitle = title ? \`\${title} | \${siteName}\` : siteName;
  
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || "Task manager app untuk tim kecil"} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image || "/og-image.png"} />
      <meta property="og:url" content={url || window.location.href} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image || "/og-image.png"} />
    </Helmet>
  );
}
\`\`\`

### Pakai di pages

\`\`\`javascript
// src/pages/Dashboard.jsx
import SEO from "../components/SEO";

export default function Dashboard() {
  return (
    <>
      <SEO 
        title="Dashboard" 
        description="Lihat statistik dan aktivitas task kamu"
      />
      {/* rest of component */}
    </>
  );
}
\`\`\`

### index.html meta tags

\`\`\`html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TaskFlow — Task Manager App</title>
  <meta name="description" content="Task manager app untuk tim kecil. Buat, assign, dan track tasks dengan mudah." />
  
  <!-- Open Graph -->
  <meta property="og:title" content="TaskFlow — Task Manager App" />
  <meta property="og:description" content="Task manager app untuk tim kecil" />
  <meta property="og:image" content="/og-image.png" />
  <meta property="og:url" content="https://your-app.vercel.app" />
  <meta property="og:type" content="website" />
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="TaskFlow" />
  <meta name="twitter:description" content="Task manager app untuk tim kecil" />
  
  <!-- Favicon -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
</html>
\`\`\`

### robots.txt

\`\`\`
User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://your-app.vercel.app/sitemap.xml
\`\`\`

### sitemap.xml (untuk static pages)

\`\`\`xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://your-app.vercel.app/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://your-app.vercel.app/login</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://your-app.vercel.app/register</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
\`\`\`

### Social sharing preview

Test dengan:
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)

> **SEO** = app kamu discoverable = lebih banyak user = lebih banyak feedback!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === SEO component ===
// npm install react-helmet-async

import { Helmet } from "react-helmet-async";

export default function SEO({ title, description, image, url }) {
  const siteName = "TaskFlow";
  const fullTitle = title ? \`\${title} | \${siteName}\` : siteName;
  
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || "Task manager app untuk tim kecil"} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image || "/og-image.png"} />
      <meta property="og:url" content={url || window.location.href} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image || "/og-image.png"} />
    </Helmet>
  );
}

// === Pakai di App.jsx ===
import { HelmetProvider } from "react-helmet-async";

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        {/* routes */}
      </BrowserRouter>
    </HelmetProvider>
  );
}

// === index.html ===
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TaskFlow — Task Manager App</title>
  <meta name="description" content="Task manager app untuk tim kecil" />
  <meta property="og:title" content="TaskFlow" />
  <meta property="og:description" content="Task manager app untuk tim kecil" />
  <meta property="og:image" content="/og-image.png" />
  <meta property="og:url" content="https://your-app.vercel.app" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
</html>`,
      penjelasan: 'SEO setup dengan react-helmet-async dan meta tags.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Install react-helmet-async
2. Buat SEO component
3. Setup HelmetProvider di App.jsx
4. Tambah SEO ke semua pages
5. Update index.html dengan meta tags
6. Buat robots.txt dan sitemap.xml
7. Test dengan social sharing debugger

**Target:** App SEO-ready dan social sharing berfungsi.`,
  tantangan: 'Implement "dynamic OG images" — generate OG image per page dengan API.',
  subTugas: [
    'Install react-helmet-async',
    'Buat SEO component',
    'Setup HelmetProvider',
    'Update index.html',
    'Buat robots.txt dan sitemap',
    'Test social sharing',
  ],
  referensi: [
    { judul: 'react-helmet-async', url: 'https://github.com/staylor/react-helmet-async' },
    { judul: 'MDN — Meta tags', url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/The_head_metadata_in_HTML' },
  ],
  playground: {
    mode: 'react',
    starterJS: `const { useState } = React;

// Simulasi SEO component (tanpa react-helmet-async)
function SEO({ title, description }) {
  React.useEffect(() => {
    document.title = title ? \`\${title} | TaskFlow\` : "TaskFlow — Task Manager";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = description || "Task manager app untuk tim kecil";
  }, [title, description]);
  return null;
}

function Page({ name, title, description }) {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "2rem" }}>
      <SEO title={title} description={description} />
      <h1>{name}</h1>
      <p style={{ color: "#666" }}>
        Halaman ini punya meta tags sendiri. Coba cek tab browser — title berubah!
      </p>
      <div style={{ display: "flex", gap: "8px", marginTop: "1rem" }}>
        {["Dashboard", "Tasks", "Profile"].map(p => (
          <button key={p} onClick={() => window.location.hash = "#" + p.toLowerCase()} style={{
            padding: "8px 16px", border: "none", borderRadius: "6px",
            background: name === p ? "#DC2626" : "#eee", color: name === p ? "white" : "#333",
            cursor: "pointer"
          }}>{p}</button>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("Dashboard");
  
  const pages = {
    Dashboard: { title: "Dashboard", desc: "Lihat statistik dan aktivitas task kamu" },
    Tasks: { title: "Tasks", desc: "Kelola semua task kamu" },
    Profile: { title: "Profile", desc: "Edit profil dan pengaturan akun" }
  };
  
  return <Page name={page} title={pages[page].title} description={pages[page].desc} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
    title: 'SEO untuk App Live',
    note: 'Coba demo dynamic page titles — SEO untuk React app.',
  },
}),

/* ---------- HARI 178 ---------- */
CQ_DAY({
  hari: 178,
  judul: 'Portfolio Building',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Rapikan GitHub profile README + portofolio menampilkan MERN App.',
  teori: `
## Portfolio Building — Tampilkan Karya Terbaikmu

Portfolio yang baik = kesempatan kerja yang lebih baik.

### GitHub Profile README

Buat file \`username/username\` repository (sama dengan username GitHub):

\`\`\`markdown
# Hi there! 👋 I'm [Nama Kamu]

Full Stack Developer | Fresh Graduate | Belajar selama 180 hari

## About Me
- 🎓 Computer Science Graduate
- 💻 Full Stack Developer (React, Node.js, MongoDB)
- 🚀 Sedang mencari kesempatan kerja sebagai Junior Developer
- 📍 Jakarta, Indonesia

## Tech Stack

**Frontend:** React, JavaScript, HTML, CSS, Tailwind
**Backend:** Node.js, Express, REST API
**Database:** MongoDB, Mongoose
**Tools:** Git, GitHub, VS Code, Postman
**Deployment:** Vercel, Render, MongoDB Atlas

## Featured Projects

### TaskFlow — Task Manager App
Full-stack MERN app dengan auth, CRUD, dashboard statistics.
- 🔗 Live Demo: https://your-app.vercel.app
- 💻 GitHub: https://github.com/username/taskflow
- Built with React, Express, MongoDB, JWT

### [Project 2]
Deskripsi singkat.
- 🔗 Live Demo | 💻 GitHub

### [Project 3]
Deskripsi singkat.
- 🔗 Live Demo | 💻 GitHub

## Stats

![GitHub Stats](https://github-readme-stats.vercel.app/api?username=USERNAME&show_icons=true&theme=radical)
![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?username=USERNAME&layout=compact)

## Connect with me

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/username)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:email@example.com)

---
*"Code Quest: 180 Hari Full Stack" — selesai! 🎉*
\`\`\`

### Portfolio website (opsional)

Buat portfolio website sederhana:
- Hero section dengan nama & foto
- About section
- Projects section dengan live demos
- Skills section
- Contact section

Bisa pakai:
- GitHub Pages (gratis)
- Vercel/Netlify
- CodeQuest app ini sendiri sebagai portfolio!

### LinkedIn profile

- Foto profesional
- Headline: "Full Stack Developer | React, Node.js, MongoDB"
- About section dengan summary
- Featured section: link ke GitHub & live demo
- Experience: "Self-taught developer — 180-day coding journey"
- Skills: React, Node.js, MongoDB, Express, JavaScript

### Resume/CV

- 1 halaman untuk fresh graduate
- Highlight: "Built full-stack MERN app in 180 days"
- Link ke GitHub & live demo
- Tech stack yang relevan

> **Portfolio** = bukti skill = lebih mudah dapat kerja!
`,
  contohKode: [
    {
      bahasa: 'markdown',
      kode: `# README.md untuk GitHub Profile

# Hi there! 👋 I'm Alex

Full Stack Developer | Self-taught | 180-day coding journey

## About Me
- 🎓 Computer Science Graduate
- 💻 Full Stack Developer (React, Node.js, MongoDB)
- 🚀 Built MERN app in 180 days
- 📍 Jakarta, Indonesia

## Tech Stack
**Frontend:** React, JavaScript, HTML, CSS, Tailwind
**Backend:** Node.js, Express, REST API
**Database:** MongoDB, Mongoose
**Tools:** Git, GitHub, VS Code, Postman
**Deployment:** Vercel, Render, MongoDB Atlas

## Featured Projects

### TaskFlow — Task Manager App
Full-stack MERN app dengan auth, CRUD, dashboard statistics.
- 🔗 Live Demo: https://your-app.vercel.app
- 💻 GitHub: https://github.com/alex/taskflow
- Built with React, Express, MongoDB, JWT

## Stats
![Stats](https://github-readme-stats.vercel.app/api?username=alex&show_icons=true)
![Top Langs](https://github-readme-stats.vercel.app/api/top-langs/?username=alex)

## Connect
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/alex)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail)](mailto:alex@email.com)

---
*"Code Quest: 180 Hari Full Stack" — selesai! 🎉*`,
      penjelasan: 'GitHub Profile README template.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat GitHub Profile README (repo username/username)
2. Tambah featured projects dengan live demos
3. Tambah GitHub stats widgets
4. Update LinkedIn profile
5. Buat portfolio website (opsional)
6. Share portfolio ke teman & keluarga

**Target:** Portfolio online yang menampilkan MERN App.`,
  tantangan: 'Buat "case study" — blog post tentang proses membangun app.',
  subTugas: [
    'Buat GitHub Profile README',
    'Update LinkedIn profile',
    'Buat portfolio website (opsional)',
    'Share portfolio',
    'Tulis case study',
  ],
  referensi: [
    { judul: 'GitHub — Profile README', url: 'https://docs.github.com/en/account-and-profile/how-tos/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Portfolio setup ===
# 1. Buat GitHub Profile README
# Buka github.com → New repository → nama: username kamu
# Buat README.md dengan template

# Contoh:
cat > README.md << 'EOF'
# Hi there! 👋 I'm [Nama Kamu]

Full Stack Developer | Self-taught | 180-day coding journey

## Tech Stack
React, Node.js, MongoDB, Express, JavaScript

## Featured Projects

### TaskFlow — Task Manager App
Full-stack MERN app dengan auth, CRUD, dashboard.
- 🔗 Live: https://your-app.vercel.app
- 💻 GitHub: https://github.com/username/taskflow

## Stats
![Stats](https://github-readme-stats.vercel.app/api?username=USERNAME&show_icons=true)
EOF

# 2. Update LinkedIn
# 3. Buat portfolio website (opsional)
# 4. Share ke teman & keluarga`,
    title: 'Portfolio Building',
    note: 'Rapikan GitHub profile dan buat portfolio menampilkan MERN App.',
    steps: [
      'Buat GitHub Profile README.',
      'Update LinkedIn profile.',
      'Buat portfolio website (opsional).',
      'Share portfolio.',
      'Tulis case study.',
    ],
    checklist: [
      'GitHub Profile README ada',
      'LinkedIn updated',
      'Portfolio menampilkan project',
      'Live demo linked',
      'Portfolio di-share',
    ],
  },
}),

/* ---------- HARI 179 ---------- */
CQ_DAY({
  hari: 179,
  judul: 'Final Polishing',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Bug terakhir, UX copy, loading states, empty states.',
  teori: `
## Final Polishing — Detail yang Membuat Perbedaan

Polish kecil = kesan besar. Hari ini fokus pada detail.

### UX copy improvements

**Loading states:**
- ❌ "Loading..." → ✅ "Sedang memuat tasks..."
- ❌ "Please wait" → ✅ "Sebentar, sedang mengambil data..."

**Empty states:**
- ❌ "No data" → ✅ "Belum ada tasks. Buat task pertamamu!"
- ❌ "Empty" → ✅ "Tidak ada hasil untuk pencarian ini."

**Error messages:**
- ❌ "Error 404" → ✅ "Task tidak ditemukan. Mungkin sudah dihapus?"
- ❌ "Network error" → ✅ "Tidak dapat terhubung ke server. Periksa koneksi internetmu."

**Success messages:**
- ❌ "Success" → ✅ "Task berhasil ditambahkan! 🎉"
- ❌ "Done" → ✅ "Perubahan disimpan."

### Button states

\`\`\`javascript
// Disabled saat loading
<button disabled={loading}>
  {loading ? "⏳ Menyimpan..." : "Simpan"}
</button>

// Loading spinner
{loading && <span className="spinner" />}
\`\`\`

### Form validation UX

\`\`\`javascript
// Inline validation
const [errors, setErrors] = useState({});

const validate = () => {
  const newErrors = {};
  if (!form.email) newErrors.email = "Email wajib diisi";
  else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Email tidak valid";
  if (!form.password) newErrors.password = "Password wajib diisi";
  else if (form.password.length < 6) newErrors.password = "Password minimal 6 karakter";
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

// Tampilkan error di bawah input
<input 
  value={form.email} 
  onChange={e => setForm(f => ({...f, email: e.target.value}))}
  className={errors.email ? "error" : ""}
/>
{errors.email && <span className="error-text">{errors.email}</span>}
\`\`\`

### Accessibility basics

\`\`\`javascript
// Alt text untuk images
<img src="/logo.png" alt="TaskFlow Logo" />

// Labels untuk inputs
<label htmlFor="email">Email</label>
<input id="email" type="email" />

// Keyboard navigation
<button onClick={handleSubmit} onKeyDown={e => e.key === "Enter" && handleSubmit()}>
  Submit
</button>

// ARIA labels untuk icons
<button aria-label="Hapus task">🗑️</button>
\`\`\`

### Final polish checklist

- [ ] Semua loading states ada dan informatif
- [ ] Semua empty states helpful
- [ ] Semua error messages user-friendly
- [ ] Form validation dengan inline errors
- [ ] Button states (loading, disabled, hover)
- [ ] Accessibility basics (alt, labels, keyboard)
- [ ] Consistent spacing & typography
- [ ] No console errors/warnings
- [ ] No broken links
- [ ] Mobile responsive

> **Polish** = detail yang membuat app terasa "selesai" dan "professional"!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === UX copy examples ===

// Loading states
const loadingTexts = {
  tasks: "Sedang memuat tasks...",
  users: "Mengambil data users...",
  default: "Sebentar..."
};

// Empty states
const emptyStates = {
  tasks: "Belum ada tasks. Buat task pertamamu!",
  search: "Tidak ada hasil untuk pencarian ini.",
  comments: "Belum ada komentar. Mulai diskusi!"
};

// Error messages
const errorMessages = {
  404: "Data tidak ditemukan. Mungkin sudah dihapus?",
  401: "Sesi berakhir. Silakan login kembali.",
  403: "Kamu tidak punya akses ke halaman ini.",
  500: "Terjadi kesalahan server. Coba lagi nanti.",
  network: "Tidak dapat terhubung ke server. Periksa koneksi internetmu."
};

// Form validation
const validateForm = (form) => {
  const errors = {};
  if (!form.email) errors.email = "Email wajib diisi";
  else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = "Email tidak valid";
  if (!form.password) errors.password = "Password wajib diisi";
  else if (form.password.length < 6) errors.password = "Password minimal 6 karakter";
  return errors;
};

// Button component dengan states
function Button({ children, loading, disabled, onClick, variant = "primary" }) {
  const variants = {
    primary: { background: "#DC2626", color: "white" },
    secondary: { background: "#eee", color: "#333" },
    danger: { background: "#EF4444", color: "white" }
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        padding: "10px 20px",
        border: "none",
        borderRadius: "6px",
        cursor: disabled || loading ? "not-allowed" : "pointer",
        opacity: disabled || loading ? 0.6 : 1,
        ...variants[variant]
      }}
    >
      {loading ? "⏳ " : ""}{children}
    </button>
  );
}`,
      penjelasan: 'UX copy, form validation, dan button states untuk polish.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Review semua text di app — perbaiki UX copy
2. Tambah/improve loading states
3. Tambah/improve empty states
4. Tambah/improve error messages
5. Implement form validation dengan inline errors
6. Polish button states (loading, disabled)
7. Test accessibility basics
8. Final test semua flows

**Target:** App polished dan production-ready.`,
  tantangan: 'Buat "micro-interactions" — subtle animations untuk better UX.',
  subTugas: [
    'Perbaiki UX copy',
    'Improve loading states',
    'Improve empty states',
    'Improve error messages',
    'Form validation',
    'Button states',
    'Accessibility',
  ],
  referensi: [
    { judul: 'UX Writing', url: 'https://www.nngroup.com/articles/ux-writing-study-guide/' },
    { judul: 'Web Accessibility', url: 'https://web.dev/accessible/' },
  ],
  playground: {
    mode: 'react',
    starterJS: `const { useState } = React;

// Demo UX polish: loading, empty, error states
function Button({ children, loading, disabled, variant = "primary", onClick }) {
  const variants = {
    primary: { background: "#DC2626", color: "white" },
    secondary: { background: "#eee", color: "#333" },
    danger: { background: "#EF4444", color: "white" }
  };
  return (
    <button onClick={onClick} disabled={disabled || loading} style={{
      padding: "10px 20px", border: "none", borderRadius: "6px",
      cursor: disabled || loading ? "not-allowed" : "pointer",
      opacity: disabled || loading ? 0.6 : 1,
      fontWeight: "bold",
      ...variants[variant]
    }}>
      {loading ? "⏳ " : ""}{children}
    </button>
  );
}

function TaskItem({ task, onDelete }) {
  const [deleting, setDeleting] = useState(false);
  
  const handleDelete = () => {
    setDeleting(true);
    setTimeout(() => {
      onDelete(task.id);
      setDeleting(false);
    }, 800);
  };
  
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "12px 16px", background: "white", borderRadius: "8px",
      marginBottom: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
    }}>
      <div>
        <div style={{ fontWeight: "bold" }}>{task.judul}</div>
        <div style={{ color: "#666", fontSize: "0.85rem" }}>{task.status}</div>
      </div>
      <Button variant="danger" onClick={handleDelete} loading={deleting} disabled={deleting}>
        Hapus
      </Button>
    </div>
  );
}

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, judul: "Belajar React Hooks", status: "In Progress" },
    { id: 2, judul: "Setup MongoDB Atlas", status: "Done" },
    { id: 3, judul: "Deploy ke Vercel", status: "Todo" },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [formError, setFormError] = useState("");
  
  const handleAdd = () => {
    if (!newTask.trim()) {
      setFormError("Judul task tidak boleh kosong");
      return;
    }
    setTasks(prev => [...prev, { id: Date.now(), judul: newTask, status: "Todo" }]);
    setNewTask("");
    setFormError("");
    setShowForm(false);
  };
  
  const handleDelete = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };
  
  const simulateLoading = () => {
    setLoading(true);
    setError(null);
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };
  
  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "1rem", fontFamily: "system-ui" }}>
      <h1 style={{ textAlign: "center" }}>Task Manager</h1>
      
      <div style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}>
        <Button onClick={() => setShowForm(!showForm)}>+ Task Baru</Button>
        <Button variant="secondary" onClick={simulateLoading}>Simulasi Loading</Button>
      </div>
      
      {showForm && (
        <div style={{ background: "#f5f5f5", padding: "1rem", borderRadius: "8px", marginBottom: "1rem" }}>
          <input 
            value={newTask} 
            onChange={e => { setNewTask(e.target.value); setFormError(""); }}
            placeholder="Judul task..."
            style={{ width: "100%", padding: "8px", marginBottom: "8px", border: "1px solid #ddd", borderRadius: "4px" }}
          />
          {formError && <div style={{ color: "#EF4444", fontSize: "0.85rem", marginBottom: "8px" }}>{formError}</div>}
          <div style={{ display: "flex", gap: "8px" }}>
            <Button onClick={handleAdd}>Simpan</Button>
            <Button variant="secondary" onClick={() => setShowForm(false)}>Batal</Button>
          </div>
        </div>
      )}
      
      {loading && (
        <div style={{ textAlign: "center", padding: "2rem", color: "#666" }}>
          <div style={{
            width: "24px", height: "24px", margin: "0 auto 8px",
            border: "3px solid #f3f3f3", borderTop: "3px solid #DC2626",
            borderRadius: "50%", animation: "spin 1s linear infinite"
          }} />
          Sedang memuat tasks...
        </div>
      )}
      
      {!loading && tasks.length === 0 && (
        <div style={{ textAlign: "center", padding: "2rem", color: "#999", background: "#f5f5f5", borderRadius: "8px" }}>
          <div style={{ fontSize: "2rem", marginBottom: "8px" }}>📋</div>
          <p>Belum ada tasks. Buat task pertamamu!</p>
        </div>
      )}
      
      {!loading && tasks.map(task => (
        <TaskItem key={task.id} task={task} onDelete={handleDelete} />
      ))}
      
      <style>{\`@keyframes spin { to { transform: rotate(360deg); } }\`}</style>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);`,
    title: 'Final Polishing',
    note: 'Coba demo UX polish — loading, empty, error states, dan button states.',
  },
}),

/* ---------- HARI 180 ---------- */
CQ_DAY({
  hari: 180,
  judul: 'FINAL PROJECT LIVE',
  jenis: 'proyek',
  durasiMenit: 60,
  tujuan: 'TAMAT! Deploy final project ke production, verifikasi semua fitur live, rayakan 180 hari!',
  teori: `
## 🏆 FINAL BOSS: Project Live!

Ini hari terakhir — **180 hari** perjalanan dari HTML dasar sampai full-stack developer.

### Final deployment checklist

**Frontend (Vercel):**
- [ ] Latest code pushed ke GitHub
- [ ] Build sukses tanpa errors
- [ ] Environment variables set (VITE_API_URL)
- [ ] SPA routing berfungsi
- [ ] SEO meta tags ada
- [ ] Performance optimized

**Backend (Render):**
- [ ] Latest code pushed ke GitHub
- [ ] Build sukses tanpa errors
- [ ] Environment variables set (MONGODB_URI, JWT_SECRET, FRONTEND_URL)
- [ ] MongoDB Atlas accessible
- [ ] Health check berfungsi
- [ ] CORS configured untuk production

**Database (MongoDB Atlas):**
- [ ] Cluster running
- [ ] Network access include 0.0.0.0/0
- [ ] Database user created
- [ ] Indexes created

**Testing:**
- [ ] Register → login → dashboard flow
- [ ] CRUD operations berfungsi
- [ ] Auth protected routes
- [ ] Error handling bekerja
- [ ] Mobile responsive
- [ ] No console errors

### Verifikasi end-to-end

1. Buka https://your-app.vercel.app
2. Register akun baru
3. Login → redirect ke dashboard
4. Buat task → verify di database
5. Edit task → verify update
6. Delete task → verify deletion
7. Test filter & search
8. Test logout → redirect ke login
9. Test di mobile browser
10. Share link ke teman → minta feedback

### Refleksi 180 hari

**Yang telah kamu pelajari:**
- HTML & CSS: struktur & styling web
- JavaScript: dari basics sampai async/await
- React: components, hooks, routing, state management
- Node.js & Express: backend development
- MongoDB: database & Mongoose ODM
- Authentication: JWT, bcrypt, protected routes
- Deployment: Vercel, Render, MongoDB Atlas
- Tools: Git, GitHub, VS Code, Postman
- Best practices: error handling, validation, testing, optimization

**Skill yang telah dibangun:**
- Problem solving
- Debugging
- Reading documentation
- Learning independently
- Building complete applications
- Time management (30-60 menit/hari)

### Selamat! 🎉

Kamu baru saja menyelesaikan **180 hari** perjalanan belajar full-stack development. Kamu sekarang memiliki:

- ✅ Portfolio dengan MERN app live
- ✅ GitHub profile dengan projects
- ✅ Kemampuan membangun web app dari nol sampai deploy
- ✅ Fondasi untuk terus belajar dan berkembang

**Langkah selanjutnya:**
- Apply untuk junior developer positions
- Lanjutkan belajar (TypeScript, Next.js, Docker, dsb)
- Bangun lebih banyak projects
- Join developer communities
- Keep coding every day!

> **Kamu adalah Full Stack Developer sekarang.** 🚀
`,
  contohKode: [
    {
      bahasa: 'bash',
      kode: `# === FINAL DEPLOYMENT CHECKLIST ===

# 1. Push latest code
git add .
git commit -m "feat: final polish & deployment"
git push origin main

# 2. Verify Vercel deployment
# Buka vercel.com → check latest deployment
# Atau: vercel ls

# 3. Verify Render deployment
# Buka render.com → check service status

# 4. Test production URLs
echo "=== Frontend ==="
curl -I https://your-app.vercel.app

echo "=== Backend ==="
curl https://your-api.onrender.com/api/health

# 5. Test auth flow
echo "=== Test Register ==="
curl -X POST https://your-api.onrender.com/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Final Test","email":"final@test.com","password":"test123"}'

echo "=== Test Login ==="
curl -X POST https://your-api.onrender.com/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"final@test.com","password":"test123"}'

# 6. Test CRUD
echo "=== Test Tasks ==="
TOKEN="your-jwt-token-here"
curl https://your-api.onrender.com/api/tasks \\
  -H "Authorization: Bearer $TOKEN"

# 7. Final: share link!
echo "🎉 App live di: https://your-app.vercel.app"
echo "🎉 API live di: https://your-api.onrender.com"`,
      penjelasan: 'Final deployment checklist dan verification commands.'
    }
  ],
  latihan: `**FINAL PROJECT (~60 menit):**

1. Final deployment ke production
2. Verifikasi semua fitur end-to-end
3. Test di mobile & desktop
4. Fix bugs terakhir
5. Share link ke teman/keluarga
6. Minta feedback
7. Tulis refleksi 180 hari
8. Rayakan pencapaian!

**Target:** App live, tested, dan siap di-share!`,
  tantangan: 'Buat "launch post" — blog post atau tweet tentang projectmu.',
  subTugas: [
    'Final deploy production',
    'Verifikasi semua fitur end-to-end',
    'Test di mobile & desktop',
    'Share link ke teman/keluarga',
    'Tulis refleksi 180 hari',
    'Rayakan: kamu Full Stack Developer!',
  ],
  referensi: [
    { judul: 'Vercel Docs', url: 'https://vercel.com/docs' },
    { judul: 'Render Docs', url: 'https://render.com/docs' },
    { judul: 'MongoDB Atlas', url: 'https://www.mongodb.com/atlas' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === FINAL PROJECT LIVE ===
# Selamat! Kamu telah menyelesaikan 180 hari!

# 1. Final push
git add .
git commit -m "feat: final project complete - 180 days 🎉"
git push origin main

# 2. Verify deployments
# Frontend: https://your-app.vercel.app
# Backend: https://your-api.onrender.com

# 3. Test health
echo "=== Health Check ==="
curl https://your-api.onrender.com/api/health

# 4. Test auth
echo "=== Test Register ==="
curl -X POST https://your-api.onrender.com/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"You","email":"you@example.com","password":"password123"}'

# 5. Open app di browser
# Buka https://your-app.vercel.app
# Test semua fitur sebagai user nyata

# 6. Share!
echo "🎉 Share link ini ke teman:"
echo "   Frontend: https://your-app.vercel.app"
echo "   GitHub: https://github.com/username/your-repo"
echo ""
echo "🎉 Selamat! Kamu adalah Full Stack Developer! 🚀"`,
    title: 'FINAL PROJECT LIVE',
    note: 'TAMAT! Deploy final project, verifikasi semua fitur, dan rayakan 180 hari!',
    steps: [
      'Final deploy production.',
      'Verifikasi semua fitur end-to-end.',
      'Test di mobile & desktop.',
      'Share link ke teman/keluarga.',
      'Tulis refleksi 180 hari.',
      'Rayakan: kamu Full Stack Developer!',
    ],
    checklist: [
      'Frontend deployed & accessible',
      'Backend deployed & healthy',
      'Database connected',
      'Auth flow berfungsi',
      'CRUD berfungsi',
      'Mobile responsive',
      'Link di-share',
      'Refleksi ditulis',
    ],
  },
}),

]);
