/* ============================================================
   FASE 2 — CSS (Hari 11-25) — konten lengkap
   ============================================================ */
CQ_DAYS(2, [

/* ---------- HARI 11 ---------- */
CQ_DAY({
  hari: 11,
  judul: 'CSS Basics: Selector, Properti & Warna',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Memahami cara kerja CSS: memilih elemen (selector) dan mengubah tampilannya (properti).',
  teori: `
## CSS = Cascading Style Sheets

HTML mengatur **struktur**, CSS mengatur **tampilan**. Bayangkan HTML sebagai kerangka rumah dan CSS sebagai cat, furnitur, serta dekorasinya.

### 3 cara menulis CSS

**1. Inline (di dalam tag)** — paling kuat, paling susah dirawat:

\`\`\`html
<p style="color: red;">Teks merah</p>
\`\`\`

**2. Internal (\`<style>\` di head)** — untuk latihan cepat:

\`\`\`html
<style>
  p { color: blue; }
</style>
\`\`\`

**3. External (file .css terpisah)** — **cara yang benar**, dipakai di proyek nyata:

\`\`\`html
<link rel="stylesheet" href="style.css">
\`\`\`

### Selector: cara memilih elemen

| Selector | Contoh | Memilih |
|----------|--------|---------|
| Tag | \`p { }\` | semua \`<p>\` |
| Class | \`.judul { }\` | semua elemen \`class="judul"\` |
| ID | \`#header { }\` | elemen \`id="header"\` (hanya satu!) |
| Descendant | \`nav a { }\` | \`<a>\` di dalam \`<nav>\` |

### Properti & value

\`\`\`css
judul {
  color: #C62828;        /* warna teks */
  background-color: #FDF3E1;  /* warna latar */
  font-size: 20px;
  font-weight: bold;
  text-align: center;
}
\`\`\`

### Warna di CSS

- Nama: \`red\`, \`blue\`, \`tomato\`
- Hex: \`#C62828\` (6 digit) atau \`#fff\` (3 digit)
- RGB: \`rgb(198, 40, 40)\`
- HSL: \`hsl(0, 70%, 47%)\`

> **Aturan penting:** class (\`.\`) untuk gaya yang dipakai ulang; id (\`#\`) hanya untuk satu elemen unik. Prioritas: inline > id > class > tag.
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `/* style.css */
body {
  font-family: 'Montserrat', sans-serif;
  color: #1F2937;
  background-color: #FDF3E1;
}

.judul {
  color: #C62828;
  font-size: 28px;
  text-align: center;
}

.kartu {
  background: #ffffff;
  border: 2px solid #E7E0D2;
  border-radius: 12px;
  padding: 16px;
}

#hero {
  background: #6E0B10;
  color: #FFC20E;
  padding: 40px;
  text-align: center;
}`,
      penjelasan: 'Contoh stylesheet nyata. Perhatikan selector tag (body), class (.judul, .kartu), dan id (#hero).'
    },
    {
      bahasa: 'html',
      kode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>CSS Basics</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header id="hero">
    <h1 class="judul">Selamat Datang</h1>
  </header>
  <main>
    <div class="kartu">
      <p>Ini kartu pertama.</p>
    </div>
    <div class="kartu">
      <p>Ini kartu kedua.</p>
    </div>
  </main>
</body>
</html>`,
      penjelasan: 'HTML yang memakai stylesheet eksternal. Class "kartu" dipakai dua kali — itulah kekuatan CSS.'
    }
  ],
  latihan: `**Latihan (~20 menit):** Buat halaman "Kartu Profil" dengan CSS eksternal:

1. File \`style.css\` terpisah, link dari HTML
2. Selector class \`.profil\` untuk kotak putih ber-border radius
3. Warna latar body krem (#FDF3E1)
4. Judul nama berwarna merah (#C62828), center
5. Teks bio abu (#6B7280)
6. Satu section dengan id unik (misal \`#kontak\`) berwarna berbeda

**Target:** 2 kartu profil berdampingan (boleh masih bertumpuk — Flexbox besok!).`,
  tantangan: 'Coba selector descendant: buat \`main p { color: ... }\` lalu bandingkan dengan \`.kartu p { }\`. Mana yang menang?',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Kenali 4 jenis selector (tag, class, id, descendant)',
    'Buat style.css eksternal pertama',
    'Latihan Kartu Profil sesuai brief',
    'Tulis satu catatan: kapan pakai class vs id',
  ],
  referensi: [
    { judul: 'MDN — CSS Selectors', url: 'https://developer.mozilla.org/id/docs/Web/CSS/CSS_Selectors' },
    { judul: 'MDN — CSS Values & Units', url: 'https://developer.mozilla.org/id/docs/Learn/CSS/Building_blocks/Values_and_units' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Kartu Profil</title></head>
<body>
  <header id="hero"><h1 class="judul">Tim Code Quest</h1></header>
  <main>
    <div class="kartu"><h3>Raka</h3><p>Frontend enthusiast</p></div>
    <div class="kartu"><h3>Sari</h3><p>Backend warrior</p></div>
  </main>
</body>
</html>`,
    starterCSS: `/* Tulis CSS-mu di sini! Coba:
body { font-family: sans-serif; }
.judul { color: #C62828; }
.kartu { background: #fff; padding: 16px; border-radius: 10px; }
#hero { background: #6E0B10; color: #FFC20E; padding: 24px; text-align: center; }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 12 ---------- */
CQ_DAY({
  hari: 12,
  judul: 'Box Model',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Menguasai content, padding, border, margin — fondasi semua layout CSS.',
  teori: `
## Setiap elemen HTML adalah sebuah "kotak"

CSS memperlakukan setiap elemen sebagai kotak dengan 4 lapisan:

\`\`\`
┌─ margin (jarak ke elemen lain) ─┐
│  ┌─ border (garis tepi) ────┐  │
│  │  ┌─ padding ──────────┐  │  │
│  │  │  CONTENT           │  │  │
│  │  └────────────────────┘  │  │
│  └──────────────────────────┘  │
└────────────────────────────────┘
\`\`\`

- **content** — isi elemen (teks, gambar)
- **padding** — ruang di dalam border, di antara border dan content
- **border** — garis tepi elemen
- **margin** — ruang di luar border, jarak ke tetangga

### Properti box model

\`\`\`css
.kartu {
  width: 300px;          /* lebar CONTENT saja! */
  padding: 20px;         /* ruang dalam */
  border: 3px solid #3B0A0D;
  margin: 16px;          /* jarak ke luar */
}
\`\`\`

### Masalah klasik: width mengejutkan

Secara default, \`width: 300px\` hanya mengatur **content**. Total lebar elemen jadi 300 + padding + border! Solusinya:

\`\`\`css
* {
  box-sizing: border-box;  /* width mencakup padding + border */
}
\`\`\`

> **Praktik baik:** SELALU tambahkan \`box-sizing: border-box\` di awal stylesheet. Ini membuat perhitungan ukuran jadi masuk akal — \`width: 300px\` benar-benar 300px.

### Margin collapse

Margin vertikal antar elemen kadang "gabung" (yang besar menang). Margin horizontal tidak pernah collapse. Kalau bingung jarak vertikal, cek ini dulu!

### Satuan

- \`px\` — piksel, presisi
- \`%\` — persen dari parent
- \`em\` — relatif ke font-size elemen
- \`rem\` — relatif ke font-size root (\`<html>\`)
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `* {
  box-sizing: border-box;   /* WAJIB di awal! */
  margin: 0;                /* reset margin default browser */
}

body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  padding: 24px;
}

.kartu {
  width: 320px;
  padding: 20px;
  border: 3px solid #3B0A0D;
  border-radius: 10px;
  background: #fff;
  box-shadow: 4px 4px 0 rgba(62,8,10,.85);
  margin-bottom: 20px;
}`,
      penjelasan: 'Reset universal + box-sizing adalah fondasi stylesheet profesional. box-shadow tanpa blur = efek pixel keras.'
    },
    {
      bahasa: 'css',
      kode: `/* shorthand: atas-kanan-bawah-kiri */
padding: 10px 20px;        /* atas-bawah 10, kiri-kanan 20 */
margin: 0 auto;            /* atas-bawah 0, kiri-kanan auto = center! */

/* atau per sisi */
padding-top: 10px;
padding-right: 20px;
padding-bottom: 10px;
padding-left: 20px;`,
      penjelasan: 'Shorthand padding/margin hemat ketikan. margin: 0 auto adalah trik klasik center elemen block.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Buat 3 "kartu" div dengan class \`.kartu\`
2. Terapkan box model lengkap: width, padding, border tebal, margin antar kartu
3. Tambahkan \`box-sizing: border-box\` di \`*\`
4. Coba ubah width jadi 100% — apa yang terjadi tanpa border-box?
5. Buat satu kartu "highlight" dengan border warna kuning (#FFC20E) dan shadow keras

**Target:** kartu-kartu rapi dengan jarak konsisten, terlihat seperti stiker pixel.`,
  tantangan: 'Buat "kartu bertumpuk" — 3 kartu dengan margin negatif (\`margin-top: -10px\`) sehingga sedikit menumpuk seperti tumpukan kartu remi.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami 4 lapisan box model',
    'Selalu pakai box-sizing: border-box',
    'Latihan 3 kartu dengan box model lengkap',
    'Tulis satu catatan: bedanya padding vs margin',
  ],
  referensi: [
    { judul: 'MDN — Box Model', url: 'https://developer.mozilla.org/id/docs/Learn/CSS/Building_blocks/The_box_model' },
    { judul: 'CSS Tricks — Box Sizing', url: 'https://css-tricks.com/almanac/properties/b/box-sizing/' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Box Model</title></head>
<body>
  <div class="kartu"><h3>Kartu A</h3><p>Ubah padding, border, margin di CSS.</p></div>
  <div class="kartu"><h3>Kartu B</h3><p>Coba box-sizing: border-box.</p></div>
  <div class="kartu highlight"><h3>Kartu C</h3><p>Styling bebas!</p></div>
</body>
</html>`,
    starterCSS: `* { box-sizing: border-box; margin: 0; }
body { font-family: sans-serif; background: #FDF3E1; padding: 24px; }
.kartu {
  width: 320px;
  padding: 20px;
  border: 3px solid #3B0A0D;
  border-radius: 10px;
  background: #fff;
  margin-bottom: 20px;
}
.kartu h3 { margin-bottom: 8px; }
.highlight { border-color: #FFC20E; box-shadow: 4px 4px 0 rgba(62,8,10,.85); }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 13 ---------- */
CQ_DAY({
  hari: 13,
  judul: 'Flexbox',
  jenis: 'materi',
  durasiMenit: 50,
  tujuan: 'Layout satu dimensi: baris atau kolom yang rapi dan fleksibel — senjata utama layout modern.',
  teori: `
## Flexbox = alat alignment terbaik CSS

Bayangkan kotak yang bisa "meregang" dan "menyusut" — itulah flexbox. Semua tentang **menyusun elemen dalam satu baris (row) atau satu kolom (column)**.

### Container & item

\`\`\`css
.parent {
  display: flex;        /* aktifkan flexbox */
  flex-direction: row;  /* baris (default) atau column */
  justify-content: center;  /* alignment MAIN axis */
  align-items: center;      /* alignment CROSS axis */
  gap: 16px;           /* jarak antar item — cara modern! */
}
\`\`\`

### justify-content (sepanjang main axis)

\`\`\`css
justify-content: flex-start;  /* kiri/atas (default) */
justify-content: center;      /* tengah */
justify-content: flex-end;    /* kanan/bawah */
justify-content: space-between; /* ujung-ujung, sisa di antara */
justify-content: space-around;  /* ruang merata di sekitar */
justify-content: space-evenly;  /* ruang benar-benar merata */
\`\`\`

### align-items (sepanjang cross axis)

\`\`\`css
align-items: stretch;     /* tinggi sama (default) */
align-items: flex-start;
align-items: center;      /* vertikal tengah — paling sering! */
align-items: flex-end;
\`\`\`

### Pola paling sering dipakai

**Navbar:**

\`\`\`css
.nav {
  display: flex;
  justify-content: space-between;  /* logo kiri, menu kanan */
  align-items: center;
  padding: 0 24px;
}
\`\`\`

**Kartu sebaris:**

\`\`\`css
.grid-kartu {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;        /* turun ke baris baru kalau penuh */
}
.kartu { flex: 1; min-width: 200px; }
\`\`\`

**Center sempurna:**

\`\`\`css
.hero {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
\`\`\`

> **Tips:** \`gap\` menggantikan margin hack untuk jarak antar flex item. Selalu pakai \`flex-wrap: wrap\` untuk layout yang harus responsif.
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #6E0B10;
  color: #fff;
  padding: 14px 28px;
}
.navbar nav a {
  color: #F3DDD8;
  text-decoration: none;
  margin-left: 20px;
  font-weight: 600;
}

.kartu-row {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  padding: 24px;
}
.kartu {
  flex: 1 1 220px;        /* tumbuh, menyusut, basis 220px */
  background: #fff;
  border: 2px solid #E7E0D2;
  border-radius: 12px;
  padding: 18px;
}`,
      penjelasan: 'Navbar dengan space-between + baris kartu flex-wrap. flex: 1 1 220px membuat kartu tumbuh mengisi ruang tapi minimal 220px.'
    },
    {
      bahasa: 'html',
      kode: `<header class="navbar">
  <div class="logo">CODE QUEST</div>
  <nav>
    <a href="#">Beranda</a>
    <a href="#">Roadmap</a>
    <a href="#">Dashboard</a>
  </nav>
</header>

<main class="kartu-row">
  <div class="kartu"><h3>Kartu 1</h3><p>Flex item</p></div>
  <div class="kartu"><h3>Kartu 2</h3><p>Flex item</p></div>
  <div class="kartu"><h3>Kartu 3</h3><p>Flex item</p></div>
</main>`,
      penjelasan: 'Struktur HTML sederhana — semua keajaiban ada di CSS flex.'
    }
  ],
  latihan: `**Latihan (~25 menit):** Bangun "Navbar + Kartu" lengkap:

1. Navbar: logo kiri, 3 link kanan, background marun, padding nyaman
2. Section kartu: 3 kartu flex berdampingan dengan gap 20px
3. Setiap kartu: judul, teks, dan tombol "Buka" rata kanan-bawah (gunakan flex column + margin-top: auto)
4. Hover effect: kartu sedikit naik (\`transform: translateY(-3px)\`)
5. Coba \`justify-content: space-between\` vs \`center\` di section lain

**Target:** navbar rapi, kartu adaptif — di layar sempit otomatis turun baris.`,
  tantangan: 'Buat "card deck" — 3 kartu overlap dengan margin-left negatif, lalu hover satu kartu membuatnya "terangkat" (z-index + translateY).',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami main axis vs cross axis',
    'Buat navbar dengan flexbox',
    'Buat baris kartu dengan flex-wrap + gap',
    'Tulis satu catatan: flexbox vs grid — kapan pakai mana',
  ],
  referensi: [
    { judul: 'MDN — Flexbox', url: 'https://developer.mozilla.org/id/docs/Learn/CSS/CSS_layout/Flexbox' },
    { judul: 'Flexbox Froggy (game latihan)', url: 'https://flexboxfroggy.com/#id=0' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Flexbox</title></head>
<body>
  <header class="navbar">
    <div class="logo">CODE QUEST</div>
    <nav><a href="#">Beranda</a><a href="#">Roadmap</a><a href="#">Login</a></nav>
  </header>
  <main class="kartu-row">
    <div class="kartu"><h3>Dunia 1</h3><p>HTML — Hari 1-10</p><button>Buka</button></div>
    <div class="kartu"><h3>Dunia 2</h3><p>CSS — Hari 11-25</p><button>Buka</button></div>
    <div class="kartu"><h3>Dunia 3</h3><p>JavaScript — Hari 26-37</p><button>Buka</button></div>
  </main>
</body>
</html>`,
    starterCSS: `* { box-sizing: border-box; margin: 0; }
body { font-family: 'Montserrat', sans-serif; background: #FDF3E1; }
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #6E0B10;
  color: #fff;
  padding: 14px 28px;
}
.navbar .logo { font-weight: 800; letter-spacing: .05em; }
.navbar nav a { color: #F3DDD8; text-decoration: none; margin-left: 20px; }
.kartu-row { display: flex; gap: 20px; padding: 24px; flex-wrap: wrap; }
.kartu {
  flex: 1 1 200px;
  background: #fff;
  border: 2px solid #E7E0D2;
  border-radius: 12px;
  padding: 18px;
}
.kartu button { margin-top: 12px; background: #C62828; color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 14 ---------- */
CQ_DAY({
  hari: 14,
  judul: 'CSS Grid',
  jenis: 'materi',
  durasiMenit: 50,
  tujuan: 'Layout dua dimensi: mengatur baris DAN kolom sekaligus — untuk halaman kompleks seperti dashboard.',
  teori: `
## Grid = layout baris + kolom sekaligus

Flexbox hebat untuk satu arah (baris ATAU kolom). **CSS Grid** mengatur **dua dimensi** — baris dan kolom bersamaan. Cocok untuk layout halaman utuh.

### Container grid

\`\`\`css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);  /* 3 kolom sama lebar */
  gap: 20px;
}
\`\`\`

### Pola umum

**Grid dashboard:**

\`\`\`css
.dashboard {
  display: grid;
  grid-template-columns: 240px 1fr;   /* sidebar + konten */
  grid-template-rows: auto 1fr auto;  /* header, konten, footer */
  grid-template-areas:
    "sidebar header"
    "sidebar main"
    "sidebar footer";
  min-height: 100vh;
}
.sidebar { grid-area: sidebar; }
header   { grid-area: header; }
main     { grid-area: main; }
footer   { grid-area: footer; }
\`\`\`

**Grid kartu responsif:**

\`\`\`css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}
\`\`\`

\`auto-fit + minmax\` adalah pola ajaib: kolom menyesuaikan diri — di layar lebar jadi 4 kolom, di HP jadi 1 kolom. **Tanpa media query!**

### Satuan fr (fraction)

\`fr\` = pecahan ruang yang tersisa. \`1fr 2fr\` = kolom pertama setengah lebar kolom kedua.

### grid-column / grid-row (span)

\`\`\`css
.featured {
  grid-column: span 2;  /* lebarkan 2 kolom */
}
\`\`\`

> **Kapan flex vs grid?** Flex untuk komponen 1D (navbar, baris tombol, card content). Grid untuk layout 2D (halaman, dashboard, galeri). Sering dipakai bersama: grid untuk kerangka, flex untuk isi di dalam sel.
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `.layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  min-height: 100vh;
}
.sidebar {
  background: #6E0B10;
  color: #fff;
  padding: 20px;
}
.sidebar a { color: #F3DDD8; display: block; padding: 8px 0; text-decoration: none; }
.main { padding: 24px; background: #FDF3E1; }

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 20px;
}
.stat {
  background: #fff;
  border: 2px solid #E7E0D2;
  border-radius: 12px;
  padding: 18px;
}
.stat .num { font-size: 2rem; font-weight: 800; color: #C62828; }
.stat .lbl { color: #6B7280; font-size: .85rem; }`,
      penjelasan: 'Layout dashboard: sidebar tetap + konten fleksibel, dan grid statistik auto-fit yang responsif tanpa media query.'
    },
    {
      bahasa: 'html',
      kode: `<div class="layout">
  <aside class="sidebar">
    <h2>Menu</h2>
    <a href="#">Dashboard</a>
    <a href="#">Progres</a>
    <a href="#">Catatan</a>
  </aside>
  <main class="main">
    <h1>Dashboard</h1>
    <div class="stats">
      <div class="stat"><div class="num">12</div><div class="lbl">Hari selesai</div></div>
      <div class="stat"><div class="num">600</div><div class="lbl">XP</div></div>
      <div class="stat"><div class="num">Lv 2</div><div class="lbl">Script Kiddie</div></div>
      <div class="stat"><div class="num">5</div><div class="lbl">Streak</div></div>
    </div>
  </main>
</div>`,
      penjelasan: 'Struktur dashboard sederhana — grid areas bisa ditambah nanti.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Layout 2 kolom: sidebar 220px + main (grid-template-columns)
2. Sidebar marun dengan menu vertikal
3. Grid statistik auto-fit minmax(200px,1fr) — 4 kartu stat
4. Satu kartu "featured" yang span 2 kolom (grid-column: span 2)
5. Ubah ukuran jendela browser — lihat grid menyesuaikan sendiri!

**Target:** dashboard yang sudah terlihat seperti aplikasi sungguhan.`,
  tantangan: 'Buat grid "bento box": kartu besar di kiri (span 2 baris + 2 kolom), 4 kartu kecil di kanan. Ini pola dashboard modern!',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami bedanya grid vs flexbox',
    'Buat layout sidebar + main dengan grid',
    'Buat grid statistik auto-fit minmax',
    'Tulis satu catatan: kapan pakai grid-template-areas',
  ],
  referensi: [
    { judul: 'MDN — CSS Grid', url: 'https://developer.mozilla.org/id/docs/Learn/CSS/CSS_layout/Grids' },
    { judul: 'Grid Garden (game latihan)', url: 'https://cssgridgarden.com/' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Grid Dashboard</title></head>
<body>
  <div class="layout">
    <aside class="sidebar"><h2>Menu</h2><a href="#">Dashboard</a><a href="#">Progres</a><a href="#">Lencana</a></aside>
    <main class="main">
      <h1>Dashboard Petualangan</h1>
      <div class="stats">
        <div class="stat"><div class="num">12</div><div class="lbl">Hari</div></div>
        <div class="stat"><div class="num">600</div><div class="lbl">XP</div></div>
        <div class="stat"><div class="num">Lv 2</div><div class="lbl">Level</div></div>
        <div class="stat"><div class="num">5</div><div class="lbl">Streak</div></div>
      </div>
    </main>
  </div>
</body>
</html>`,
    starterCSS: `* { box-sizing: border-box; margin: 0; }
body { font-family: 'Montserrat', sans-serif; }
.layout { display: grid; grid-template-columns: 200px 1fr; min-height: 100vh; }
.sidebar { background: #6E0B10; color: #fff; padding: 20px; }
.sidebar h2 { color: #FFC20E; font-size: 1rem; margin-bottom: 12px; }
.sidebar a { color: #F3DDD8; display: block; padding: 8px 0; text-decoration: none; }
.main { padding: 24px; background: #FDF3E1; }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; margin-top: 20px; }
.stat { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; }
.stat .num { font-size: 1.8rem; font-weight: 800; color: #C62828; }
.stat .lbl { color: #6B7280; font-size: .82rem; }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 15 ---------- */
CQ_DAY({
  hari: 15,
  judul: 'Typography & Spacing',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Tipografi yang nyaman dibaca dan sistem spacing yang konsisten — rahasia desain yang terlihat "mahal".',
  teori: `
## Tipografi = 90% desain web

Orang membaca web, bukan melihatnya. Tipografi yang baik membuat konten mudah dicerna.

### Properti font penting

\`\`\`css
body {
  font-family: 'Montserrat', system-ui, sans-serif;
  font-size: 16px;          /* ukuran dasar */
  line-height: 1.6;         /* JARAK BARIS — sangat penting! */
  color: #1F2937;
}
\`\`\`

**line-height** adalah pengubah terbesar keterbacaan. Aturan: teks body 1.5–1.7, heading 1.1–1.3.

### Skala font (type scale)

Jangan pakai ukuran acak (13px, 17px, 23px). Pakai skala konsisten:

\`\`\`css
h1 { font-size: 2rem; }    /* 32px */
h2 { font-size: 1.5rem; }  /* 24px */
h3 { font-size: 1.25rem; } /* 20px */
p  { font-size: 1rem; }    /* 16px */
small { font-size: .875rem; } /* 14px */
\`\`\`

\`rem\` relatif ke font-size root — kalau user zoom atau ganti font size browser, semuanya menyesuaikan.

### Font weight

\`\`\`css
font-weight: 400;  /* normal */
font-weight: 600;  /* semi-bold — subjudul */
font-weight: 800;  /* bold — judul & CTA */
\`\`\`

### Sistem spacing (8pt grid)

Semua jarak kelipatan 4 atau 8px — terlihat rapi tanpa disadari:

\`\`\`css
:root {
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 40px;
  --space-2xl: 64px;
}
\`\`\`

### max-width untuk keterbacaan

Teks panjang jangan selebar layar — maksimal ~65–75 karakter per baris:

\`\`\`css
.prose { max-width: 68ch; margin: 0 auto; }
\`\`\`

> **Praktik baik:** body line-height & font-size dulu, baru styling komponen. Tipografi yang konsisten membuat desain langsung terlihat profesional.
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `:root {
  --space-xs: 4px; --space-sm: 8px; --space-md: 16px;
  --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px;
}

body {
  font-family: 'Montserrat', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.65;
  color: #1F2937;
  background: #FDF3E1;
}

h1 { font-size: 2rem; line-height: 1.2; font-weight: 800; color: #6E0B10; }
h2 { font-size: 1.4rem; line-height: 1.3; font-weight: 700; margin-top: var(--space-xl); }
p  { margin-bottom: var(--space-md); }
small, .hint { font-size: .85rem; color: #6B7280; }

.article { max-width: 68ch; margin: 0 auto; padding: var(--space-xl) var(--space-md); }`,
      penjelasan: 'Foundation tipografi + sistem spacing berbasis variabel CSS. Perhatikan line-height 1.65 untuk body.'
    },
    {
      bahasa: 'css',
      kode: `/* Ukuran font dengan clamp: responsif otomatis */
h1 {
  font-size: clamp(1.6rem, 4vw, 2.6rem);
}
/* artinya: minimal 1.6rem, ideal 4vw, maksimal 2.6rem */

/* letter-spacing untuk judul pixel/kapital */
.brand { letter-spacing: .12em; text-transform: uppercase; }

/* text-wrap: balance untuk heading rapi */
h2 { text-wrap: balance; }`,
      penjelasan: 'clamp() membuat ukuran font fluid — besar di desktop, pas di HP, tanpa media query.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Terapkan skala font: h1 2rem, h2 1.4rem, body 1rem, small .85rem
2. line-height body 1.65, heading 1.2
3. Buat artikel dengan max-width 68ch — bandingkan dengan selebar layar
4. Definisikan variabel spacing :root dan pakai untuk padding section
5. Coba clamp() untuk ukuran h1

**Target:** halaman teks yang nyaman dibaca di HP maupun desktop.`,
  tantangan: 'Buat "drop cap" — huruf pertama paragraf besar 3 baris (float: left + font-size besar + line-height 1). Klasik tapi keren!',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami pentingnya line-height',
    'Buat skala font konsisten dengan rem',
    'Terapkan max-width 68ch untuk teks',
    'Tulis satu catatan: kenapa px untuk font itu buruk',
  ],
  referensi: [
    { judul: 'MDN — CSS Fonts', url: 'https://developer.mozilla.org/id/docs/Learn/CSS/Styling_text' },
    { judul: 'Type Scale (referensi)', url: 'https://typescale.com/' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Tipografi</title></head>
<body>
  <article class="article">
    <h1>Petualangan Code Quest</h1>
    <p class="hint">Tipografi yang baik adalah 90% dari desain yang terlihat profesional.</p>
    <h2>Mengapa line-height penting?</h2>
    <p>Teks dengan line-height terlalu rapat membuat mata cepat lelah. Terlalu renggang membuat mata kesulitan melompat ke baris berikutnya. Angka ajaib untuk body text adalah 1.5 sampai 1.7 kali ukuran font.</p>
    <h2>Sistem spacing</h2>
    <p>Semua jarak padding dan margin sebaiknya kelipatan 4 atau 8 piksel. Ini menciptakan ritme visual yang konsisten tanpa disadari pengunjung.</p>
    <small>© 2026 — Code Quest</small>
  </article>
</body>
</html>`,
    starterCSS: `:root {
  --space-md: 16px; --space-lg: 24px; --space-xl: 40px;
}
body {
  font-family: 'Montserrat', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: #1F2937;
  background: #FDF3E1;
}
.article { max-width: 68ch; margin: 0 auto; padding: var(--space-xl) var(--space-md); }
h1 { font-size: 2rem; line-height: 1.2; color: #6E0B10; }
h2 { font-size: 1.4rem; margin-top: var(--space-xl); }
p { margin-bottom: var(--space-md); }
.hint { color: #6B7280; font-size: .9rem; }
small { color: #6B7280; }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 16 ---------- */
CQ_DAY({
  hari: 16,
  judul: 'Positioning',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'position: static/relative/absolute/fixed/sticky — mengeluarkan elemen dari alur normal layout.',
  teori: `
## Position = mengeluarkan elemen dari "alur"

Secara default semua elemen \`position: static\` — mengalir normal seperti dokumen. Properti position memberi kontrol penuh:

| Value | Perilaku |
|-------|----------|
| \`static\` | default, tidak bisa di-offset |
| \`relative\` | normal, TAPI bisa digeser top/left/right/bottom |
| \`absolute\` | keluar dari alur, posisi relatif ke parent \`position: relative\` terdekat |
| \`fixed\` | menempel di viewport (navbar, tombol chat) |
| \`sticky\` | normal sampai scroll, lalu "nempel" |

### Pola paling penting

**Navbar fixed:**

\`\`\`css
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  background: #6E0B10;
}
body { padding-top: 70px; }  /* kasih ruang agar tidak ketutup */
\`\`\`

**Badge di pojok kartu:**

\`\`\`css
.kartu { position: relative; }
.badge {
  position: absolute;
  top: 12px; right: 12px;
}
\`\`\`

**Elemen nempel saat scroll (sticky):**

\`\`\`css
.sidebar {
  position: sticky;
  top: 80px;   /* nempel 80px dari atas */
  align-self: start;
}
\`\`\`

### z-index: siapa di atas?

Elemen yang overlap perlu \`z-index\` — angka lebih besar di atas. Hanya bekerja pada elemen positioned (bukan static).

\`\`\`css
.modal { position: fixed; z-index: 200; }
.navbar { position: fixed; z-index: 100; }
.tooltip { position: absolute; z-index: 50; }
\`\`\`

> **Aturan emas absolute:** parent HARUS \`position: relative\` (atau absolute/fixed), kalau tidak posisi absolutnya relatif ke halaman — sering jadi bug!
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  background: #6E0B10;
  color: #fff;
  padding: 16px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
body { padding-top: 72px; } /* ruang untuk navbar fixed */

.kartu {
  position: relative;
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  border: 2px solid #E7E0D2;
}
.badge-baru {
  position: absolute;
  top: -10px; right: 16px;
  background: #FFC20E;
  color: #3A0A0C;
  font-weight: 800;
  font-size: .75rem;
  padding: 4px 10px;
  border-radius: 999px;
  border: 2px solid #3B0A0D;
}

.sidebar {
  position: sticky;
  top: 88px;
}`,
      penjelasan: 'Tiga pola sekaligus: navbar fixed, badge absolute di kartu, sidebar sticky.'
    },
    {
      bahasa: 'html',
      kode: `<div class="kartu">
  <span class="badge-baru">BARU!</span>
  <h3>Dunia 3: JavaScript</h3>
  <p>Hari 26-37 · 12 hari petualangan</p>
</div>

<nav class="navbar">
  <span>CODE QUEST</span>
  <span>Dashboard · Roadmap · Catatan</span>
</nav>`,
      penjelasan: 'Badge "BARU!" muncul di pojok kartu berkat position: absolute + parent relative.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Navbar fixed di atas dengan z-index, body diberi padding-top
2. Kartu dengan badge absolute di pojok kanan-atas ("PROYEK" / "BARU")
3. Sidebar sticky yang nempel saat halaman di-scroll (butuh layout grid/flex tinggi)
4. Satu elemen dengan position: relative + top: -5px (geser halus)
5. Tooltip sederhana: span hidden → tampil saat hover parent (position absolute)

**Target:** navbar menempel, badge di tempat yang tepat, sidebar mengikuti scroll.`,
  tantangan: 'Buat "back to top" button fixed di pojok kanan-bawah yang muncul hanya setelah scroll (butuh sedikit JS nanti — untuk sekarang buat selalu tampil).',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami static vs relative vs absolute vs fixed vs sticky',
    'Buat navbar fixed + padding-top body',
    'Buat badge absolute di kartu',
    'Tulis satu catatan: kenapa parent perlu position: relative',
  ],
  referensi: [
    { judul: 'MDN — position', url: 'https://developer.mozilla.org/id/docs/Web/CSS/position' },
    { judul: 'MDN — z-index', url: 'https://developer.mozilla.org/id/docs/Web/CSS/z-index' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Positioning</title></head>
<body>
  <nav class="navbar"><span class="logo">⚔ CODE QUEST</span><span>Dashboard · Roadmap</span></nav>
  <main class="konten">
    <div class="kartu">
      <span class="badge">PROYEK</span>
      <h3>Dunia 2: CSS</h3>
      <p>Latihan positioning: navbar fixed, badge absolute, sidebar sticky.</p>
    </div>
    <div class="kartu"><h3>Kartu biasa</h3><p>Isi konten...</p></div>
    <div class="kartu"><h3>Kartu biasa 2</h3><p>Scroll ke bawah — sidebar tetap nempel!</p></div>
    <div style="height:400px;background:#E7E0D2;border-radius:10px;margin-top:20px;display:grid;place-items:center;color:#6B7280">Area scroll ↓</div>
  </main>
  <aside class="sidebar"><b>Sidebar</b><p>position: sticky — coba scroll!</p></aside>
</body>
</html>`,
    starterCSS: `* { box-sizing: border-box; margin: 0; }
body { font-family: 'Montserrat', sans-serif; background: #FDF3E1; }
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  background: #6E0B10; color: #fff; padding: 14px 24px;
  display: flex; justify-content: space-between; align-items: center;
}
body { padding-top: 70px; }
.konten { display: grid; grid-template-columns: 1fr 180px; gap: 20px; padding: 24px; max-width: 900px; margin: 0 auto; }
.kartu { position: relative; background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 18px; }
.badge { position: absolute; top: -10px; right: 14px; background: #FFC20E; color: #3A0A0C; font-weight: 800; font-size: .72rem; padding: 4px 10px; border-radius: 999px; border: 2px solid #3B0A0D; }
.sidebar { position: sticky; top: 88px; background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 14px; height: fit-content; }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 17 ---------- */
CQ_DAY({
  hari: 17,
  judul: 'Responsive Design',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Prinsip mobile-first: website yang nyaman di HP dulu, lalu membesar ke desktop.',
  teori: `
## Responsive = menyesuaikan diri ke semua layar

Lebih dari 60% pengguna web ada di HP. Website yang hanya bagus di desktop = pengunjung kabur.

### Prinsip mobile-first

Tulis CSS untuk layar KECIL dulu, lalu tambahkan style untuk layar lebih besar. Ini memaksa kamu memprioritaskan konten penting.

### Satuan relatif (bukan px kaku)

- \`%\` — persen dari parent
- \`vw\` / \`vh\` — persen viewport width/height
- \`em\` / \`rem\` — relatif ke font
- \`clamp(min, ideal, max)\` — fluid sizing
- \`minmax()\` di grid — kolom fleksibel

### Layout yang responsif tanpa media query

**Flex-wrap:**

\`\`\`css
.row { display: flex; flex-wrap: wrap; gap: 16px; }
.item { flex: 1 1 220px; }  /* basis 220px, tumbuh/menyusut */
\`\`\`

**Grid auto-fit:**

\`\`\`css
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
\`\`\`

**clamp untuk font:**

\`\`\`css
h1 { font-size: clamp(1.5rem, 5vw, 2.5rem); }
\`\`\`

**max-width + padding:**

\`\`\`css
.container { width: min(1100px, 92%); margin: 0 auto; }
\`\`\`

### Gambar responsif

\`\`\`css
img { max-width: 100%; height: auto; }
\`\`\`

### Breakpoint umum

- **Mobile:** < 640px
- **Tablet:** 640–1024px
- **Desktop:** > 1024px

> **Praktik baik:** uji dengan DevTools device toolbar (F12 → ikon HP). Coba lebar 360px — kalau teks tidak overflow dan tombol mudah ditekan, kamu di jalur yang benar.
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `/* Mobile-first: style dasar untuk HP */
.container { width: min(1100px, 92%); margin: 0 auto; }

.hero {
  padding: 40px 0;
  text-align: center;
}
.hero h1 { font-size: clamp(1.6rem, 6vw, 2.6rem); }

.cards {
  display: grid;
  grid-template-columns: 1fr;      /* 1 kolom di HP */
  gap: 16px;
  padding: 24px 0;
}
.card { background: #fff; border-radius: 12px; padding: 18px; }

/* Tablet & up */
@media (min-width: 640px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop */
@media (min-width: 1024px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
  .hero { padding: 80px 0; }
}`,
      penjelasan: 'Mobile-first: grid 1 kolom default, naik ke 2 kolom di 640px, 3 kolom di 1024px. clamp() untuk font fluid.'
    },
    {
      bahasa: 'css',
      kode: `/* Tanpa media query sama sekali! */
.cards-auto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

.flex-auto {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.flex-auto > * { flex: 1 1 240px; }

img, video { max-width: 100%; height: auto; }`,
      penjelasan: 'Pola auto-fit + minmax dan flex-wrap menghasilkan layout responsif tanpa satu pun media query.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Ubah halaman Kartu Profil dari Hari 11 menjadi responsif
2. Grid kartu: 1 kolom di HP → 2 kolom di ≥640px → 3 kolom di ≥1024px
3. Ganti semua width px dengan %, clamp(), atau minmax
4. Pastikan gambar tidak overflow (max-width: 100%)
5. Test dengan DevTools device toolbar di 360px, 768px, 1440px

**Target:** halaman yang nyaman dibaca di ketiga ukuran tanpa horizontal scroll.`,
  tantangan: 'Coba ubah satu layout menjadi auto-fit minmax tanpa media query sama sekali — bandingkan hasilnya!',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami mobile-first vs desktop-first',
    'Ubah layout ke unit relatif (%, clamp, minmax)',
    'Test di 3 ukuran layar via DevTools',
    'Tulis satu catatan: kapan media query tetap diperlukan',
  ],
  referensi: [
    { judul: 'MDN — Responsive design', url: 'https://developer.mozilla.org/id/docs/Learn/CSS/CSS_layout/Responsive_Design' },
    { judul: 'web.dev — Responsive design', url: 'https://web.dev/learn/design' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Responsif</title></head>
<body>
  <div class="container">
    <section class="hero">
      <h1>Belajar Coding dari HP</h1>
      <p>Layout ini menyesuaikan diri ke layarmu.</p>
      <button class="btn">Mulai</button>
    </section>
    <div class="cards">
      <div class="card"><h3>Kartu 1</h3><p>Konten...</p></div>
      <div class="card"><h3>Kartu 2</h3><p>Konten...</p></div>
      <div class="card"><h3>Kartu 3</h3><p>Konten...</p></div>
      <div class="card"><h3>Kartu 4</h3><p>Konten...</p></div>
      <div class="card"><h3>Kartu 5</h3><p>Konten...</p></div>
      <div class="card"><h3>Kartu 6</h3><p>Konten...</p></div>
    </div>
  </div>
</body>
</html>`,
    starterCSS: `.container { width: min(1000px, 92%); margin: 0 auto; }
.hero { text-align: center; padding: 48px 0; }
.hero h1 { font-size: clamp(1.5rem, 5vw, 2.4rem); color: #6E0B10; }
.hero p { color: #6B7280; margin: 12px 0 24px; }
.btn { background: #C62828; color: #fff; border: none; padding: 12px 28px; border-radius: 10px; font-weight: 800; cursor: pointer; }
.cards { display: grid; grid-template-columns: 1fr; gap: 16px; padding-bottom: 40px; }
.card { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 18px; }
@media (min-width: 640px) { .cards { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .cards { grid-template-columns: repeat(3, 1fr); } }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 18 ---------- */
CQ_DAY({
  hari: 18,
  judul: 'Media Queries',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Mengubah style berdasarkan kondisi: ukuran layar, orientasi, preferensi user.',
  teori: `
## Media query = "kalau kondisi X, maka style Y"

\`\`\`css
@media (min-width: 768px) {
  /* style untuk layar ≥768px */
}

@media (max-width: 767px) {
  /* style untuk layar <768px */
}
\`\`\`

### Fitur yang bisa dicek

| Fitur | Contoh |
|-------|--------|
| Lebar | \`(min-width: 768px)\` / \`(max-width: 767px)\` |
| Tinggi | \`(min-height: 500px)\` |
| Orientasi | \`(orientation: portrait)\` / \`(orientation: landscape)\` |
| Preferensi | \`(prefers-color-scheme: dark)\` |
| Gerak | \`(prefers-reduced-motion: reduce)\` |
| Hover | \`(hover: hover)\` — device dengan mouse |

### Pola mobile-first dengan media query

\`\`\`css
/* Default: mobile */
.nav { display: none; }         /* menu tersembunyi di HP */
.burger { display: block; }

/* Tablet ke atas */
@media (min-width: 768px) {
  .nav { display: flex; }
  .burger { display: none; }
}
\`\`\`

### Dark mode otomatis!

\`\`\`css
:root { --bg: #FDF3E1; --text: #1F2937; }

@media (prefers-color-scheme: dark) {
  :root { --bg: #22161A; --text: #F1E9DC; }
}
body { background: var(--bg); color: var(--text); }
\`\`\`

### Respect user preferences

\`\`\`css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
\`\`\`

> **Praktik baik:** tulis style mobile DULU sebagai default, media query \`min-width\` untuk layar lebih besar. Lebih sedikit kode, lebih maintainable.
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `/* Navbar: burger di HP, menu penuh di desktop */
.burger { display: block; }
.nav-links { display: none; flex-direction: column; }

@media (min-width: 768px) {
  .burger { display: none; }
  .nav-links { display: flex; flex-direction: row; gap: 20px; }
}

/* Grid berubah kolom */
.gallery { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
@media (min-width: 1024px) {
  .gallery { grid-template-columns: repeat(4, 1fr); }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  body { background: #22161A; color: #F1E9DC; }
  .card { background: #2A1D21; border-color: #3D2B2F; }
}

/* Hormati prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}`,
      penjelasan: 'Tiga pola media query: navbar responsif, grid kolom, dark mode otomatis, dan aksesibilitas gerak.'
    },
    {
      bahasa: 'html',
      kode: `<header class="navbar">
  <button class="burger">☰</button>
  <nav class="nav-links">
    <a href="#">Beranda</a><a href="#">Roadmap</a><a href="#">Catatan</a>
  </nav>
</header>`,
      penjelasan: 'Burger button tampil di HP; nav-links tersembunyi sampai layar ≥768px.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Navbar dengan burger menu: tersembunyi di ≥768px, tampil di HP
2. Grid galeri: 2 kolom mobile → 4 kolom desktop (min-width: 1024px)
3. Dark mode: definisikan variabel warna dan @media prefers-color-scheme
4. Tambahkan prefers-reduced-motion untuk mematikan animasi
5. Test orientasi: (orientation: portrait) untuk styling khusus HP portrait

**Target:** halaman yang beradaptasi ke tema sistem dan ukuran layar.`,
  tantangan: 'Buat "print stylesheet" dengan @media print — sembunyikan navbar & tombol saat halaman di-print.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami min-width vs max-width',
    'Buat navbar burger responsif',
    'Implementasi dark mode via media query',
    'Tulis satu catatan: prefers-* queries untuk aksesibilitas',
  ],
  referensi: [
    { judul: 'MDN — Media queries', url: 'https://developer.mozilla.org/id/docs/Web/CSS/CSS_media_queries' },
    { judul: 'MDN — prefers-color-scheme', url: 'https://developer.mozilla.org/id/docs/Web/CSS/@media/prefers-color-scheme' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Media Query</title></head>
<body>
  <header class="navbar">
    <span class="logo">⚔ GAME</span>
    <button class="burger">☰</button>
    <nav class="nav-links"><a href="#">Level</a><a href="#">Inventori</a><a href="#">Peta</a></nav>
  </header>
  <main class="gallery">
    <div class="card">🗡️</div><div class="card">🛡️</div><div class="card">❤️</div>
    <div class="card">⚔️</div><div class="card">🏆</div><div class="card">👑</div>
    <div class="card">🗝️</div><div class="card">📜</div>
  </main>
</body>
</html>`,
    starterCSS: `* { box-sizing: border-box; margin: 0; }
body { font-family: 'Montserrat', sans-serif; background: #FDF3E1; }
:root { --bg: #FDF3E1; --card: #fff; --border: #E7E0D2; --text: #1F2937; }
@media (prefers-color-scheme: dark) {
  :root { --bg: #22161A; --card: #2A1D21; --border: #3D2B2F; --text: #F1E9DC; }
}
body { background: var(--bg); color: var(--text); }
.navbar { display: flex; justify-content: space-between; align-items: center; background: #6E0B10; color: #fff; padding: 14px 24px; }
.navbar .burger { display: block; background: none; border: none; color: #fff; font-size: 1.4rem; }
.nav-links { display: none; gap: 20px; }
.nav-links a { color: #F3DDD8; text-decoration: none; }
@media (min-width: 768px) {
  .navbar .burger { display: none; }
  .nav-links { display: flex; }
}
.gallery { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; padding: 24px; max-width: 800px; margin: 0 auto; }
.card { background: var(--card); border: 2px solid var(--border); border-radius: 12px; aspect-ratio: 1; display: grid; place-items: center; font-size: 2rem; }
@media (min-width: 1024px) { .gallery { grid-template-columns: repeat(4, 1fr); } }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 19 ---------- */
CQ_DAY({
  hari: 19,
  judul: 'Animations & Keyframes',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Animasi CSS dengan @keyframes: gerakan kustom, transform, dan timing function.',
  teori: `
## Animasi = memberi nyawa pada halaman

CSS bisa menganimasikan perubahan properti — hover, loading, muncul-muncul, semuanya.

### Dua cara: transition vs animation

- **transition** — perubahan antar state (hover, focus) — halus & sederhana
- **animation + @keyframes** — animasi kustom multi-tahap, bisa loop

### @keyframes: definisi gerakan

\`\`\`css
@keyframes melayang {
  0%   { transform: translateY(0); opacity: 0; }
  20%  { opacity: 1; }
  100% { transform: translateY(-40px); opacity: 0; }
}
\`\`\`

### Properti animation

\`\`\`css
.koin {
  animation: melayang 3s ease-in-out infinite;
}
/* name · duration · timing · iteration */
\`\`\`

### transform: gerakan tanpa layout shift

Selalu animasikan \`transform\` dan \`opacity\` — properti ini GPU-accelerated, tidak memicu reflow:

\`\`\`css
.kartu:hover {
  transform: translateY(-4px) scale(1.02);
}
\`\`\`

JANGAN animasikan width/height/top/left — mahal dan patah-patah.

### Contoh animasi game

\`\`\`css
@keyframes kedip {
  0%, 100% { opacity: 1; }
  50% { opacity: .3; }
}
.cursor-blink { animation: kedip 1s steps(2) infinite; }

@keyframes pop {
  0% { transform: scale(.5); }
  70% { transform: scale(1.15); }
  100% { transform: scale(1); }
}
.level-up { animation: pop .5s cubic-bezier(.2, 1.6, .4, 1); }
\`\`\`

### Timing function

- \`ease\` — default, halus
- \`linear\` — konstan
- \`ease-in-out\` — lambat-cepat-lambat
- \`cubic-bezier(.2,1.6,.4,1)\` — "bounce" ala game!
- \`steps(2)\` — putus-putus ala pixel

> **Praktik baik:** hormati user! \`@media (prefers-reduced-motion: reduce)\` untuk mematikan animasi jika diminta.
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `/* Koin melayang + kedip + pop — tiga animasi game */
@keyframes coin-rise {
  0%   { transform: translateY(0) rotate(0); opacity: 0; }
  15%  { opacity: 1; }
  100% { transform: translateY(-120px) rotate(30deg); opacity: 0; }
}
.coin {
  position: absolute;
  animation: coin-rise 4s linear infinite;
}

@keyframes blink {
  0%, 60% { opacity: 1; }
  61%, 100% { opacity: 0; }
}
.press-start { animation: blink 1.1s steps(1) infinite; }

@keyframes pop-in {
  0% { transform: scale(.3); opacity: 0; }
  70% { transform: scale(1.1); }
  100% { transform: scale(1); opacity: 1; }
}
.badge-new { animation: pop-in .4s cubic-bezier(.2, 1.6, .4, 1); }

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; }
}`,
      penjelasan: 'Tiga animasi khas game: koin naik, teks berkedip, badge pop — plus respect reduced-motion.'
    },
    {
      bahasa: 'html',
      kode: `<div class="hero">
  <div class="coin" style="left:10%; animation-delay:0s">🪙</div>
  <div class="coin" style="left:30%; animation-delay:1.5s">🪙</div>
  <div class="coin" style="left:55%; animation-delay:3s">🪙</div>
  <h1>CODE QUEST</h1>
  <p class="press-start">▶ PRESS START ◀</p>
  <span class="badge-new">BARU!</span>
</div>`,
      penjelasan: 'Koin dengan animation-delay berbeda biar tidak serempak — kesan hujan koin!'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Animasi koin melayang di hero (3 koin, delay berbeda)
2. Text "PRESS START" berkedip dengan steps()
3. Badge "BARU" pop-in saat halaman load
4. Kartu hover: translateY + scale halus
5. Skeleton loading: bar abu berkedip (opacity animation)

**Target:** halaman terasa hidup — minimal 3 animasi berbeda yang semuanya transform/opacity.`,
  tantangan: 'Buat animasi "typing" — teks muncul karakter per karakter (butuh JS nanti; untuk sekarang coba @keyframes width + steps()).',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami @keyframes vs transition',
    'Buat animasi koin melayang',
    'Buat animasi blink steps()',
    'Tulis satu catatan: kenapa animasikan transform bukan width',
  ],
  referensi: [
    { judul: 'MDN — CSS Animations', url: 'https://developer.mozilla.org/id/docs/Web/CSS/CSS_animations' },
    { judul: 'MDN — @keyframes', url: 'https://developer.mozilla.org/id/docs/Web/CSS/@keyframes' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Animasi</title></head>
<body>
  <div class="arena">
    <div class="coin c1">🪙</div>
    <div class="coin c2">⭐</div>
    <div class="coin c3">💛</div>
    <h1>CODE QUEST</h1>
    <p class="blink-text">▶ PRESS START ◀</p>
    <div class="badge-pop">LEVEL UP!</div>
    <div class="kartu-hover">Arahkan mouse ke sini</div>
  </div>
</body>
</html>`,
    starterCSS: `.arena {
  position: relative; min-height: 300px; background: #6E0B10;
  border-radius: 16px; overflow: hidden; display: grid; place-items: center;
  color: #fff; font-family: 'Montserrat', sans-serif; margin: 20px;
}
@keyframes rise {
  0% { transform: translateY(0); opacity: 0; }
  15% { opacity: 1; }
  100% { transform: translateY(-140px) rotate(20deg); opacity: 0; }
}
.coin { position: absolute; font-size: 1.6rem; animation: rise 4s linear infinite; bottom: 10px; }
.c1 { left: 15%; animation-delay: 0s; }
.c2 { left: 40%; animation-delay: 1.3s; }
.c3 { left: 65%; animation-delay: 2.6s; }
@keyframes blink { 0%,60% {opacity:1} 61%,100% {opacity:0} }
.blink-text { font-family: monospace; animation: blink 1.1s steps(1) infinite; color: #FFC20E; }
@keyframes pop { 0% {transform:scale(.3);opacity:0} 70% {transform:scale(1.1)} 100% {transform:scale(1);opacity:1} }
.badge-pop { position: absolute; top: 16px; right: 16px; background: #FFC20E; color: #3A0A0C; font-weight: 800; padding: 8px 14px; border-radius: 8px; animation: pop .5s cubic-bezier(.2,1.6,.4,1) 1s both; }
.kartu-hover { margin-top: 60px; padding: 16px 28px; background: rgba(255,255,255,.1); border: 2px solid rgba(255,255,255,.3); border-radius: 10px; transition: transform .2s, background .2s; cursor: pointer; }
.kartu-hover:hover { transform: translateY(-4px) scale(1.03); background: rgba(255,255,255,.18); }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 20 ---------- */
CQ_DAY({
  hari: 20,
  judul: 'Transitions',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Transisi halus antar state: hover, focus, perubahan warna — detail kecil yang membuat UI terasa premium.',
  teori: `
## Transition = animasi saat properti BERUBAH

Bedanya dengan @keyframes: transition tidak butuh definisi gerakan — CSS otomatis menganimasikan perubahan properti apa pun.

### Properti transition

\`\`\`css
.tombol {
  background: #C62828;
  transition: background .2s ease, transform .15s ease;
}
.tombol:hover {
  background: #A31616;
  transform: translateY(-2px);
}
.tombol:active {
  transform: translateY(1px);  /* efek "tenggelam" */
}
\`\`\`

### transition-property

Bisa spesifik atau \`all\`:

\`\`\`css
.kartu {
  transition: all .25s ease;  /* semua properti transisi */
}
/* atau spesifik */
.gambar {
  transition: opacity .3s, transform .3s;
}
\`\`\`

### Timing function & delay

\`\`\`css
transition: transform .3s cubic-bezier(.2, 1.6, .4, 1);  /* bounce */
transition: opacity .4s ease .1s;   /* delay 0.1s dulu */
\`\`\`

### Pola transition paling sering

| Situasi | Properti |
|---------|----------|
| Hover kartu | transform + box-shadow |
| Tombol | background + transform |
| Link | color + text-decoration |
| Input focus | border-color + box-shadow |
| Muncul/hilang | opacity + transform |
| Accordion | max-height (hati-hati!) |

### Trik "tombol arcade"

\`\`\`css
.btn {
  transition: transform .08s, box-shadow .08s;
}
.btn:active {
  transform: translate(3px, 3px);
  box-shadow: 0 0 0;
}
\`\`\`

> **Praktik baik:** durasi transition idealnya 150–300ms. Lebih lambat terasa lambat, lebih cepat terasa patah. Dan SELALU sertakan \`prefers-reduced-motion\`.
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `.btn {
  display: inline-block;
  background: #C62828;
  color: #fff;
  font-weight: 800;
  padding: 12px 24px;
  border-radius: 10px;
  border: 3px solid #3B0A0D;
  box-shadow: 3px 3px 0 rgba(62,8,10,.85);
  text-decoration: none;
  cursor: pointer;
  transition: transform .08s, box-shadow .08s, background .15s;
}
.btn:hover { background: #A31616; transform: translateY(-2px); }
.btn:active { transform: translate(3px, 3px); box-shadow: 0 0 0; }

.input {
  padding: 12px 14px;
  border: 2px solid #E7E0D2;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color .2s, box-shadow .2s;
}
.input:focus {
  outline: none;
  border-color: #C62828;
  box-shadow: 0 0 0 3px rgba(198,40,40,.2);
}

.kartu {
  transition: transform .25s ease, box-shadow .25s ease;
}
.kartu:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(110,11,16,.15);
}`,
      penjelasan: 'Tiga pola transition: tombol arcade, input focus ring, dan kartu hover lift.'
    },
    {
      bahasa: 'css',
      kode: `/* Accordion dengan max-height transition */
.faq-a {
  max-height: 0;
  overflow: hidden;
  transition: max-height .3s ease;
}
.faq-item.open .faq-a {
  max-height: 300px;  /* harus lebih besar dari konten asli */
}

/* Fade-in saat muncul */
.fade-in {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity .5s ease, transform .5s ease;
}
.fade-in.visible {
  opacity: 1;
  transform: none;
}`,
      penjelasan: 'Accordion pakai max-height (bukan height:auto yang tidak bisa di-transition). Fade-in butuh class .visible dari JS.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Tombol arcade: border tebal + shadow keras + efek tenggelam saat :active
2. Input dengan focus ring (border merah + box-shadow)
3. Kartu hover: translateY + shadow lembut
4. Link nav: warna berubah halus + underline muncul
5. Accordion FAQ sederhana (details/summary atau max-height trick)

**Target:** semua interaksi punya feedback visual yang halus — tidak ada yang "teleport".`,
  tantangan: 'Buat "card flip" — kartu yang terbalik saat diklik (rotateY 180deg, dua sisi front/back). Ini transition + perspective!',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami kapan transition vs animation',
    'Buat tombol arcade dengan :active',
    'Buat input focus ring',
    'Tulis satu catatan: kenapa durasi 150-300ms ideal',
  ],
  referensi: [
    { judul: 'MDN — Transitions', url: 'https://developer.mozilla.org/id/docs/Web/CSS/CSS_transitions' },
    { judul: 'CSS Transition Guide', url: 'https://web.dev/articles/css-transitions' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Transition</title></head>
<body>
  <div class="container">
    <h2>Tombol Arcade</h2>
    <button class="btn">MAIN!</button>
    <h2>Input Focus</h2>
    <input class="input" placeholder="Ketik di sini...">
    <h2>Kartu Hover</h2>
    <div class="cards">
      <div class="kartu"><h3>Dunia 1</h3><p>HTML — selesai ✓</p></div>
      <div class="kartu"><h3>Dunia 2</h3><p>CSS — hari ini!</p></div>
      <div class="kartu"><h3>Dunia 3</h3><p>JavaScript — segera</p></div>
    </div>
  </div>
</body>
</html>`,
    starterCSS: `body { font-family: 'Montserrat', sans-serif; background: #FDF3E1; margin: 0; }
.container { max-width: 700px; margin: 0 auto; padding: 32px 20px; }
h2 { color: #6E0B10; margin-top: 32px; }
.btn {
  background: #C62828; color: #fff; font-weight: 800; font-size: 1rem;
  padding: 14px 32px; border-radius: 12px; border: 3px solid #3B0A0D;
  box-shadow: 4px 4px 0 rgba(62,8,10,.85); cursor: pointer;
  transition: transform .08s, box-shadow .08s, background .15s;
}
.btn:hover { background: #A31616; transform: translateY(-2px); }
.btn:active { transform: translate(4px,4px); box-shadow: 0 0 0; }
.input {
  width: 100%; padding: 12px 14px; font-size: 1rem;
  border: 2px solid #E7E0D2; border-radius: 10px; background: #fff;
  transition: border-color .2s, box-shadow .2s;
}
.input:focus { outline: none; border-color: #C62828; box-shadow: 0 0 0 3px rgba(198,40,40,.2); }
.cards { display: flex; gap: 14px; flex-wrap: wrap; }
.kartu {
  flex: 1 1 150px; background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px;
  transition: transform .25s ease, box-shadow .25s ease;
}
.kartu:hover { transform: translateY(-5px); box-shadow: 0 12px 28px rgba(110,11,16,.15); }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 21 ---------- */
CQ_DAY({
  hari: 21,
  judul: 'Pseudo-classes & Pseudo-elements',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: ':hover, :focus, :nth-child, ::before, ::after — styling yang pintar tanpa JavaScript.',
  teori: `
## Pseudo = styling berdasarkan STATE atau BAGIAN elemen

### Pseudo-classes (state elemen)

\`\`\`css
a:hover { }        /* saat mouse di atas */
a:focus { }        /* saat keyboard focus */
input:checked + label { }  /* checkbox tercentang */
li:nth-child(odd) { }      /* item ganjil */
li:first-child { }         /* anak pertama */
li:last-child { }          /* anak terakhir */
p::first-letter { }        /* huruf pertama */
\`\`\`

### Pseudo-classes paling berguna

\`\`\`css
/* Link states */
a:link { color: #C62828; }
a:visited { color: #8B1015; }
a:hover { color: #A31616; text-decoration: underline; }
a:active { color: #6E0B10; }

/* Form states */
input:focus { border-color: #C62828; }
input:invalid { border-color: #E63946; }
button:disabled { opacity: .5; cursor: not-allowed; }

/* Struktur */
.kartu:nth-child(3n) { /* setiap kartu ke-3 */ }
.kartu:first-child { /* kartu pertama */ }
.kartu:last-child { /* kartu terakhir */ }

/* Checkbox hack untuk accordion/toggle */
.toggle:checked ~ .content { display: block; }
\`\`\`

### Pseudo-elements (bagian elemen)

\`\`\`css
::before { content: '→ '; }   /* konten SEBELUM elemen */
::after  { content: ' ✓'; }   /* konten SESUDAH elemen */
::first-letter { font-size: 3em; float: left; }
::selection { background: #FFC20E; }  /* teks terseleksi */
\`\`\`

### Contoh powerful

\`\`\`css
/* Nomor urut otomatis pada list */
ol.custom { counter-reset: step; list-style: none; }
ol.custom li::before {
  counter-increment: step;
  content: counter(step) '. ';
  font-weight: 800;
  color: #C62828;
}

/* Icon sebelum link eksternal */
a[target="_blank"]::after { content: ' ↗'; }
\`\`\`

> **Praktik baik:** pseudo-class untuk STATE, pseudo-element untuk KONTEN tambahan. Keduanya tidak menambah elemen HTML — styling tetap bersih.
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `/* Link dengan semua state */
a {
  color: #C62828;
  text-decoration: none;
  transition: color .2s;
}
a:hover { color: #A31616; text-decoration: underline; }
a:active { color: #6E0B10; }
a[target="_blank"]::after { content: ' ↗'; font-size: .85em; }

/* Checkbox card selection */
.pilih {
  cursor: pointer;
  border: 2px solid #E7E0D2;
  border-radius: 12px;
  padding: 16px;
  transition: border-color .2s, background .2s;
}
.pilih:has(input:checked) {
  border-color: #2EC866;
  background: #E5F9EC;
}
.pilih input { display: none; }

/* Zebra striping tabel */
tr:nth-child(even) { background: #F7F0E4; }
tr:hover { background: #FFF6D6; }

/* Drop cap */
.article p::first-letter {
  font-size: 3.2em;
  float: left;
  line-height: .8;
  padding-right: 8px;
  color: #C62828;
  font-weight: 800;
}`,
      penjelasan: ':has() modern memungkinkan styling parent berdasarkan state anak — sangat powerful untuk card selection.'
    },
    {
      bahasa: 'html',
      kode: `<label class="pilih">
  <input type="checkbox" name="skill" value="html">
  <strong>HTML</strong> — struktur halaman web
</label>
<label class="pilih">
  <input type="checkbox" name="skill" value="css">
  <strong>CSS</strong> — styling & layout
</label>`,
      penjelasan: 'Card checkbox: seluruh label bisa diklik, kartu berubah hijau saat tercentang — tanpa JavaScript!'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Link dengan 4 state: link, visited, hover, active
2. Card checkbox dengan :has(input:checked) — pilih "skill" yang kamu punya
3. Tabel dengan zebra striping + row hover
4. ::before icon panah di setiap item list
5. ::selection warna kuning untuk teks terseleksi

**Target:** styling interaktif tanpa satu baris JavaScript pun.`,
  tantangan: 'Buat "tooltip CSS-only": span tooltip disembunyikan, tampil saat parent hover (position absolute + opacity transition).',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami pseudo-class vs pseudo-element',
    'Buat link states lengkap',
    'Buat card checkbox dengan :has()',
    'Tulis satu catatan: kenapa ::before butuh content',
  ],
  referensi: [
    { judul: 'MDN — Pseudo-classes', url: 'https://developer.mozilla.org/id/docs/Web/CSS/Pseudo-classes' },
    { judul: 'MDN — Pseudo-elements', url: 'https://developer.mozilla.org/id/docs/Web/CSS/Pseudo-elements' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Pseudo</title></head>
<body>
  <div class="container">
    <h2>Pilih skill kamu:</h2>
    <label class="pilih"><input type="checkbox"><strong>HTML</strong> — struktur</label>
    <label class="pilih"><input type="checkbox"><strong>CSS</strong> — styling</label>
    <label class="pilih"><input type="checkbox"><strong>JS</strong> — interaksi</label>
    <h2>Link states</h2>
    <p><a href="#">Link normal</a> · <a href="#visited">Link visited</a> · <a href="#active">Link active</a></p>
    <h2>Tabel</h2>
    <table>
      <tr><th>Hari</th><th>Topik</th></tr>
      <tr><td>11-22</td><td>CSS</td></tr>
      <tr><td>26-37</td><td>JavaScript</td></tr>
      <tr><td>71-83</td><td>React</td></tr>
    </table>
  </div>
</body>
</html>`,
    starterCSS: `body { font-family: 'Montserrat', sans-serif; background: #FDF3E1; margin: 0; }
.container { max-width: 600px; margin: 0 auto; padding: 32px 20px; }
h2 { color: #6E0B10; margin-top: 28px; }
a { color: #C62828; text-decoration: none; }
a:hover { color: #A31616; text-decoration: underline; }
a:active { color: #6E0B10; }
.pilih {
  display: block; cursor: pointer; background: #fff;
  border: 2px solid #E7E0D2; border-radius: 10px;
  padding: 14px 16px; margin-bottom: 10px;
  transition: border-color .2s, background .2s;
}
.pilih:has(input:checked) { border-color: #2EC866; background: #E5F9EC; }
.pilih input { display: none; }
table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 10px; overflow: hidden; }
th, td { padding: 10px 14px; text-align: left; border-bottom: 1px solid #E7E0D2; }
th { background: #6E0B10; color: #fff; }
tr:nth-child(even) { background: #F7F0E4; }
tr:hover { background: #FFF6D6; }
::selection { background: #FFC20E; color: #3A0A0C; }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 22 ---------- */
CQ_DAY({
  hari: 22,
  judul: 'CSS Variables & Theming',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Custom properties untuk tema yang konsisten — ganti seluruh warna situs dari satu tempat.',
  teori: `
## CSS Variables = variabel untuk CSS

Alih-alih menulis \`#C62828\` di 50 tempat, definisikan sekali di \`:root\`:

\`\`\`css
:root {
  --merah: #C62828;
  --merun: #6E0B10;
  --kuning: #FFC20E;
  --krem: #FDF3E1;
  --teks: #1F2937;
  --teks-2: #6B7280;
  --border: #E7E0D2;
  --hijau: #2EC866;
}

.btn {
  background: var(--merah);
  color: #fff;
}
.btn:hover { background: #A31616; }
body { color: var(--teks); background: var(--krem); }
\`\`\`

### Keunggulan variabel

1. **Konsistensi** — satu sumber kebenaran warna
2. **Maintenance** — ganti tema = ganti variabel di \`:root\`
3. **Dinamis** — bisa diubah via JavaScript atau media query
4. **Scoped** — bisa didefinisikan ulang di elemen manapun

### Dark mode dengan variabel

\`\`\`css
:root {
  --bg: #FDF3E1;
  --surface: #FFFFFF;
  --text: #1F2937;
  --border: #E7E0D2;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #22161A;
    --surface: #2A1D21;
    --text: #F1E9DC;
    --border: #3D2B2F;
  }
}

body { background: var(--bg); color: var(--text); }
.card { background: var(--surface); border-color: var(--border); }
\`\`\`

### Toggle tema manual

\`\`\`js
// JavaScript: ganti tema
document.documentElement.setAttribute('data-theme', 'dark');
\`\`\`

\`\`\`css
[data-theme="dark"] {
  --bg: #22161A;
  --surface: #2A1D21;
  --text: #F1E9DC;
}
\`\`\`

### Variabel untuk spacing & sizing

\`\`\`css
:root {
  --radius: 12px;
  --shadow: 4px 4px 0 rgba(62,8,10,.85);
  --font-ui: 'Montserrat', sans-serif;
  --font-pixel: 'Press Start 2P', monospace;
}
.card { border-radius: var(--radius); box-shadow: var(--shadow); }
\`\`\`

> **Praktik baik:** definisikan SEMUA warna, spacing, radius, dan shadow sebagai variabel di :root. Ini membuat redesign tema tinggal edit satu blok — dan inilah cara website ini sendiri dibuat!
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `:root {
  /* Warna */
  --merah: #C62828;
  --merah-hover: #A31616;
  --merun: #6E0B10;
  --merun-deep: #6E0B10;
  --kuning: #FFC20E;
  --hijau: #2EC866;
  --biru: #4DA3FF;

  /* Netral */
  --krem: #FDF3E1;
  --surface: #FFFFFF;
  --text: #1F2937;
  --text-2: #6B7280;
  --border: #E7E0D2;

  /* Ukuran */
  --radius: 12px;
  --radius-sm: 8px;
  --shadow: 4px 4px 0 rgba(62,8,10,.85);
  --space-md: 16px;
  --space-lg: 24px;

  /* Font */
  --font-ui: 'Montserrat', system-ui, sans-serif;
  --font-pixel: 'Press Start 2P', monospace;
}

[data-theme="dark"] {
  --krem: #22161A;
  --surface: #2A1D21;
  --text: #F1E9DC;
  --text-2: #B9AFA4;
  --border: #3D2B2F;
}

body {
  font-family: var(--font-ui);
  background: var(--krem);
  color: var(--text);
}
.card {
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  padding: var(--space-lg);
}
.btn {
  background: var(--merah);
  color: #fff;
  border-radius: var(--radius-sm);
  font-weight: 800;
  padding: 12px 24px;
  border: none;
  cursor: pointer;
}
.btn:hover { background: var(--merah-hover); }`,
      penjelasan: 'Sistem desain lengkap dalam variabel — warna, ukuran, font, shadow. Dark theme tinggal override blok :root kedua.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Definisikan variabel untuk semua warna yang kamu pakai selama ini
2. Refactor CSS-mu: ganti hex code langsung dengan var(--...)
3. Buat dark theme: override variabel di [data-theme="dark"]
4. Tambahkan toggle button sederhana (butuh JS 3 baris — atau pakai checkbox hack)
5. Dokumentasikan variabelmu di catatan

**Target:** seluruh situs bisa ganti tema dengan mengubah ~10 baris variabel.`,
  tantangan: 'Buat "live theme editor" — range slider untuk hue yang mengubah --merah via JS dan seluruh situs ikut berubah!',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Definisikan variabel warna & spacing di :root',
    'Refactor CSS existing ke var()',
    'Implementasi dark mode via data-theme',
    'Tulis satu catatan: variabel CSS vs preprocessors (Sass)',
  ],
  referensi: [
    { judul: 'MDN — CSS Custom Properties', url: 'https://developer.mozilla.org/id/docs/Web/CSS/Using_CSS_custom_properties' },
    { judul: 'CSS Variables Guide', url: 'https://css-tricks.com/a-complete-guide-to-custom-properties/' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id" data-theme="light">
<head><meta charset="UTF-8"><title>CSS Variables</title></head>
<body>
  <div class="container">
    <button class="btn" onclick="document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'">🌓 Ganti Tema</button>
    <h1>Code Quest</h1>
    <div class="cards">
      <div class="card"><h3>Dunia 1</h3><p>HTML — variabel warna</p></div>
      <div class="card"><h3>Dunia 2</h3><p>CSS — variabel spacing</p></div>
      <div class="card"><h3>Dunia 3</h3><p>JavaScript — interaktif</p></div>
    </div>
  </div>
</body>
</html>`,
    starterCSS: `:root {
  --merah: #C62828;
  --merun: #6E0B10;
  --kuning: #FFC20E;
  --krem: #FDF3E1;
  --surface: #FFFFFF;
  --text: #1F2937;
  --text-2: #6B7280;
  --border: #E7E0D2;
  --radius: 12px;
}
[data-theme="dark"] {
  --krem: #22161A;
  --surface: #2A1D21;
  --text: #F1E9DC;
  --text-2: #B9AFA4;
  --border: #3D2B2F;
}
body {
  font-family: 'Montserrat', system-ui, sans-serif;
  background: var(--krem); color: var(--text); margin: 0;
  transition: background .3s, color .3s;
}
.container { max-width: 800px; margin: 0 auto; padding: 32px 20px; }
h1 { color: var(--merun); }
.btn {
  background: var(--merah); color: #fff; font-weight: 800;
  padding: 10px 22px; border-radius: var(--radius); border: none; cursor: pointer;
  margin-bottom: 24px;
}
.btn:hover { background: #A31616; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; }
.card {
  background: var(--surface); border: 2px solid var(--border);
  border-radius: var(--radius); padding: 16px;
}
.card p { color: var(--text-2); font-size: .85rem; }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 23 ---------- */
CQ_DAY({
  hari: 23,
  judul: 'Practice: Layout Dashboard',
  jenis: 'latihan',
  durasiMenit: 50,
  tujuan: 'Membangun layout dashboard dengan CSS Grid + Flexbox — latihan besar Fase 2.',
  teori: `
## Latihan besar: Dashboard Petualangan

Hari ini kamu membangun layout dashboard — mirip dashboard website ini! Gabungkan semua yang dipelajari: grid, flex, positioning, responsif, transisi.

### Brief

Buat \`dashboard.html\` dengan:

- **Sidebar** fixed/sticky: logo, menu navigasi, kartu level
- **Header**: judul halaman + chip XP + avatar
- **Grid statistik**: 4 kartu (hari selesai, XP, level, streak)
- **Section misi**: 3 item dengan checklist visual
- **Section progres dunia**: 4 bar progres per fase
- **Footer**: copyright

### Yang dinilai

- Layout grid 2 kolom (sidebar + main)
- Flexbox untuk navbar & card content
- Sticky sidebar
- Responsif: sidebar jadi top bar di mobile
- Transisi hover di kartu
- Variabel CSS untuk warna
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `.dashboard {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: 100vh;
}
.sidebar {
  background: #6E0B10;
  color: #fff;
  padding: 24px 16px;
  position: sticky;
  top: 0;
  height: 100vh;
}
.main { padding: 24px; background: #FDF3E1; }
@media (max-width: 768px) {
  .dashboard { grid-template-columns: 1fr; }
  .sidebar { position: static; height: auto; }
}`,
      penjelasan: 'Kerangka dashboard: grid 2 kolom, sidebar sticky. Mobile: jadi 1 kolom.'
    }
  ],
  latihan: `**Tugas utama (~40 menit):**

1. Buat \`dashboard.html\` + \`style.css\`
2. Sidebar marun: logo "CODE QUEST", menu (Beranda/Dashboard/Roadmap), kartu level di bawah
3. Header: "Dashboard" + chip "Lv 2 · 600 XP" + avatar placeholder
4. Grid 4 kartu statistik auto-fit
5. Section "Misi Hari Ini": 3 item dengan icon + progress bar
6. Section "Progres Dunia": 4 bar dengan label fase
7. Footer sederhana
8. Test responsif di 360px / 768px / 1440px

**Bonus:** hover effect di semua kartu + transisi warna tombol.`,
  tantangan: 'Buat mode gelap untuk dashboard-mu dengan CSS variables + toggle button.',
  subTugas: [
    'Baca brief & contoh kode',
    'Buat kerangka grid dashboard',
    'Styling sidebar + header',
    'Grid statistik + section misi',
    'Section progres dunia + footer',
    'Test responsif 3 ukuran',
  ],
  referensi: [
    { judul: 'Contoh dashboard CSS Grid', url: 'https://developer.mozilla.org/id/docs/Learn/CSS/CSS_layout/Grids' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Dashboard</title></head>
<body>
  <div class="dashboard">
    <aside class="sidebar">
      <div class="logo">⚔ CODE QUEST</div>
      <nav><a href="#">📊 Dashboard</a><a href="#">🗺️ Roadmap</a><a href="#">📓 Catatan</a></nav>
      <div class="level-card"><b>Lv 2</b><p>Script Kiddie</p><div class="xp-bar"></div></div>
    </aside>
    <main class="main">
      <header class="topbar"><h1>Dashboard</h1><span class="chip">600 XP</span></header>
      <div class="stats">
        <div class="stat"><div class="num">12</div><div class="lbl">Hari</div></div>
        <div class="stat"><div class="num">600</div><div class="lbl">XP</div></div>
        <div class="stat"><div class="num">Lv2</div><div class="lbl">Level</div></div>
        <div class="stat"><div class="num">5</div><div class="lbl">Streak</div></div>
      </div>
      <section class="card"><h3>Misi Hari Ini</h3><p>Baca materi · Coba kode · Tulis catatan</p></section>
    </main>
  </div>
</body>
</html>`,
    starterCSS: `* { box-sizing: border-box; margin: 0; }
body { font-family: 'Montserrat', sans-serif; }
.dashboard { display: grid; grid-template-columns: 240px 1fr; min-height: 100vh; }
.sidebar { background: #6E0B10; color: #fff; padding: 24px 16px; position: sticky; top: 0; height: 100vh; }
.logo { font-weight: 800; color: #FFC20E; margin-bottom: 24px; }
.sidebar nav a { display: block; color: #F3DDD8; text-decoration: none; padding: 10px 0; border-radius: 8px; }
.sidebar nav a:hover { background: rgba(255,255,255,.1); }
.level-card { margin-top: 32px; background: rgba(0,0,0,.25); border-radius: 12px; padding: 14px; }
.xp-bar { height: 8px; background: rgba(255,255,255,.2); border-radius: 99px; margin-top: 10px; }
.main { padding: 24px; background: #FDF3E1; }
.topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.chip { background: #FFC20E; color: #3A0A0C; font-weight: 800; padding: 6px 14px; border-radius: 99px; font-size: .85rem; }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 14px; margin-bottom: 20px; }
.stat { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; text-align: center; }
.stat .num { font-size: 1.6rem; font-weight: 800; color: #C62828; }
.stat .lbl { color: #6B7280; font-size: .8rem; }
.card { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 18px; }
@media (max-width: 768px) { .dashboard { grid-template-columns: 1fr; } .sidebar { position: static; height: auto; } }
`,
    starterJS: '',
  },
}),

/* ---------- HARI 24 ---------- */
CQ_DAY({
  hari: 24,
  judul: 'Practice: Navbar & Footer',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Membuat navbar responsif dengan hamburger menu dan footer multi-kolom — komponen yang dipakai di semua website.',
  teori: `
## Latihan: Navbar & Footer profesional

Dua komponen yang ada di hampir semua website — dan keduanya harus responsif.

### Navbar responsif (CSS only)

Teknik **checkbox hack** — tanpa JavaScript:

\`\`\`html
<input type="checkbox" id="menu-toggle" class="menu-toggle">
<label for="menu-toggle" class="burger">☰</label>
<nav class="nav-links">
  <a href="#">Beranda</a><a href="#">Roadmap</a><a href="#">Dashboard</a>
</nav>
\`\`\`

\`\`\`css
.menu-toggle { display: none; }
.burger { display: block; cursor: pointer; font-size: 1.5rem; }
.nav-links { display: none; }

.menu-toggle:checked ~ .nav-links { display: flex; flex-direction: column; }

@media (min-width: 768px) {
  .burger { display: none; }
  .nav-links { display: flex; flex-direction: row; gap: 20px; }
}
\`\`\`

### Footer multi-kolom

\`\`\`css
.footer {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  padding: 48px 24px 24px;
  background: #fff;
  border-top: 3px solid #6E0B10;
}
.footer h4 { color: #C62828; }
.footer a { color: #6B7280; text-decoration: none; }
.footer a:hover { color: #C62828; }
\`\`\`
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<input type="checkbox" id="nav-toggle" class="nav-toggle">
<header class="navbar">
  <span class="logo">⚔ CODE QUEST</span>
  <label for="nav-toggle" class="burger" aria-label="Menu">☰</label>
  <nav class="nav-links">
    <a href="#">Beranda</a><a href="#">Dashboard</a><a href="#">Roadmap</a><a href="#">Catatan</a>
  </nav>
</header>`,
      penjelasan: 'Checkbox hack: label "for" mengontrol checkbox tersembunyi — menu toggle tanpa JS.'
    },
    {
      bahasa: 'css',
      kode: `.nav-toggle { display: none; }
.navbar {
  display: flex; justify-content: space-between; align-items: center;
  background: #6E0B10; color: #fff; padding: 14px 24px;
  position: sticky; top: 0; z-index: 100;
}
.burger { font-size: 1.5rem; cursor: pointer; display: block; }
.nav-links {
  display: none; flex-direction: column; gap: 4px;
  position: absolute; top: 100%; left: 0; right: 0;
  background: #8B1015; padding: 12px 24px;
}
.nav-toggle:checked ~ .nav-links { display: flex; }
.nav-links a { color: #F3DDD8; text-decoration: none; padding: 10px 0; }
.nav-links a:hover { color: #FFC20E; }

@media (min-width: 768px) {
  .burger { display: none; }
  .nav-links {
    display: flex; flex-direction: row; gap: 20px;
    position: static; background: none; padding: 0;
  }
}`,
      penjelasan: 'Mobile: menu dropdown di bawah navbar. Desktop: inline horizontal. Sticky navbar.'
    }
  ],
  latihan: `**Tugas utama (~35 menit):**

1. Navbar sticky dengan logo kiri, menu tengah/kanan
2. Hamburger menu CSS-only (checkbox hack) di mobile
3. Menu aktif dengan pill kuning
4. Footer 4 kolom: brand, jalur belajar, alat, tips
5. Footer copyright kecil di tengah bawah
6. Test di 360px (burger muncul) dan 1024px (menu inline)

**Target:** navbar + footer yang bisa dipakai di proyek manapun.`,
  tantangan: 'Buat navbar dengan "menu aktif" — link yang sesuai section saat discroll (butuh JS; untuk sekarang styling statis saja).',
  subTugas: [
    'Baca brief & contoh kode',
    'Buat navbar sticky + burger CSS-only',
    'Styling menu aktif pill kuning',
    'Buat footer multi-kolom grid',
    'Test responsive 360px vs 1024px',
  ],
  referensi: [
    { judul: 'CSS-Tricks — Checkbox Hack', url: 'https://css-tricks.com/the-checkbox-hack/' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Navbar & Footer</title></head>
<body>
  <input type="checkbox" id="nav-toggle" class="nav-toggle">
  <header class="navbar">
    <span class="logo">⚔ CODE QUEST</span>
    <label for="nav-toggle" class="burger">☰</label>
    <nav class="nav-links">
      <a href="#" class="active">Beranda</a><a href="#">Dashboard</a><a href="#">Roadmap</a><a href="#">Catatan</a>
    </nav>
  </header>
  <main style="padding:24px;max-width:800px;margin:0 auto">
    <h1>Konten Halaman</h1>
    <p>Scroll ke bawah untuk lihat footer. Di mobile, klik ☰ untuk membuka menu.</p>
    <div style="height:600px;background:#E7E0D2;border-radius:12px;display:grid;place-items:center;color:#6B7280;margin-top:16px">↓ scroll ↓</div>
  </main>
  <footer class="footer">
    <div class="fcol"><b>⚔ CODE QUEST</b><p>180 hari petualangan full stack.</p></div>
    <div class="fcol"><h4>Jalur</h4><a href="#">Roadmap</a><a href="#">Dashboard</a><a href="#">Lencana</a></div>
    <div class="fcol"><h4>Alat</h4><a href="#">Playground</a><a href="#">Catatan</a></div>
    <div class="fcol"><h4>Tips</h4><p>45 menit/hari. Konsisten lebih penting.</p></div>
    <div class="copy">© 2026 Code Quest</div>
  </footer>
</body>
</html>`,
    starterCSS: `* { box-sizing: border-box; margin: 0; }
body { font-family: 'Montserrat', sans-serif; background: #FDF3E1; color: #1F2937; }
.nav-toggle { display: none; }
.navbar {
  position: sticky; top: 0; z-index: 100;
  display: flex; justify-content: space-between; align-items: center;
  background: #6E0B10; color: #fff; padding: 14px 24px;
}
.logo { font-weight: 800; color: #FFC20E; letter-spacing: .05em; }
.burger { font-size: 1.5rem; cursor: pointer; display: block; }
.nav-links { display: none; position: absolute; top: 100%; left: 0; right: 0; background: #8B1015; flex-direction: column; padding: 8px 24px 16px; }
.nav-toggle:checked ~ .nav-links { display: flex; }
.nav-links a { color: #F3DDD8; text-decoration: none; padding: 12px 0; font-weight: 600; }
.nav-links a:hover, .nav-links a.active { color: #FFC20E; }
.footer { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 20px; padding: 40px 24px 20px; background: #fff; border-top: 3px solid #6E0B10; }
.fcol h4 { color: #C62828; margin-bottom: 10px; font-size: .85rem; }
.fcol a, .fcol p { color: #6B7280; font-size: .85rem; text-decoration: none; display: block; margin-bottom: 6px; }
.fcol a:hover { color: #C62828; }
.copy { grid-column: 1/-1; text-align: center; font-size: .78rem; color: #6B7280; border-top: 1px solid #E7E0D2; padding-top: 16px; }
@media (min-width: 768px) {
  .burger { display: none; }
  .nav-links { display: flex; position: static; flex-direction: row; gap: 22px; background: none; padding: 0; }
}
`,
    starterJS: '',
  },
}),

/* ---------- HARI 25 — PROYEK ---------- */
CQ_DAY({
  hari: 25,
  judul: 'PROYEK: Responsive Website',
  jenis: 'proyek',
  durasiMenit: 60,
  tujuan: 'Proyek Fase 2: ubah landing page HTML-mu menjadi website responsif penuh dengan CSS.',
  teori: `
## 🏆 BOSS BATTLE: Responsive Website

Proyek kedua — kali ini kamu membuktikan skill CSS-mu dengan membuat website yang benar-benar responsif.

### Brief Proyek

Ambil landing page dari Hari 9 (atau buat baru) dan upgrade dengan CSS:

1. **Variables** — semua warna & spacing di :root
2. **Reset** — box-sizing, margin 0
3. **Layout** — navbar flex, hero center, grid kartu auto-fit
4. **Responsif** — mobile-first, minimal 2 breakpoint
5. **Interaktif** — hover states, transisi, focus ring
6. **Dark mode** — via prefers-color-scheme atau toggle
7. **Navbar burger** — CSS-only hamburger di mobile
8. **Footer** — multi-kolom grid

### Rubrik penilaian diri

| Aspek | ✅ Kalau... |
|-------|-------------|
| Responsif | Nyaman di 360px, 768px, 1440px |
| Konsisten | Variabel CSS dipakai, tidak ada hex acak |
| Interaktif | Hover, focus, transisi halus |
| Dark mode | Berfungsi via sistem atau toggle |
| Aksesibel | Kontras OK, focus terlihat, alt text |
| Polish | Tidak ada overflow, spacing konsisten |

> **Tips:** Ini proyek portofolio nyata — akan kamu tunjukkan! Luangkan waktu untuk polish.
`,
  contohKode: [
    {
      bahasa: 'css',
      kode: `/* Struktur proyek responsif */
:root {
  --merah: #C62828; --merun: #6E0B10; --kuning: #FFC20E;
  --krem: #FDF3E1; --surface: #fff; --text: #1F2937;
  --text-2: #6B7280; --border: #E7E0D2; --radius: 14px;
}
* { box-sizing: border-box; margin: 0; }
body { font-family: 'Montserrat', sans-serif; background: var(--krem); color: var(--text); line-height: 1.6; }
.container { width: min(1100px, 92%); margin: 0 auto; }

@media (prefers-color-scheme: dark) {
  :root { --krem: #22161A; --surface: #2A1D21; --text: #F1E9DC; --text-2: #B9AFA4; --border: #3D2B2F; }
}

.navbar { /* sticky + flex + burger */ }
.hero { /* center + clamp font */ }
.cards { /* grid auto-fit */ }
.footer { /* grid multi-kolom */ }`,
      penjelasan: 'Kerangka CSS proyek: variabel, reset, dark mode, dan pola layout utama.'
    }
  ],
  latihan: `**MISI PROYEK (~60 menit, bisa 2 hari):**

1. Siapkan file \`index.html\` + \`style.css\`
2. Variabel :root lengkap (warna, spacing, radius, font)
3. Reset + body base style
4. Navbar sticky + burger CSS-only
5. Hero section dengan clamp() font + tombol CTA
6. Grid kartu fitur auto-fit minmax
7. Section testimoni + CTA
8. Footer multi-kolom
9. Dark mode via prefers-color-scheme
10. Hover states + transisi di semua interaktif
11. Self-review dengan rubrik di atas
12. (Bonus) Push ke GitHub

**Checklist boss:**
- [ ] Variabel CSS lengkap
- [ ] Reset box-sizing
- [ ] Navbar responsif + burger
- [ ] Hero dengan clamp()
- [ ] Grid auto-fit
- [ ] Footer multi-kolom
- [ ] Dark mode
- [ ] Hover + transisi
- [ ] Test 3 ukuran layar
- [ ] Aksesibilitas dasar (alt, kontras, focus)`,
  tantangan: 'Bonus XP: tambahkan halaman kedua \`tentang.html\` dengan layout berbeda — buktikan CSS-mu reusable!',
  subTugas: [
    'Baca brief & rubrik proyek',
    'Setup file + variabel CSS',
    'Navbar + hero section',
    'Grid kartu + section konten',
    'Footer + dark mode',
    'Polish interaktif + transisi',
    'Self-review rubrik',
    'Test responsif final',
  ],
  referensi: [
    { judul: 'MDN — Responsive design', url: 'https://developer.mozilla.org/id/docs/Learn/CSS/CSS_layout/Responsive_Design' },
    { judul: 'web.dev — Learn CSS', url: 'https://web.dev/learn/css' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Proyek Responsive</title></head>
<body>
  <div class="container">
    <section class="hero">
      <h1>Proyek Responsive Website</h1>
      <p>Upgrade landing page-mu dengan CSS profesional.</p>
      <button class="btn">Mulai</button>
    </section>
    <div class="cards">
      <div class="card"><h3>Fitur 1</h3><p>...</p></div>
      <div class="card"><h3>Fitur 2</h3><p>...</p></div>
      <div class="card"><h3>Fitur 3</h3><p>...</p></div>
    </div>
  </div>
</body>
</html>`,
    starterCSS: `:root {
  --merah: #C62828; --merun: #6E0B10; --kuning: #FFC20E;
  --krem: #FDF3E1; --surface: #fff; --text: #1F2937;
  --text-2: #6B7280; --border: #E7E0D2; --radius: 14px;
}
* { box-sizing: border-box; margin: 0; }
body { font-family: 'Montserrat', sans-serif; background: var(--krem); color: var(--text); }
.container { width: min(1000px, 92%); margin: 0 auto; }
.hero { text-align: center; padding: 64px 0; }
.hero h1 { font-size: clamp(1.6rem, 5vw, 2.6rem); color: var(--merun); }
.btn { background: var(--merah); color: #fff; border: none; padding: 12px 32px; border-radius: var(--radius); font-weight: 800; cursor: pointer; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; padding-bottom: 48px; }
.card { background: var(--surface); border: 2px solid var(--border); border-radius: var(--radius); padding: 20px; }
`,
    starterJS: '',
  },
}),

]);
