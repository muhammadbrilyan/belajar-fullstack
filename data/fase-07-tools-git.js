/* ============================================================
   FASE 7 — Tools + Git (Hari 66-70) — konten lengkap
   Materi tools: perintah terminal, bukan browser.
   ============================================================ */
CQ_DAYS(7, [

/* ---------- HARI 66 ---------- */
CQ_DAY({
  hari: 66,
  judul: 'Git Basics',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'version control: init, add, commit, status, log.',
  teori: `
## Git = "mesin waktu" untuk kode-mu

Bayangkan kamu bisa kembali ke versi kode kemarin, minggu lalu, atau bulan lalu — itu Git. Semua developer profesional memakai Git.

### Kenapa Git penting?

- **Undo yang sempurna** — salah edit? \`git checkout\` kembali
- **Riwayat lengkap** — lihat siapa mengubah apa dan kapan
- **Kolaborasi** — banyak orang bisa kerja di proyek yang sama
- **Backup** — kode tersimpan di GitHub (cloud)

### Alur kerja Git dasar

\`\`\`
Working Directory → git add → Staging Area → git commit → Repository
\`\`\`

1. **Working directory** — file yang sedang kamu edit
2. **Staging area** — "keranjang" file yang akan di-commit
3. **Repository** — database riwayat commit

### Perintah inti

\`\`\`bash
# Mulai project baru
git init

# Cek status
git status

# Tambah file ke staging
git add nama-file.html
git add .              # semua file

# Commit (simpan snapshot)
git commit -m "pesan commit"

# Lihat riwayat
git log --oneline

# Lihat perubahan
git diff
\`\`\`

### Commit message yang baik

\`\`\`
feat: tambah fitur login
tfix: perbaiki bug navigasi
docs: update README
refactor: rapikan struktur folder
\`\`\`

Format: \`type: deskripsi singkat\`

> **Git bukan backup biasa** — ia mencatat PERUBAHAN, bukan hanya file. Setiap commit adalah snapshot + cerita.
`,
  contohKode: [
    {
      bahasa: 'bash',
      kode: `# === Git workflow pertama ===
cd Documents/belajar-fullstack

# Inisialisasi repo
git init

# Cek status — akan tampil "untracked files"
git status

# Tambah semua file ke staging
git add .

# Commit pertama
git commit -m "feat: inisialisasi project code quest"

# Lihat riwayat
git log --oneline

# Buat perubahan, lalu cek diff
echo "// test" >> index.html
git diff

# Commit perubahan
git add index.html
git commit -m "test: tambah komentar test"

# Lihat semua commit
git log --oneline --graph`,
      penjelasan: 'Workflow Git lengkap: init, add, commit, status, log, diff.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Install Git jika belum ada (git-scm.com)
2. Buka terminal/PowerShell di folder project
3. \`git init\` untuk mulai repo
4. \`git status\` untuk lihat file untracked
5. \`git add .\` untuk stage semua file
6. \`git commit -m "pesan"\` untuk commit pertama
7. Ubah satu file, \`git diff\` untuk lihat perubahan
8. Commit lagi dengan pesan berbeda

**Target:** paham alur working → staging → commit.`,
  tantangan: 'Buat 3 commit terpisah untuk 3 file berbeda — lihat riwayatnya di git log.',
  subTugas: [
    'Install Git dan cek versi (git --version)',
    'git init di folder project',
    'git status untuk monitoring',
    'git add + commit untuk snapshot',
    'git log untuk melihat riwayat',
    'Tulis catatan: alur Git yang kamu pelajari',
  ],
  referensi: [
    { judul: 'Git Book — Bab 2', url: 'https://git-scm.com/book/id/v2' },
    { judul: 'Atlassian Git Tutorial', url: 'https://www.atlassian.com/git/tutorials' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd Documents/belajar-fullstack
git init
git status
git add .
git commit -m "feat: inisialisasi project code quest"
git log --oneline`,
    title: 'Git Basics',
    note: 'Materi Git butuh terminal di laptop. Ikuti langkah ini untuk praktik langsung.',
    steps: [
      'Install Git dari <a href="https://git-scm.com/downloads" target="_blank">git-scm.com</a> jika belum ada.',
      'Buka terminal/PowerShell di folder <code>belajar-fullstack</code>.',
      'Jalankan perintah di bawah satu per satu.',
      'Cek hasil dengan <code>git status</code> dan <code>git log</code>.',
    ],
    checklist: [
      'git init berhasil tanpa error',
      'git status menampilkan file yang di-track',
      'git commit berhasil dengan pesan',
      'git log menampilkan commit history',
    ],
  },
}),

/* ---------- HARI 67 ---------- */
CQ_DAY({
  hari: 67,
  judul: 'GitHub Workflow',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'branch, merge, push, pull — kolaborasi via GitHub.',
  teori: `
## GitHub = Git di cloud

Git menyimpan riwayat di lokal. **GitHub** menyimpan di cloud — bisa diakses dari mana saja, dan memungkinkan kolaborasi.

### Konsep penting

- **Remote** — URL GitHub repository
- **Push** — upload commit lokal ke GitHub
- **Pull** — download perubahan dari GitHub
- **Branch** — "cabang" development terpisah
- **Merge** — menggabungkan branch

### Setup remote

\`\`\`bash
# Buat repo di github.com dulu (New Repository)
# Lalu di terminal:
git remote add origin https://github.com/username/repo.git
git branch -M main
git push -u origin main
\`\`\`

### Branch workflow

\`\`\`bash
# Buat branch baru
git checkout -b fitur-login

# Kerja di branch...
git add .
git commit -m "feat: tambah login"

# Push branch ke GitHub
git push -u origin fitur-login

# Kembali ke main
git checkout main

# Merge branch ke main (lokal)
git merge fitur-login

# Atau via GitHub Pull Request (rekomendasi!)
\`\`\`

### Pull Request (PR)

Di GitHub web:
1. Push branch ke GitHub
2. Buka repo → "Pull requests" → "New pull request"
3. Pilih branch → review perubahan → "Merge pull request"

> **Pull Request** adalah cara standar kolaborasi — reviewer bisa komentar sebelum merge.
`,
  contohKode: [
    {
      bahasa: 'bash',
      kode: `# === GitHub Workflow ===

# Setup remote (sekali saja)
git remote add origin https://github.com/username/code-quest.git
git branch -M main

# Push pertama
git push -u origin main

# Workflow harian:
# 1. Pull perubahan terbaru
git pull origin main

# 2. Buat branch untuk fitur baru
git checkout -b fitur-counter

# 3. Kerja & commit
git add .
git commit -m "feat: tambah counter app"

# 4. Push branch
git push -u origin fitur-counter

# 5. Buat Pull Request di GitHub
# 6. Setelah merge, kembali ke main & pull
git checkout main
git pull origin main

# 7. Hapus branch lokal yang sudah merge
git branch -d fitur-counter`,
      penjelasan: 'Workflow lengkap: remote setup, branch, push, pull, merge.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Buat repository baru di github.com
2. \`git remote add origin <url>\` untuk hubungkan
3. \`git push -u origin main\` untuk upload pertama
4. Buat branch: \`git checkout -b test-branch\`
5. Buat perubahan, commit, push branch
6. Buat Pull Request di GitHub
7. Merge PR, pull main, hapus branch

**Target:** paham workflow branch → push → PR → merge → pull.`,
  tantangan: 'Buat "release" tag: \`git tag v1.0\` lalu \`git push --tags\` untuk menandai versi.',
  subTugas: [
    'Buat repo GitHub baru',
    'Setup remote origin',
    'Push main branch pertama',
    'Buat & push feature branch',
    'Buat Pull Request & merge',
    'Tulis catatan: workflow yang kamu pelajari',
  ],
  referensi: [
    { judul: 'GitHub Skills', url: 'https://skills.github.com/' },
    { judul: 'GitHub Docs — Branching', url: 'https://docs.github.com/en/get-started/using-git/about-git-branching' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Setup remote
git remote add origin https://github.com/username/code-quest.git
git branch -M main

# Push pertama
git push -u origin main

# Buat branch fitur
git checkout -b fitur-counter
git add .
git commit -m "feat: tambah counter app"
git push -u origin fitur-counter

# Kembali ke main & merge
git checkout main
git merge fitur-counter
git push origin main`,
    title: 'GitHub Workflow',
    note: 'Butuh akun GitHub + Git terinstall. Push butuh internet.',
    steps: [
      'Buat akun GitHub di <a href="https://github.com" target="_blank">github.com</a> jika belum ada.',
      'Buat repository baru: klik "+" → "New repository" → beri nama → Create.',
      'Copy URL repo (HTTPS) untuk perintah remote add.',
      'Jalankan perintah di terminal satu per satu.',
      'Buat Pull Request di github.com setelah push branch.',
    ],
    checklist: [
      'Repository GitHub berhasil dibuat',
      'git remote add origin berhasil',
      'git push pertama berhasil',
      'Branch fitur ter-push ke GitHub',
      'Pull Request berhasil di-merge',
    ],
  },
}),

/* ---------- HARI 68 ---------- */
CQ_DAY({
  hari: 68,
  judul: 'VS Code Mastery',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Shortcut, Emmet, extensions penting, debugging dasar.',
  teori: `
## VS Code = editor terbaik untuk web development

Kebanyakan developer web memakai VS Code — gratis, cepat, dan powerful.

### Shortcut penting (Windows/Linux)

| Shortcut | Fungsi |
|----------|--------|
| \`Ctrl + \` \`\` | Buka terminal |
| \`Ctrl + P\` | Quick Open file |
| \`Ctrl + Shift + P\` | Command Palette |
| \`Ctrl + D\` | Select word berikutnya (multi-cursor!) |
| \`Alt + Click\` | Multi-cursor manual |
| \`Ctrl + /\` | Comment/uncomment baris |
| \`Ctrl + Shift + K\` | Hapus baris |
| \`Alt + ↑/↓\` | Pindah baris |
| \`Ctrl + Z\` / \`Ctrl + Y\` | Undo / Redo |
| \`F12\` | Go to Definition |
| \`Ctrl + \` \`\` | Toggle terminal |

### Emmet: HTML super cepat

Ketik singkatan, tekan \`Tab\`:

\`\`\`
div.container>h1.title+p.text*3
\`\`\`

Menjadi:

\`\`\`html
<div class="container">
  <h1 class="title"></h1>
  <p class="text"></p>
  <p class="text"></p>
  <p class="text"></p>
</div>
\`\`\`

### Extensions penting

- **Live Server** — auto-refresh browser saat file berubah
- **Prettier** — auto-format kode
- **ES7+ React snippets** — snippet React (untuk nanti)
- **GitLens** — lihat siapa mengubah baris apa
- **Thunder Client** — test API tanpa Postman

### Debugging dasar

1. Buka file JS
2. Klik nomor baris untuk breakpoint (titik merah)
3. F5 atau "Run and Debug" → "Start Debugging"
4. Step through, inspect variables

> **Live Server** adalah game-changer — install sekarang, thank me later!
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<!-- Emmet examples -->
<!-- div.card>h3+p*2 -->
<div class="card">
  <h3></h3>
  <p></p>
  <p></p>
</div>

<!-- ul>li.item*5 -->
<ul>
  <li class="item"></li>
  <li class="item"></li>
  <li class="item"></li>
  <li class="item"></li>
  <li class="item"></li>
</ul>

<!-- a[href="#"]{Click me} -->
<a href="#">Click me</a>

<!-- section#hero.hero-banner -->
<section id="hero" class="hero-banner"></section>`,
      penjelasan: 'Contoh Emmet: nested elements, repetition, attributes, text.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Install VS Code jika belum ada (code.visualstudio.com)
2. Install extensions: Live Server, Prettier, GitLens
3. Buka project di VS Code
4. Coba shortcut: Ctrl+\` (terminal), Ctrl+P (file), Ctrl+D (multi-cursor)
5. Coba Emmet: ketik \`div.card>h3+p\` lalu Tab
6. Buka Live Server: klik "Go Live" di pojok kanan bawah
7. Edit file → browser auto-refresh!

**Target:** paham VS Code sebagai workflow daily driver.`,
  tantangan: 'Buat snippet custom: ketik "html5" → auto-complete boilerplate HTML lengkap.',
  subTugas: [
    'Install VS Code + extensions',
    'Pahami shortcut dasar',
    'Master Emmet untuk HTML/CSS',
    'Setup Live Server',
    'Tulis catatan: shortcut yang paling sering kamu pakai',
  ],
  referensi: [
    { judul: 'VS Code Docs', url: 'https://code.visualstudio.com/docs' },
    { judul: 'Emmet Cheat Sheet', url: 'https://docs.emmet.io/cheat-sheet/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Buka project di VS Code
code .

# Atau via terminal:
# 1. Install VS Code dari code.visualstudio.com
# 2. Install extensions: Live Server, Prettier, GitLens
# 3. Buka folder project
# 4. Klik "Go Live" untuk Live Server`,
    title: 'VS Code Mastery',
    note: 'VS Code adalah editor — install dan setup di laptop-mu.',
    steps: [
      'Download VS Code dari <a href="https://code.visualstudio.com" target="_blank">code.visualstudio.com</a>.',
      'Install extensions: <b>Live Server</b>, <b>Prettier</b>, <b>GitLens</b>.',
      'Buka folder <code>belajar-fullstack</code> di VS Code.',
      'Tekan <code>Ctrl+\`</code> untuk terminal, <code>Ctrl+P</code> untuk file.',
      'Klik "Go Live" untuk auto-refresh browser.',
    ],
    checklist: [
      'VS Code terinstall dan bisa dibuka',
      'Extensions Live Server + Prettier terinstall',
      'Folder project terbuka di VS Code',
      'Live Server berjalan (browser auto-refresh)',
      'Minimal 3 shortcut sudah dicoba',
    ],
  },
}),

/* ---------- HARI 69 ---------- */
CQ_DAY({
  hari: 69,
  judul: 'NPM Basics',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'npm init, install, package.json, scripts — manajer paket JS.',
  teori: `
## NPM = Node Package Manager

NPM adalah cara JavaScript "mengimpor" library orang lain — seperti marketplace untuk kode.

### Konsep inti

- **package.json** — "KTP" project: nama, versi, dependencies
- **node_modules** — folder berisi semua library terinstall
- **npm install** — download & install dependencies
- **scripts** — perintah custom (\`npm run dev\`)

### Workflow dasar

\`\`\`bash
# Init project baru
npm init -y

# Install package
npm install express
npm install -D nodemon    # -D = dev dependency (hanya untuk development)

# Install semua dependencies dari package.json
npm install

# Uninstall
npm uninstall package-name

# Run script
npm run dev
npm start
\`\`\`

### package.json anatomy

\`\`\`json
{
  "name": "code-quest",
  "version": "1.0.0",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.0"
  }
}
\`\`\`

### Dependencies vs devDependencies

- **dependencies** — dibutuhkan di production (express, mongoose)
- **devDependencies** — hanya untuk development (nodemon, jest, prettier)

### .gitignore

Jangan commit \`node_modules\` — terlalu besar!

\`\`\`
node_modules/
.env
*.log
.DS_Store
\`\`\`

> **NPM adalah skill wajib** untuk backend (Fase 10+) — hari ini kamu sudah pegang fondasinya.
`,
  contohKode: [
    {
      bahasa: 'json',
      kode: `{
  "name": "code-quest-weather",
  "version": "1.0.0",
  "description": "Weather app mini project",
  "main": "index.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest"
  },
  "keywords": ["weather", "api", "javascript"],
  "author": "Code Quest",
  "license": "MIT",
  "dependencies": {
    "express": "^4.18.0",
    "cors": "^2.8.5",
    "dotenv": "^16.0.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.0"
  }
}`,
      penjelasan: 'Contoh package.json lengkap dengan dependencies dan scripts.'
    },
    {
      bahasa: 'bash',
      kode: `# === NPM workflow ===

# Init project
mkdir my-app && cd my-app
npm init -y

# Install production dependency
npm install express

# Install dev dependency
npm install -D nodemon

# Install specific version
npm install lodash@4.17.21

# Install multiple
npm install express cors dotenv

# Cek outdated
npm outdated

# Update
npm update

# Run script
npm run dev
npm start

# View dependency tree
npm ls

# Audit security
npm audit`,
      penjelasan: 'Semua perintah NPM penting dalam satu cheatsheet.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Install Node.js LTS jika belum ada (nodejs.org)
2. Cek versi: \`node -v\` dan \`npm -v\`
3. Buat folder baru, \`npm init -y\`
4. Install package: \`npm install express\`
5. Install dev: \`npm install -D nodemon\`
6. Lihat package.json — dependencies vs devDependencies
7. Buat .gitignore dengan node_modules/
8. \`npm ls\` untuk lihat dependency tree

**Target:** paham package.json dan bisa install/uninstall packages.`,
  tantangan: 'Buat script custom: \`npm run hello\` yang print "Hello dari NPM!"',
  subTugas: [
    'Install Node.js + cek versi',
    'npm init untuk project baru',
    'npm install untuk dependencies',
    'Pahami package.json structure',
    'Buat .gitignore',
    'Tulis catatan: dependencies vs devDependencies',
  ],
  referensi: [
    { judul: 'NPM Docs', url: 'https://docs.npmjs.com/' },
    { judul: 'Node.js Docs', url: 'https://nodejs.org/en/docs' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Cek versi
node -v
npm -v

# Init project
mkdir code-quest-api && cd code-quest-api
npm init -y

# Install dependencies
npm install express cors dotenv
npm install -D nodemon

# Buat .gitignore
echo "node_modules/" > .gitignore

# Lihat package.json
cat package.json

# Test script (tambahkan di package.json)
npm run dev`,
    title: 'NPM Basics',
    note: 'Butuh Node.js terinstall. Cek dengan node -v.',
    steps: [
      'Install Node.js LTS dari <a href="https://nodejs.org" target="_blank">nodejs.org</a>.',
      'Cek versi: <code>node -v</code> dan <code>npm -v</code>.',
      'Jalankan perintah npm di terminal.',
      'Buka <code>package.json</code> untuk lihat dependencies.',
    ],
    checklist: [
      'Node.js dan npm terinstall',
      'npm init berhasil membuat package.json',
      'npm install menambahkan dependencies',
      'package.json menampilkan dependencies & devDependencies',
      '.gitignore berisi node_modules/',
    ],
  },
}),

/* ---------- HARI 70 ---------- */
CQ_DAY({
  hari: 70,
  judul: 'TUGAS: Push Semua Proyek ke GitHub',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Latihan Git nyata: push semua proyek HTML/CSS/JS ke repository GitHub.',
  teori: `
## Tugas Akhir Fase 7: Push ke GitHub

Ini bukan materi — ini **praktik nyata**. Push semua yang sudah kamu buat ke GitHub!

### Yang akan kamu lakukan

1. **Buat repo** "code-quest-180" di GitHub
2. **Organize files** — folder per fase atau per proyek
3. **Push semua** — HTML, CSS, JS, catatan
4. **README** — deskripsi project
5. **Bonus:** aktifkan GitHub Pages untuk live site!

### Struktur folder yang disarankan

\`\`\`
code-quest-180/
├── README.md
├── fase-01-html/
│   ├── hari-01.html
│   ├── hari-02.html
│   └── ...
├── fase-02-css/
│   ├── style.css
│   └── ...
├── fase-06-mini-apps/
│   ├── counter/
│   ├── calculator/
│   └── ...
└── notes/
    └── catatan.md
\`\`\`

### README.md template

\`\`\`markdown
# Code Quest: 180 Hari Full Stack

Journey belajar full stack web development selama 180 hari.

## Progres
- ✅ Fase 1: HTML (Hari 1-10)
- ✅ Fase 2: CSS (Hari 11-25)
- ✅ Fase 3: JavaScript (Hari 26-37)
- ✅ Fase 4: Practice Problems (Hari 38-45)
- ✅ Fase 5: Advanced JS (Hari 46-55)
- ✅ Fase 6: Mini Apps (Hari 56-65)
- ✅ Fase 7: Tools + Git (Hari 66-70)
- 🔄 Fase 8: React (Hari 71-83)

## Tech Stack
HTML, CSS, JavaScript, Git, GitHub
\`\`\`

> **GitHub Pages** bisa men-host static site gratis — aktifkan di Settings → Pages → deploy from branch.
`,
  contohKode: [
    {
      bahasa: 'bash',
      kode: `# === Push semua proyek ke GitHub ===

# 1. Organize files (opsional tapi recommended)
mkdir -p code-quest-180/fase-01-html
mkdir -p code-quest-180/fase-02-css
mkdir -p code-quest-180/fase-06-mini-apps

# 2. Copy files ke struktur folder
# (manual atau via script)

# 3. Init repo
cd code-quest-180
git init

# 4. Buat README
echo "# Code Quest: 180 Hari Full Stack" > README.md

# 5. Add & commit
git add .
git commit -m "feat: inisialisasi code quest project"

# 6. Setup remote
git remote add origin https://github.com/username/code-quest-180.git
git branch -M main

# 7. Push
git push -u origin main

# 8. (Bonus) Aktifkan GitHub Pages
# Settings → Pages → Source: main branch → Save`,
      penjelasan: 'Workflow lengkap: organize, init, commit, push, GitHub Pages.'
    }
  ],
  latihan: `**Tugas (~45 menit):**

1. Buat repository "code-quest-180" di GitHub
2. Organize project files ke folder per fase
3. Buat README.md dengan deskripsi project
4. git init + add + commit + push
5. Verifikasi semua file muncul di GitHub
6. (Bonus) Aktifkan GitHub Pages → live site!

**Checklist tugas:**
- [ ] Repo GitHub dibuat
- [ ] Semua proyek ter-push
- [ ] README.md ada dan informatif
- [ ] Folder terorganisir per fase
- [ ] (Bonus) GitHub Pages aktif`,
  tantangan: 'Bonus XP: buat "portfolio page" sederhana di GitHub Pages yang menampilkan semua proyekmu!',
  subTugas: [
    'Buat repository GitHub baru',
    'Organize files ke folder per fase',
    'Buat README.md',
    'git init + commit + push',
    'Verifikasi di GitHub web',
    'Aktifkan GitHub Pages (bonus)',
  ],
  referensi: [
    { judul: 'GitHub Pages Docs', url: 'https://docs.github.com/en/pages' },
    { judul: 'GitHub Skills', url: 'https://skills.github.com/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# 1. Buat folder project
mkdir code-quest-180
cd code-quest-180

# 2. Organize files (copy dari belajar-fullstack)
# cp -r ../belajar-fullstack/* .

# 3. Init & commit
mkdir -p fase-01-html fase-02-css fase-06-mini-apps
mv *.html fase-01-html/ 2>/dev/null || true
mv *.css fase-02-css/ 2>/dev/null || true

git init
git add .
git commit -m "feat: inisialisasi code quest project"

# 4. Push ke GitHub
git remote add origin https://github.com/username/code-quest-180.git
git branch -M main
git push -u origin main

# 5. (Bonus) GitHub Pages
# github.com/username/code-quest-180/settings/pages`,
    title: 'Push ke GitHub',
    note: 'Tugas akhir Fase 7 — push semua proyekmu ke GitHub!',
    steps: [
      'Buat repository "code-quest-180" di <a href="https://github.com/new" target="_blank">github.com/new</a>.',
      'Organize files ke folder per fase (opsional tapi rapi).',
      'Jalankan perintah git di terminal.',
      'Verifikasi semua file di github.com.',
      'Aktifkan GitHub Pages untuk live site (bonus).',
    ],
    checklist: [
      'Repository "code-quest-180" dibuat di GitHub',
      'README.md ada dengan deskripsi project',
      'Semua file proyek ter-push',
      'Folder terorganisir per fase',
      'GitHub Pages aktif (bonus)',
    ],
  },
}),

]);
