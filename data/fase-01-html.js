/* ============================================================
   FASE 1 — HTML (Hari 1-10)
   Konten lengkap: intro web + HTML basics, tags, lists, tables,
   forms, semantic HTML, SEO, aksesibilitas, 2 practice pages,
   dan PROYEK Portfolio (HTML only).
   ============================================================ */
CQ_DAYS(1, [

/* ---------- HARI 1 ---------- */
CQ_DAY({
  hari: 1,
  judul: 'Intro Web + HTML Basics',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Memahami cara kerja website dan menulis dokumen HTML pertama kamu.',
  teori: `
## Selamat datang di Code Quest!

Selama **180 hari** ke depan, kamu akan belajar full stack web programming (jalur **MERN**: MongoDB, Express, React, Node.js) — tapi jangan khawatir, kita mulai dari nol.

Website pada dasarnya hanyalah **dokumen teks** yang ditulis dengan bahasa markup bernama **HTML** (*HyperText Markup Language*). Browser (Chrome, Firefox, Safari) membaca dokumen itu dan merender-nya menjadi halaman web yang kamu lihat.

### Anatomi dokumen HTML

Setiap halaman HTML punya kerangka seperti ini:

\`\`\`html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Judul Halaman</title>
</head>
<body>
  <!-- Isi halaman yang terlihat ada di sini -->
</body>
</html>
\`\`\`

Penjelasan singkat:

- \`<!DOCTYPE html>\` memberi tahu browser bahwa ini dokumen HTML5.
- \`<html>\` adalah elemen root. Atribut \`lang="id"\` membantu screen reader & SEO.
- Bagian \`<head>\` berisi **metadata** — informasi tentang halaman (judul, charset, dsb) yang tidak tampil di layar.
- Bagian \`<body>\` berisi semua konten yang **terlihat** oleh pengunjung.

### Elemen & tag

HTML tersusun dari **elemen**. Setiap elemen dibuka dengan *tag* dan ditutup dengan *tag* yang sama plus garis miring:

\`\`\`html
<p>Ini paragraf pertama.</p>
<p>Ini paragraf kedua.</p>
\`\`\`

Aturan mainnya sederhana:

1. Tag selalu berpasangan (kecuali beberapa seperti \`<img>\` dan \`<br>\`).
2. Tag **bersarang** dengan benar — tag yang dibuka terakhir ditutup pertama (seperti kurung kurawal).
3. Nama tag ditulis dengan huruf kecil.

> **Tips:** Jalankan website pertamamu dengan cara paling mudah — simpan file dengan ekstensi \`.html\`, lalu **dobel-klik** filenya. Browser akan langsung membukanya. Tidak perlu server, tidak perlu instal apa pun!
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Halo, Dunia!</title>
</head>
<body>
  <h1>Halo, Dunia!</h1>
  <p>Ini halaman web pertamaku.</p>
  <p>Aku sedang belajar di <strong>Code Quest</strong>.</p>
</body>
</html>`,
      penjelasan: 'Dokumen HTML lengkap minimal. \`<meta charset="UTF-8">\` memastikan huruf Indonesia (é, à) tampil benar. \`<meta viewport>\` membuat halaman enak dibaca di HP.'
    },
    {
      bahasa: 'html',
      kode: `<!-- Komentar tidak tampil di browser -->
<h2>Tentang Aku</h2>
<p>Suka ngoding, minum kopi, dan tidur larut.</p>
<hr>
<p><em>-- Catatan kecil</em></p>`,
      penjelasan: '\`<!-- -->\` adalah komentar — berguna untuk catatanmu sendiri. \`<hr>\` membuat garis horizontal, \`<em>\` memberi teks miring.'
    }
  ],
  latihan: `**Latihan (~15 menit):**

1. Buka editor teks (VS Code, Notepad, atau apa saja).
2. Tulis dokumen HTML lengkap seperti contoh di atas.
3. Ubah judul halaman menjadi namamu.
4. Tambahkan 3 paragraf tentang hobbimu.
5. Simpan sebagai \`hari-01.html\` dan buka di browser.

**Target:** Halaman tampil rapi di browser, judul tab sesuai, dan paragrafmu muncul satu per satu.`,
  tantangan: 'Coba tambahkan tag \`<h2>\` dan \`<h3>\` untuk membuat sub-judul di bawah \`<h1>\`. Perhatikan perbedaannya di browser!',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Tulis dokumen HTML pertama di editor',
    'Buka file .html di browser dan cek hasilnya',
    'Ubah judul & isi paragraf sesuai latihan',
    'Tulis satu catatan tentang konsep elemen HTML',
  ],
  referensi: [
    { judul: 'MDN — Pengenalan HTML (Bahasa Indonesia tersedia)', url: 'https://developer.mozilla.org/id/docs/Web/HTML' },
    { judul: 'HTML Living Standard', url: 'https://html.spec.whatwg.org/' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Petualangan Pertamaku</title>
</head>
<body>
  <h1>Halo, Code Quest!</h1>
  <p>Tulis kode HTML-mu di sini, lalu lihat hasilnya di preview.</p>
</body>
</html>`,
    starterCSS: '',
    starterJS: '',
  },
}),

/* ---------- HARI 2 ---------- */
CQ_DAY({
  hari: 2,
  judul: 'Tags: Heading, Paragraf, Link & Gambar',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Menguasai tag konten paling sering dipakai: heading, paragraf, link, dan gambar.',
  teori: `
## Tag konten sehari-hari

Kalau kemarin kita belajar kerangka dokumen, hari ini kita isi dengan konten beneran. Ini tag yang akan kamu pakai terus-menerus:

### Heading (judul)

Ada 6 level heading, dari paling penting (\`<h1>\`) ke paling kecil (\`<h6>\`):

\`\`\`html
<h1>Judul Utama</h1>
<h2>Bagian</h2>
<h3>Sub-bagian</h3>
\`\`\`

**Aturan penting:** cukup satu \`<h1>\` per halaman, dan jangan lompat level (jangan \`<h1>\` langsung ke \`<h3>\`).

### Paragraf

\`<p>\` adalah tag paling umum — untuk teks biasa. Browser otomatis memberi jarak antar paragraf.

### Gaya inline sederhana

- \`<strong>\` — teks **tebal/penting**
- \`<em>\` — teks *miring/penekanan*
- \`<mark>\` — teks ==highlight kuning==

### Link (tautan)

Tag \`<a>\` (anchor) adalah jantungnya web — tanpa link, web tidak "web". Atribut \`href\` menentukan tujuan:

\`\`\`html
<a href="https://example.com">Kunjungi Example</a>
<a href="hari-01.html">Balik ke Hari 1</a>
<a href="#bagian">Loncat ke bagian</a>
\`\`\`

Tambahkan \`target="_blank"\` agar link terbuka di tab baru. Untuk link email/telepon: \`mailto:\` dan \`tel:\`.

### Gambar

\`\`\`html
<img src="foto.jpg" alt="Deskripsi gambar" width="400">
\`\`\`

- \`src\` = sumber file (bisa lokal atau URL)
- \`alt\` = **wajib** diisi — deskripsi untuk pembaca layar & saat gambar gagal load
- \`<img>\` adalah *void element* — tidak perlu tag penutup

> **Praktik baik:** selalu tulis \`alt\` yang bermakna. Bayangkan kamu menjelaskan gambar itu ke teman yang tidak melihat layarnya.
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<h1>Profil Developer Pemula</h1>
<p>Halo! Saya <strong>Raka</strong>, sedang belajar <em>full stack web</em>.</p>
<p>Saya suka <mark>coding</mark> dan minum kopi.</p>

<h2>Skill yang Sedang Dipelajari</h2>
<ul>
  <li>HTML & CSS</li>
  <li>JavaScript</li>
</ul>

<h2>Tautan Berguna</h2>
<p>
  <a href="https://developer.mozilla.org">Dokumentasi MDN</a> |
  <a href="https://github.com">GitHub Saya</a>
</p>

<img src="https://placehold.co/400x200" alt="Placeholder gambar profil">`,
      penjelasan: 'Contoh halaman profil mini. Perhatikan \`alt\` pada gambar dan variasi link: eksternal, anchor (#), dan atribut target.'
    },
    {
      bahasa: 'html',
      kode: `<a href="https://google.com" target="_blank" rel="noopener">Google (tab baru)</a>
<a href="mailto:aku@email.com">Email saya</a>
<img src="gambar.png" alt="Diagram alur belajar" width="300" height="200">`,
      penjelasan: '\`target="_blank"\` membuka tab baru; \`rel="noopener"\` praktik keamanan. \`mailto:\` membuka aplikasi email.'
    }
  ],
  latihan: `**Latihan (~20 menit):** Buat halaman "Tentang Saya" berisi:

1. Satu \`<h1>\` dengan namamu
2. 2-3 paragraf perkenalan (pakai \`<strong>\` dan \`<em>\`)
3. Satu heading \`<h2>\` "Hobi" + paragraf
4. Dua link: satu ke situs favoritmu (\`target="_blank"\`), satu \`mailto:\` ke emailmu
5. Satu gambar (boleh placeholder dari https://placehold.co) dengan \`alt\` yang kamu tulis sendiri

Simpan sebagai \`hari-02.html\`.`,
  tantangan: 'Buat link "daftar isi" di atas halaman yang melompat ke section lewat atribut \`id\` — contoh: \`<h2 id="hobi">\` lalu \`<a href="#hobi">\`.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Buat halaman Tentang Saya sesuai latihan',
    'Coba minimal 3 jenis link berbeda',
    'Tambahkan gambar dengan alt text yang baik',
    'Tulis satu catatan tentang perbedaan tag vs atribut',
  ],
  referensi: [
    { judul: 'MDN — Elemen heading', url: 'https://developer.mozilla.org/id/docs/Web/HTML/Element/Heading_Elements' },
    { judul: 'MDN — Elemen anchor (link)', url: 'https://developer.mozilla.org/id/docs/Web/HTML/Element/a' },
    { judul: 'MDN — Elemen img', url: 'https://developer.mozilla.org/id/docs/Web/HTML/Element/img' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Tentang Saya</title></head>
<body>
  <h1>Namamu di Sini</h1>
  <p>Ceritakan tentang dirimu...</p>
</body>
</html>`,
    starterCSS: '', starterJS: '',
  },
}),

/* ---------- HARI 3 ---------- */
CQ_DAY({
  hari: 3,
  judul: 'Lists & Tables',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Menyusun data terstruktur: daftar (list) dan tabel data.',
  teori: `
## Daftar (Lists)

Ada dua jenis daftar:

### Unordered list (tidak bernomor)

\`\`\`html
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>
\`\`\`

### Ordered list (bernomor)

\`\`\`html
<ol>
  <li>Buka browser</li>
  <li>Tulis HTML</li>
  <li>Simpan & lihat hasil</li>
</ol>
\`\`\`

List bisa **bersarang** — list di dalam \`<li>\`:

\`\`\`html
<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>React</li>
    </ul>
  </li>
  <li>Backend
    <ul><li>Node.js</li><li>MongoDB</li></ul>
  </li>
</ul>
\`\`\`

## Tabel (Tables)

Tabel untuk **data tabular** — jadwal, perbandingan, harga. Bukan untuk layout!

\`\`\`html
<table>
  <thead>
    <tr><th>Hari</th><th>Materi</th><th>Durasi</th></tr>
  </thead>
  <tbody>
    <tr><td>Senin</td><td>HTML</td><td>45 mnt</td></tr>
    <tr><td>Selasa</td><td>CSS</td><td>45 mnt</td></tr>
  </tbody>
</table>
\`\`\`

Struktur tabel:

- \`<table>\` — wadah
- \`<thead>\` — baris header (tebal)
- \`<tbody>\` — baris data
- \`<tr>\` — *table row* (satu baris)
- \`<th>\` — *table header* (sel header)
- \`<td>\` — *table data* (sel biasa)

> **Praktik baik:** selalu pakai \`<thead>\` dan \`<tbody>\` — membantu aksesibilitas dan styling nanti.
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<h3>Tech Stack yang Akan Dipelajari</h3>
<ul>
  <li>Frontend
    <ul>
      <li>HTML5</li>
      <li>CSS3</li>
      <li>React</li>
    </ul>
  </li>
  <li>Backend
    <ul>
      <li>Node.js</li>
      <li>Express</li>
      <li>MongoDB</li>
    </ul>
  </li>
</ul>

<h3>Jadwal Belajar</h3>
<table>
  <thead>
    <tr><th>Hari</th><th>Fokus</th><th>Waktu</th></tr>
  </thead>
  <tbody>
    <tr><td>1-10</td><td>HTML</td><td>45 mnt/hari</td></tr>
    <tr><td>11-25</td><td>CSS</td><td>45 mnt/hari</td></tr>
    <tr><td>26-37</td><td>JavaScript</td><td>45 mnt/hari</td></tr>
  </tbody>
</table>`,
      penjelasan: 'List bersarang untuk hierarki materi, dan tabel dengan thead/tbody untuk data terstruktur.'
    },
    {
      bahasa: 'html',
      kode: `<ol start="5">
  <li>Item kelima</li>
  <li>Item keenam</li>
</ol>
<ul type="square">
  <li>Bullet kotak</li>
</ul>`,
      penjelasan: 'Atribut \`start\` mengubah nomor awal ordered list. (Atribut \`type\` sudah jarang dipakai — stylingnya nanti di CSS.)'
    }
  ],
  latihan: `**Latihan (~20 menit):** Buat halaman "Rencana Belajar 180 Hari":

1. \`<h1>\` judul
2. List bersarang: Frontend (HTML, CSS, JS, React) dan Backend (Node, Express, MongoDB)
3. Tabel 16 baris ringkas — satu baris per fase dengan kolom: Fase, Topik, Hari
4. Satu ordered list "langkah pertama yang akan kamu lakukan minggu ini"

Tips: copy daftar fase dari halaman Roadmap website ini!`,
  tantangan: 'Tambahkan kolom ke-4 di tabel: "Status" berisi "Belum" untuk semua fase. Nanti di fase CSS kamu akan tahu cara mewarnainya.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Buat list bersarang tech stack',
    'Buat tabel rencana belajar',
    'Coba ordered list dengan start attribute',
    'Tulis satu catatan tentang kapan pakai list vs tabel',
  ],
  referensi: [
    { judul: 'MDN — Elemen ul/ol/li', url: 'https://developer.mozilla.org/id/docs/Web/HTML/Element/ul' },
    { judul: 'MDN — Elemen table', url: 'https://developer.mozilla.org/id/docs/Web/HTML/Element/table' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><title>List & Tabel</title></head>
<body>
  <h1>Tech Stack</h1>
  <ul>
    <li>Frontend
      <ul><li>HTML</li><li>CSS</li></ul>
    </li>
  </ul>
  <h2>Tabel</h2>
  <table>
    <thead><tr><th>Item</th><th>Keterangan</th></tr></thead>
    <tbody><tr><td>Contoh</td><td>Tulis di sini</td></tr></tbody>
  </table>
</body></html>`,
    starterCSS: '', starterJS: '',
  },
}),

/* ---------- HARI 4 ---------- */
CQ_DAY({
  hari: 4,
  judul: 'Forms: Input, Button & Label',
  jenis: 'materi',
  durasiMenit: 50,
  tujuan: 'Membuat form interaktif — cara website "menerima" data dari pengunjung.',
  teori: `
## Form = cara website bertanya pada user

Login, pencarian, checkout, komentar — semuanya **form**. Struktur dasarnya:

\`\`\`html
<form action="/daftar" method="post">
  <label for="nama">Nama:</label>
  <input type="text" id="nama" name="nama" required>

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>

  <button type="submit">Daftar</button>
</form>
\`\`\`

### Elemen penting

- \`<form>\` — wadah. Atribut \`action\` = tujuan data dikirim, \`method\` = cara (GET/POST).
- \`<label>\` — teks penjelas. Atribut \`for\` harus sama dengan \`id\` inputnya.
- \`<input>\` — field input. \`type\` menentukan jenisnya.
- \`<button type="submit">\` — tombol kirim.

### Jenis input yang sering dipakai

| type | Kegunaan |
|------|----------|
| \`text\` | teks biasa |
| \`email\` | email (divalidasi otomatis) |
| \`password\` | password (tertutup) |
| \`number\` | angka |
| \`date\` | tanggal |
| \`checkbox\` | centang (bisa banyak) |
| \`radio\` | pilih satu dari beberapa |
| \`textarea\` | teks panjang (bukan input!) |

### Atribut penting

- \`name\` — **wajib**: nama data saat dikirim ke server
- \`required\` — wajib diisi
- \`placeholder\` — contoh teks pudar di dalam field
- \`value\` — nilai awal / nilai checkbox-radio
- \`checked\` — checkbox/radio tercentang default

> **Praktik baik:** selalu pasangkan \`<label>\` dengan input via \`for\` + \`id\`. Jangan andalkan placeholder sebagai label — placeholder hilang saat user mengetik, dan screen reader membacanya dengan buruk.
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<form>
  <h2>Formulir Pendaftaran</h2>

  <label for="nama">Nama Lengkap</label>
  <input type="text" id="nama" name="nama" placeholder="cth: Budi Santoso" required>

  <label for="email">Email</label>
  <input type="email" id="email" name="email" required>

  <label for="password">Password</label>
  <input type="password" id="password" name="password" minlength="8" required>

  <label for="bio">Bio singkat</label>
  <textarea id="bio" name="bio" rows="4" placeholder="Ceritakan dirimu..."></textarea>

  <label>
    <input type="checkbox" name="setuju" required>
    Saya setuju dengan syarat & ketentuan
  </label>

  <fieldset>
    <legend>Pilih level kamu:</legend>
    <label><input type="radio" name="level" value="pemula" checked> Pemula</label>
    <label><input type="radio" name="level" value="menengah"> Menengah</label>
    <label><input type="radio" name="level" value="ahli"> Ahli</label>
  </fieldset>

  <button type="submit">Daftar Sekarang</button>
</form>`,
      penjelasan: 'Form lengkap: text, email, password, textarea, checkbox, radio dalam fieldset, dan button submit. Semua punya name & label yang benar.'
    },
    {
      bahasa: 'html',
      kode: `<select name="hobby">
  <option value="">-- Pilih hobi --</option>
  <option value="coding">Coding</option>
  <option value="gaming">Gaming</option>
  <option value="musik">Musik</option>
</select>

<input type="date" name="tgl_lahir">
<input type="number" name="umur" min="5" max="120">`,
      penjelasan: '\`<select>\` untuk dropdown, \`<input type="date">\` dan \`type="number"\` dengan atribut min/max untuk validasi.'
    }
  ],
  latihan: `**Latihan (~25 menit):** Buat "Form Kontak" untuk portofoliomu:

1. Field nama (text, required)
2. Field email (email, required)
3. Dropdown "Topik" dengan opsi: Pertanyaan Umum, Kerja Sama, Lainnya
4. Textarea pesan (rows 5)
5. Checkbox "Saya ingin newsletter"
6. Tombol submit "Kirim Pesan"

Tidak perlu benar-benar mengirim — cukup tampilkan form-nya dengan rapi.`,
  tantangan: 'Tambahkan validasi: field nama minimal 3 karakter (\`minlength="3"\`) dan email harus valid. Coba submit form kosong dan lihat pesan error bawaan browser!',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Buat Form Kontak sesuai latihan',
    'Pastikan semua input punya label + name',
    'Coba checkbox dan radio button',
    'Tulis satu catatan tentang form action & method',
  ],
  referensi: [
    { judul: 'MDN — Elemen form', url: 'https://developer.mozilla.org/id/docs/Web/HTML/Element/form' },
    { judul: 'MDN — Elemen input', url: 'https://developer.mozilla.org/id/docs/Web/HTML/Element/input' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><title>Form</title></head>
<body>
  <h1>Hubungi Saya</h1>
  <form>
    <label for="nama">Nama</label>
    <input type="text" id="nama" name="nama" required>
    <label for="pesan">Pesan</label>
    <textarea id="pesan" name="pesan" rows="4"></textarea>
    <button type="submit">Kirim</button>
  </form>
</body></html>`,
    starterCSS: '', starterJS: '',
  },
}),

/* ---------- HARI 5 ---------- */
CQ_DAY({
  hari: 5,
  judul: 'Semantic HTML',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Memahami elemen semantik dan kenapa struktur yang bermakna lebih baik dari sekadar <div>.',
  teori: `
## HTML semantik = HTML yang "bermakna"

Dulu orang membuat semua layout dengan \`<div>\` dan \`<span>\`. Bisa tampil, tapi browser, Google, dan screen reader tidak tahu bagian mana yang "header", "navigasi", atau "artikel".

**Semantic HTML** memakai tag yang menjelaskan *peran* kontennya:

| Elemen | Fungsi |
|--------|--------|
| \`<header>\` | Kepala halaman/section |
| \`<nav>\` | Navigasi (menu) |
| \`<main>\` | Konten utama (satu per halaman!) |
| \`<article>\` | Konten mandiri (artikel, post) |
| \`<section>\` | Bagian tematik dengan judul |
| \`<aside>\` | Konten sampingan (sidebar) |
| \`<footer>\` | Kaki halaman |
| \`<figure>\` + \`<figcaption>\` | Gambar + keterangan |
| \`<time>\` | Tanggal/waktu |

### Contoh struktur halaman semantik

\`\`\`html
<body>
  <header>
    <h1>Blog Saya</h1>
    <nav>
      <a href="#">Beranda</a>
      <a href="#">Tentang</a>
    </nav>
  </header>

  <main>
    <article>
      <h2>Judul Artikel</h2>
      <p>Isi artikel...</p>
      <footer>Ditulis oleh Saya, <time datetime="2026-12-06">6 Des</time></footer>
    </article>
  </main>

  <aside>
    <h3>Sidebar</h3>
    <p>Iklan / link terkait</p>
  </aside>

  <footer>
    <p>© 2026 Blog Saya</p>
  </footer>
</body>
\`\`\`

### Kenapa penting?

1. **SEO** — Google memahami struktur kontenmu lebih baik.
2. **Aksesibilitas** — screen reader bisa loncat langsung ke \`<main>\` atau \`<nav>\`.
3. **Maintainability** — 6 bulan lagi kamu (dan orang lain) paham struktur halamannya.

> **Aturan praktis:** \`<div>\` itu netral — pakai hanya kalau tidak ada tag semantik yang cocok.
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Halaman Semantik</title></head>
<body>
  <header>
    <h1>Toko Kopi Ku</h1>
    <nav>
      <a href="#menu">Menu</a> ·
      <a href="#lokasi">Lokasi</a> ·
      <a href="#kontak">Kontak</a>
    </nav>
  </header>

  <main>
    <section id="menu">
      <h2>Menu Kami</h2>
      <article>
        <h3>Kopi Susu Gula Aren</h3>
        <p>Harga: Rp18.000</p>
      </article>
      <article>
        <h3>Matcha Latte</h3>
        <p>Harga: Rp25.000</p>
      </article>
    </section>

    <section id="lokasi">
      <h2>Lokasi</h2>
      <figure>
        <img src="https://placehold.co/600x300" alt="Peta lokasi toko">
        <figcaption>Jl. Kopi No. 1, Bandung</figcaption>
      </figure>
    </section>
  </main>

  <footer>
    <p>© 2026 Toko Kopi Ku</p>
  </footer>
</body>
</html>`,
      penjelasan: 'Halaman lengkap dengan header, nav, main, section, article, figure+figcaption, dan footer — semua elemen semantik.'
    },
    {
      bahasa: 'html',
      kode: `<section aria-labelledby="faq-title">
  <h2 id="faq-title">FAQ</h2>
  <!-- konten -->
</section>

<nav aria-label="Navigasi utama">
  <!-- link menu -->
</nav>`,
      penjelasan: 'Atribut ARIA seperti \`aria-labelledby\` dan \`aria-label\` memberi nama aksesibel pada elemen — ini jembatan ke materi Hari 7 (Aksesibilitas).'
    }
  ],
  latihan: `**Latihan (~20 menit):** Ubah halaman "Tentang Saya" dari Hari 2 menjadi versi semantik:

1. Bungkus menu link dalam \`<nav>\`
2. Bungkus konten utama dalam \`<main>\`
3. Tiap bagian (Profil, Hobi, Kontak) dalam \`<section>\` dengan \`<h2>\`
4. Tambahkan \`<header>\` dan \`<footer>\` yang sesuai
5. Ganti minimal 3 \`<div>\` menjadi tag semantik

Bandingkan hasilnya — terlihat sama, tapi strukturnya jauh lebih baik.`,
  tantangan: 'Coba tambahkan landmark: beri \`aria-label\` pada dua \`<nav>\` berbeda ("Navigasi utama" dan "Navigasi footer") supaya screen reader bisa membedakannya.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Kenali semua elemen semantik di tabel',
    'Refactor halaman Hari 2 ke versi semantik',
    'Coba figure + figcaption untuk gambar',
    'Tulis satu catatan: kapan pakai section vs article',
  ],
  referensi: [
    { judul: 'MDN — Semantik HTML', url: 'https://developer.mozilla.org/id/docs/Glossary/Semantics' },
    { judul: 'HTML5 Doctor — Semantic HTML Elements', url: 'https://html5doctor.com/the-importance-of-semantics/' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><title>Semantic</title></head>
<body>
  <header><h1>Situs Saya</h1><nav><a href="#">Menu</a></nav></header>
  <main>
    <section><h2>Bagian 1</h2><p>Konten...</p></section>
  </main>
  <footer><p>© 2026</p></footer>
</body></html>`,
    starterCSS: '', starterJS: '',
  },
}),

/* ---------- HARI 6 ---------- */
CQ_DAY({
  hari: 6,
  judul: 'SEO Basics',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Membuat halaman yang mudah ditemukan Google lewat metadata dan struktur yang baik.',
  teori: `
## SEO = Search Engine Optimization

SEO adalah cara membuat halamanmu muncul di hasil pencarian Google. Kabar baiknya: fondasinya ada di HTML yang sudah kamu pelajari.

### Metadata di \`<head>\`

\`\`\`html
<head>
  <title>Judul yang Mengandung Kata Kunci — Maks 60 Karakter</title>
  <meta name="description" content="Deskripsi singkat halaman (±155 karakter) yang muncul di hasil Google.">
  <meta name="keywords" content="html, belajar, pemula"> <!-- jarang dipakai Google, opsional -->
</head>
\`\`\`

Yang paling penting:

1. **\`<title>\`** — tampil sebagai judul biru di hasil pencarian. Buat unik & mengandung kata kunci.
2. **\`meta description\`** — ringkasan di bawah title. Google kadang menampilkan ini.
3. **\`lang\`** di \`<html>\` — bantu Google menarget bahasa yang tepat.
4. **Heading hierarchy** — \`<h1>\` yang jelas, heading berurutan.
5. **Alt text gambar** — Google "membaca" gambar lewat \`alt\`.
6. **URL yang bersih** — nama file/folder bermakna (\`tentang-saya.html\`, bukan \`page2.html\`).

### Open Graph (preview media sosial)

Agar link-mu tampil cantik saat dibagikan di WhatsApp/Twitter:

\`\`\`html
<meta property="og:title" content="Judul Halaman">
<meta property="og:description" content="Deskripsi singkat">
<meta property="og:image" content="https://example.com/gambar.jpg">
<meta property="og:type" content="website">
\`\`\`

### Yang TIDAK perlu dikhawatirkan sekarang

- Keyword stuffing (memaksakan kata kunci)
- Backlink & domain authority (itu kerja jangka panjang)
- Schema.org (nanti kalau perlu)

> **Prinsip SEO modern:** tulis untuk manusia dulu. Google hari ini pintar — konten yang jelas, cepat, dan berguna akan menang.
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Belajar HTML untuk Pemula — Panduan Lengkap 2026</title>
  <meta name="description" content="Panduan belajar HTML dari nol untuk pemula. Struktur dokumen, tag penting, dan latihan praktik. Cocok untuk yang baru mulai coding.">
  <meta property="og:title" content="Belajar HTML untuk Pemula">
  <meta property="og:description" content="Panduan lengkap HTML untuk pemula, dari struktur sampai latihan.">
  <meta property="og:type" content="article">
</head>`,
      penjelasan: 'Contoh head yang SEO-friendly: title dengan kata kunci, description yang menjawab "apa isi halaman ini?", dan Open Graph untuk share media sosial.'
    },
    {
      bahasa: 'html',
      kode: `<h1>Cara Membuat Website Pertama dengan HTML</h1>
<p> <!-- paragraf pembuka yang langsung menjawab pertanyaan -->
<h2>Langkah 1: Pahami Struktur Dasar</h2>
<h3>Elemen html, head, dan body</h3>`,
      penjelasan: 'Struktur heading yang baik = peta konten yang jelas untuk Google dan pembaca. Satu h1, lalu turun berurutan.'
    }
  ],
  latihan: `**Latihan (~20 menit):** Optimalkan halaman Hari 5 (versi semantik):

1. Buat \`<title>\` yang unik dan mengandung kata kunci (misal: "Tentang Saya — Portfolio Raka")
2. Tambahkan \`meta description\` 1-2 kalimat
3. Pastikan hanya ada satu \`<h1>\`
4. Tambahkan Open Graph tags (og:title, og:description, og:type)
5. Beri \`id\` pada section dan buat mini "daftar isi" link di atas

**Cek:** buka file di browser → klik kanan → "View Page Source" → lihat head-mu.`,
  tantangan: 'Coba pasang Google Search Console (gratis) untuk domain GitHub Pages-mu nanti, atau minimal test halamanmu di PageSpeed Insights untuk lihat skor SEO.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Optimalkan title & meta description halamanmu',
    'Tambahkan Open Graph tags',
    'Cek struktur heading (satu h1, berurutan)',
    'Tulis satu catatan: 3 hal terpenting untuk SEO',
  ],
  referensi: [
    { judul: 'Google Search Central — SEO Starter Guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
    { judul: 'MDN — meta tags', url: 'https://developer.mozilla.org/id/docs/Web/HTML/Element/meta' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Judul Halamanmu — Kata Kunci</title>
  <meta name="description" content="Deskripsi singkat halamanmu di sini.">
</head>
<body>
  <h1>Heading Utama Halaman</h1>
  <p>Konten...</p>
</body>
</html>`,
    starterCSS: '', starterJS: '',
  },
}),

/* ---------- HARI 7 ---------- */
CQ_DAY({
  hari: 7,
  judul: 'Accessibility (A11y)',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Membuat website yang bisa dipakai semua orang — termasuk pengguna screen reader dan keyboard.',
  teori: `
## Aksesibilitas = web untuk semua orang

Sekitar **15% populasi dunia** punya disabilitas. Website yang baik bisa diakses dengan keyboard, screen reader, dan tetap jelas untuk semua.

### 4 prinsip utama (POUR)

1. **Perceivable** — bisa dipersepsikan (teks alt, kontras)
2. **Operable** — bisa dioperasikan (keyboard, fokus)
3. **Understandable** — bisa dipahami (bahasa jelas, error message)
4. **Robust** — kompatibel dengan teknologi bantu

### Praktik HTML untuk aksesibilitas

**Alt text yang baik:**

\`\`\`html
<!-- Buruk -->
<img src="grafik.png" alt="gambar">

<!-- Baik -->
<img src="grafik.png" alt="Grafik kenaikan pendapatan 20% pada Q3 2026">
\`\`\`

**Label untuk form** (sudah kamu pelajari di Hari 4 — sekarang tahu kenapa penting):

\`\`\`html
<label for="cari">Cari produk:</label>
<input type="search" id="cari" name="q">
\`\`\`

**Navigasi keyboard:** semua elemen interaktif harus bisa diakses dengan \`Tab\`, dan fokus harus terlihat. Hindari \`tabindex\` negatif kecuali perlu.

**Landmark & ARIA:**

\`\`\`html
<nav aria-label="Menu utama">...</nav>
<button aria-expanded="false" aria-controls="menu">Menu</button>
<div id="menu" hidden>...</div>
\`\`\`

**Kontras warna:** teks harus kontras minimal 4.5:1 dengan latar. Abu-abu muda di putih = buruk.

### Tes cepat

1. Cabut mouse — bisakah kamu pakai website hanya dengan Tab + Enter?
2. Matikan gambar (CSS \`img {display:none}\`) — apakah informasi tetap ada lewat alt?
3. Jalankan Lighthouse di DevTools → audit "Accessibility".

> **Prinsip emas:** semantik HTML yang benar (Hari 5) adalah 70% dari aksesibilitas. Kalau strukturnya benar, screen reader sudah bisa bekerja.
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<!-- Tombol dengan nama aksesibel jelas -->
<button aria-label="Tutup dialog" onclick="tutup()">✕</button>

<!-- Link yang deskriptif (bukan "klik di sini") -->
<!-- Buruk: --> <a href="laporan.pdf">klik di sini</a>
<!-- Baik: --> <a href="laporan.pdf">Unduh laporan tahunan (PDF)</a>

<!-- Skip link: loncat ke konten utama -->
<a href="#main" class="skip-link">Lewati ke konten utama</a>
<main id="main">...</main>`,
      penjelasan: 'Pola aksesibilitas umum: aria-label untuk ikon, teks link yang bermakna, dan skip-link untuk pengguna keyboard.'
    },
    {
      bahasa: 'html',
      kode: `<form>
  <label for="email">Email <span aria-hidden="true">*</span></label>
  <input type="email" id="email" name="email" required
         aria-describedby="email-hint">
  <p id="email-hint">Format: nama@contoh.com</p>
  <p class="error" role="alert">Email tidak valid</p>
</form>`,
      penjelasan: '\`aria-describedby\` menghubungkan input dengan petunjuk, \`role="alert"` mengumumkan error ke screen reader secara otomatis.'
    }
  ],
  latihan: `**Latihan (~20 menit):** Audit halaman portofolio-mu:

1. Pastikan semua \`<img>\` punya \`alt\` yang deskriptif
2. Pastikan semua input punya \`<label>\`
3. Tambahkan \`aria-label\` pada tombol yang hanya berisi ikon (✕, ☰)
4. Coba navigasi halaman hanya dengan tombol **Tab** — apakah semua yang bisa diklik bisa di-TAB?
5. Tambahkan skip-link di paling atas body

**Target:** halamanmu bisa dipakai penuh tanpa mouse.`,
  tantangan: 'Buka DevTools → Lighthouse → jalankan audit Accessibility. Perbaiki minimal 3 temuan yang muncul!',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Audit alt text semua gambar di halamanmu',
    'Cek semua input punya label yang benar',
    'Uji navigasi keyboard dengan Tab',
    'Tulis satu catatan: apa itu screen reader & kenapa alt penting',
  ],
  referensi: [
    { judul: 'MDN — Panduan aksesibilitas', url: 'https://developer.mozilla.org/id/docs/Web/Accessibility' },
    { judul: 'WebAIM — Alternative Text', url: 'https://webaim.org/techniques/alttext/' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><title>A11y</title></head>
<body>
  <a href="#main">Lewati ke konten utama</a>
  <header><h1>Halaman Aksesibel</h1></header>
  <main id="main">
    <img src="https://placehold.co/300x200" alt="Deskripsi gambar yang baik">
    <form>
      <label for="nama">Nama</label>
      <input type="text" id="nama" name="nama" required>
      <button type="submit">Kirim</button>
    </form>
  </main>
</body></html>`,
    starterCSS: '', starterJS: '',
  },
}),

/* ---------- HARI 8 ---------- */
CQ_DAY({
  hari: 8,
  judul: 'Practice: Halaman Profil Diri',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Menggabungkan semua yang dipelajari: heading, paragraf, link, gambar, list, dan tabel dalam satu halaman utuh.',
  teori: `
## Hari latihan — waktunya membangun!

Hari ini tidak ada materi baru. Kamu akan membuat **halaman profil lengkap** menggunakan semua tag yang sudah dipelajari.

### Brief

Buat halaman \`profil.html\` yang berisi:

- **Header** dengan nama & nav sederhana
- **Section Profil** — foto (placeholder), bio, kontak
- **Section Keahlian** — list skill dengan tabel level
- **Section Proyek** — card sederhana (boleh pakai article)
- **Footer** — copyright & link sosial

### Yang dinilai

- Struktur semantik benar (header/main/footer/section)
- Heading hierarchy rapi (satu h1)
- Semua gambar punya alt
- Semua link bekerja
- Form kontak mini (opsional, bonus)

> **Tips:** Jangan sempurna — selesai lebih baik daripada sempurna. Target 45 menit, lalu lanjut besok.
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<body>
  <header>
    <h1>Raka Pratama</h1>
    <nav><a href="#profil">Profil</a> | <a href="#skill">Skill</a></nav>
  </header>
  <main>
    <section id="profil">
      <img src="avatar.png" alt="Foto profil Raka" width="150">
      <p>Web developer pemula...</p>
    </section>
    <section id="skill">
      <h2>Skill</h2>
      <table>...</table>
    </section>
  </main>
  <footer><p>© 2026</p></footer>
</body>`,
      penjelasan: 'Kerangka profil yang rapi — gunakan sebagai referensi struktur, isi dengan datamu sendiri.'
    }
  ],
  latihan: `**Tugas utama (~35 menit):**

1. Buat file \`profil.html\`
2. Ikuti brief di atas — kerjakan section per section
3. Kalau stuck, lihat contoh kode sebagai referensi
4. Buka di browser, cek di mobile (perkecil jendela)
5. Selesai? Tandai hari ini selesai dan rayakan! 🎉

**Checklist mandiri:**
- [ ] Satu \`<h1>\` saja
- [ ] Semua section punya heading
- [ ] Semua \`<img>\` punya alt
- [ ] Link nav berfungsi (anchor #)
- [ ] Footer ada`,
  tantangan: 'Tambahkan form kontak kecil di bawah (nama, email, pesan) — belum perlu berfungsi, cukup tampil.',
  subTugas: [
    'Baca brief & contoh kode',
    'Buat kerangka header + main + footer',
    'Isi section Profil dengan data sendiri',
    'Buat section Skill dengan tabel',
    'Buat section Proyek',
    'Cek hasil di browser & perbaiki',
  ],
  referensi: [
    { judul: 'HTML5 Boilerplate (referensi struktur)', url: 'https://html5boilerplate.com/' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><title>Profil Saya</title></head>
<body>
  <header><h1>Namamu</h1><nav><a href="#profil">Profil</a></nav></header>
  <main>
    <section id="profil"><h2>Profil</h2><p>Tentang kamu...</p></section>
  </main>
  <footer><p>© 2026</p></footer>
</body></html>`,
    starterCSS: '', starterJS: '',
  },
}),

/* ---------- HARI 9 ---------- */
CQ_DAY({
  hari: 9,
  judul: 'Practice: Landing Page Sederhana',
  jenis: 'latihan',
  durasiMenit: 50,
  tujuan: 'Membangun landing page promosi sederhana — latihan terakhir sebelum proyek besar.',
  teori: `
## Landing page = halaman yang "menjual"

Landing page adalah halaman yang dirancang untuk satu tujuan: membuat pengunjung melakukan aksi (daftar, beli, daftar waitlist).

### Struktur landing page yang baik

1. **Hero section** — headline besar + sub-headline + CTA button
2. **Fitur/Manfaat** — 3 kartu keuntungan
3. **Testimoni** — bukti sosial
4. **CTA ulang** — tombol ajakan kedua
5. **Footer** — link & copyright

### Latihan hari ini

Kamu akan membuat landing page untuk **Code Quest itu sendiri** (atau ide aplikasimu). Tanpa CSS — murni HTML, jadi fokus ke struktur & konten.

> **Pengingat:** Hari ini dan besok adalah latihan. Besok adalah **PROYEK** — portfolio HTML-only. Jadi investasikan energimu untuk latihan hari ini supaya besok lebih mudah!
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<body>
  <header>
    <h1>Code Quest</h1>
    <nav><a href="#fitur">Fitur</a> | <a href="#harga">Harga</a></nav>
  </header>
  <main>
    <section id="hero">
      <h2>Belajar Full Stack dalam 180 Hari</h2>
      <p>Petualangan gamified untuk pemula.</p>
      <a href="#daftar" class="btn">Mulai Gratis</a>
    </section>
    <section id="fitur">
      <h2>Fitur</h2>
      <article><h3>180 Hari Terstruktur</h3><p>...</p></article>
      <article><h3>Proyek Setiap Fase</h3><p>...</p></article>
      <article><h3>100% Gratis</h3><p>...</p></article>
    </section>
    <section id="daftar">
      <h2>Siap Mulai?</h2>
      <form>...</form>
    </section>
  </main>
  <footer><p>© 2026</p></footer>
</body>`,
      penjelasan: 'Kerangka landing page: hero → fitur → CTA → form pendaftaran. Semua pakai HTML semantik.'
    }
  ],
  latihan: `**Tugas utama (~40 menit):**

1. Buat \`landing.html\`
2. Hero section: headline "Belajar Coding Tanpa Bingung" + sub-headline + tombol "Mulai Belajar" (link ke #daftar)
3. Section "Kenapa Code Quest?" — 3 artikel dengan h3 (Struktur Jelas, Proyek Setiap Fase, Komunitas Support)
4. Section testimoni — 2 quote sederhana dalam blockquote
5. Section "Daftar" — form email + tombol submit
6. Footer copyright

**Bonus:** tambahkan anchor nav di header yang melompat ke tiap section.`,
  tantangan: 'Buat versi dark mode sederhana dengan \`<style>\` di head — ganti background jadi gelap, teks jadi terang. (Ini penyapuan ke materi CSS besok!)',
  subTugas: [
    'Baca brief & contoh kode',
    'Buat hero section dengan CTA',
    'Buat 3 kartu fitur dengan article',
    'Tambahkan testimoni blockquote',
    'Buat form pendaftaran',
    'Cek semua anchor link berfungsi',
  ],
  referensi: [
    { judul: 'Contoh landing page HTML (referensi)', url: 'https://developer.mozilla.org/id/docs/Web/HTML' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><title>Landing Page</title></head>
<body>
  <header><h1>Produk/Kursus Kamu</h1><nav><a href="#fitur">Fitur</a> | <a href="#daftar">Daftar</a></nav></header>
  <main>
    <section id="hero"><h2>Headline Menarik</h2><p>Sub-headline...</p><a href="#daftar">Mulai</a></section>
    <section id="fitur"><h2>Fitur</h2><article><h3>Fitur 1</h3><p>...</p></article></section>
    <section id="daftar"><h2>Daftar</h2><form><input type="email" placeholder="Email"><button>Daftar</button></form></section>
  </main>
  <footer><p>© 2026</p></footer>
</body></html>`,
    starterCSS: '', starterJS: '',
  },
}),

/* ---------- HARI 10 — PROYEK ---------- */
CQ_DAY({
  hari: 10,
  judul: 'PROYEK: Portfolio HTML',
  jenis: 'proyek',
  durasiMenit: 60,
  tujuan: 'Menyelesaikan Fase 1 dengan proyek nyata: halaman portfolio lengkap yang akan menjadi portofolio pertamamu.',
  teori: `
## 🏆 BOSS BATTLE: Portfolio HTML

Ini proyek pertamamu yang sesungguhnya — dan yang pertama di 180 hari ke depan. Jangan meremehkan!

### Brief Proyek

Buat **satu halaman portfolio** (\`index.html\`) yang memuat:

1. **Hero section** — nama, tagline, foto/avatar, tombol "Lihat Proyek" & "Hubungi Saya"
2. **Tentang** — bio singkat + foto
3. **Keahlian** — list skill + tabel level
4. **Proyek** — minimal 3 project card (bisa proyek latihanmu dari hari 1-9!)
5. **Pengalaman/Pendidikan** — timeline sederhana dengan list
6. **Kontak** — form (nama, email, pesan) + link sosial
7. **Footer** — copyright

### Syarat teknis

- Semantic HTML penuh (header, nav, main, section, article, footer)
- Satu \`<h1>\`
- Semua gambar pakai \`alt\`
- Semua link internal pakai anchor (\`#section\`)
- Form punya label yang benar
- Responsive secara *dasar* — jangan sampai rusak di HP (nanti di Fase 2 kamu akan bikin benar-benar responsif)

### Rubrik penilaian diri

| Aspek | ✅ Kalau... |
|-------|-------------|
| Struktur | Semua elemen semantik, heading berurutan |
| Konten | Lengkap, personal, bebas typo parah |
| Navigasi | Semua anchor bekerja, back-to-top link ada |
| Form | Semua field berlabel, ada validasi required |
| Polish | Konsisten, rapi, tidak ada placeholder "Lorem ipsum" |

> **Catatan:** File \`index.html\` ini nantinya akan jadi "wajah" portofoliomu. Simpan baik-baik!
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<body>
  <header>
    <h1>Nama Kamu</h1>
    <p>Full Stack Developer Pemula</p>
    <nav>
      <a href="#tentang">Tentang</a>
      <a href="#skill">Skill</a>
      <a href="#proyek">Proyek</a>
      <a href="#kontak">Kontak</a>
    </nav>
  </header>
  <main>
    <section id="tentang">...</section>
    <section id="skill">...</section>
    <section id="proyek">...</section>
    <section id="kontak">...</section>
  </main>
  <footer><p>© 2026 Nama Kamu</p></footer>
</body>`,
      penjelasan: 'Kerangka portfolio final. Isi setiap section dengan konten terbaikmu.'
    }
  ],
  latihan: `**MISI PROYEK (~60 menit, bisa dicicil 2 hari):**

1. Buat \`index.html\` portfolio sesuai brief
2. Gunakan ulang kode dari hari 1-9 — ini latihan refactoring!
3. Push ke GitHub (kalau sudah punya akun) atau simpan lokal dulu
4. Buka di HP — pastikan tidak ada yang rusak
5. Minta teman/keluarga lihat — apakah jelas isinya?

**Checklist boss:**
- [ ] Hero section dengan CTA
- [ ] Tentang + foto
- [ ] Keahlian (list + tabel)
- [ ] Min. 3 project card
- [ ] Kontak + form
- [ ] Footer
- [ ] Semua anchor nav berfungsi
- [ ] Semua img punya alt
- [ ] Satu h1, heading berurutan
- [ ] Form berlabel lengkap`,
  tantangan: 'Bonus XP: tambahkan halaman kedua \`proyek-detail.html\` yang ditautkan dari project card — multi-page site!',
  subTugas: [
    'Baca brief & rubrik proyek',
    'Buat kerangka index.html (header/main/footer)',
    'Isi hero section',
    'Isi tentang + keahlian',
    'Isi section proyek (min. 3 card)',
    'Buat form kontak',
    'Footer + polish akhir',
    'Self-review dengan rubrik',
  ],
  referensi: [
    { judul: 'Contoh portfolio HTML sederhana', url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML' },
    { judul: 'Checklist aksesibilitas web', url: 'https://webaim.org/standards/wcag/checklist' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><title>Portfolio Saya</title></head>
<body>
  <header><h1>Nama Kamu</h1><p>Web Developer</p></header>
  <main>
    <section id="tentang"><h2>Tentang</h2><p>...</p></section>
  </main>
  <footer><p>© 2026</p></footer>
</body></html>`,
    starterCSS: '', starterJS: '',
  },
}),

]);
