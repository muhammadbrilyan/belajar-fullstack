/* ============================================================
   FASE 3 — JavaScript (Hari 26-37) — konten lengkap
   ============================================================ */
CQ_DAYS(3, [

/* ---------- HARI 26 ---------- */
CQ_DAY({
  hari: 26,
  judul: 'JavaScript Intro & Variabel',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Pengenalan JavaScript: apa itu, di mana ditulis, dan variabel let/const/var.',
  teori: `
## JavaScript = bahasa yang menghidupkan web

HTML = struktur, CSS = tampilan, **JavaScript = perilaku**. Semua yang interaktif di web — tombol, form, animasi, game — digerakkan JavaScript.

### JS bisa jalan di mana?

- **Browser** — langsung di halaman web (kamu di sini!)
- **Node.js** — di server/backend (Fase 10+)
- **Mobile & desktop** — React Native, Electron

### Cara menulis JS pertama

**Di browser (DevTools):** tekan \`F12\` → tab Console → ketik:

\`\`\`js
console.log("Halo dunia!");
\`\`\`

**Di HTML:**

\`\`\`html
<script>
  console.log("Halo dunia!");
</script>
\`\`\`

**File terpisah (cara yang benar):**

\`\`\`html
<script src="script.js"></script>
\`\`\`

### Variabel: wadah menyimpan data

\`\`\`js
let nama = "Raka";        // bisa diubah
const XP = 50;            // TIDAK bisa diubah
var umur = 20;            // cara lama — hindari!
\`\`\`

| Keyword | Bisa diubah? | Scope | Kapan dipakai |
|---------|-------------|-------|---------------|
| \`let\` | Ya | Blok | Hampir selalu |
| \`const\` | Tidak | Blok | Default pilihan! |
| \`var\` | Ya | Fungsi | ❌ Hindari, sudah usang |

> **Aturan emas modern:** pakai \`const\` secara default, \`let\` hanya kalau nilainya benar-benar berubah. Hampir tidak pernah pakai \`var\`.

### Output ke user

\`\`\`js
alert("Popup!");                    // popup — jarang dipakai
console.log("Debug info");           // console browser
console.log("Nama:", nama, "XP:", XP); // bisa banyak argumen
\`\`\`

Nanti kita akan menampilkan output ke halaman pakai **DOM** (hari 34).
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Variabel & output ===
const nama = "Raka";
let xp = 50;
const level = 2;

xp = xp + 50;                    // ubah nilai → let
console.log("Halo", nama);
console.log("XP:", xp, "| Level:", level);

// const TIDAK bisa diubah:
// level = 3;  // ❌ Error!

// Template literal (backtick) — string modern
console.log(\`\${nama} naik ke level \${level}!\`);

// Tipe data dasar
console.log(typeof nama);   // "string"
console.log(typeof xp);     // "number"
console.log(typeof true);   // "boolean"`,
      penjelasan: 'Variabel, reassignment, template literal, dan typeof — fondasi JS.'
    },
    {
      bahasa: 'html',
      kode: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>JS Pertama</title></head>
<body>
  <h1>Halo!</h1>
  <script>
    const pesan = "JavaScript pertamaku jalan!";
    console.log(pesan);
    // Nanti: document.body.style.background = "#FDF3E1";
  </script>
</body>
</html>`,
      penjelasan: 'Script tag di akhir body. Buka DevTools (F12) → Console untuk lihat output.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Buka playground mode JavaScript
2. Buat variabel: \`nama\`, \`umur\`, \`sukaCoding\` (boolean)
3. Log semua variabel dengan console.log
4. Coba ubah nilai variabel let — lihat bedanya dengan const
5. Buat template literal: \`Halo \${nama}, umur \${umur} tahun!\`
6. Cek typeof tiap variabel

**Target:** paham let vs const dan bisa menulis variabel tanpa error.`,
  tantangan: 'Buat "variabel calculator": \`harga\`, \`jumlah\`, \`total\` — hitung total belanja dan log hasilnya dengan template literal.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami let vs const vs var',
    'Buat 3 variabel dengan tipe berbeda',
    'Gunakan template literal untuk output',
    'Tulis satu catatan: kenapa var dihindari',
  ],
  referensi: [
    { judul: 'MDN — Variabel & konstanta', url: 'https://developer.mozilla.org/id/docs/Learn/JavaScript/First_steps/Variables' },
    { judul: 'javascript.info — Variabel', url: 'https://javascript.info/variables' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === JavaScript pertamamu ===
// Latihan: buat variabel & log outputnya

const nama = "Raka";
let xp = 50;
let level = 2;
const sukaCoding = true;

// Ubah nilai (let bisa diubah)
xp = xp + 50;
level = level + 1;

// Output dengan console.log
console.log("Nama:", nama);
console.log("XP:", xp);
console.log("Level:", level);
console.log("Suka coding?", sukaCoding);

// Template literal — string modern
console.log(\`\${nama} sekarang di level \${level} dengan \${xp} XP!\`);

// Cek tipe data
console.log("Tipe nama:", typeof nama);
console.log("Tipe xp:", typeof xp);
console.log("Tipe sukaCoding:", typeof sukaCoding);

// === COBA SENDIRI ===
// 1. Buat variabel baru
// 2. Hitung sesuatu
// 3. Log hasilnya
`,
  },
}),

/* ---------- HARI 27 ---------- */
CQ_DAY({
  hari: 27,
  judul: 'Tipe Data',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'String, number, boolean, null, undefined, array, object — semua tipe data JavaScript.',
  teori: `
## Semua yang JS simpan punya tipe

### Primitif (nilai tunggal)

\`\`\`js
"teks"        // string
42            // number (integer)
3.14          // number (float)
true          // boolean
null          // sengaja kosong
undefined     // belum diisi
Symbol()      // unik (jarang dipakai)
\`\`\`

### String

\`\`\`js
let kota = "Jakarta";
let hobi = 'coding';
let multi = \`baris 1
baris 2\`;            // backtick = multi-line + \${}

kota.length;                    // 7
kota.toUpperCase();             // "JAKARTA"
kota.toLowerCase();             // "jakarta"
kota.slice(0, 3);               // "Jak"
kota.includes("Jak");           // true
"Halo Dunia".split(" ");        // ["Halo", "Dunia"]
\`\`\`

### Number

\`\`\`js
42
42.5
1e3            // 1000
NaN            // Not a Number — hasil operasi gagal
Infinity       // tak hingga

Math.floor(4.7);   // 4 — bulat ke bawah
Math.ceil(4.2);    // 5 — bulat ke atas
Math.round(4.5);   // 5
Math.random();     // 0 sampai <1
Math.max(3, 7);    // 7
\`\`\`

### Boolean

\`\`\`js
true, false
!true             // false — negasi
1 == true         // true (longgar)
1 === true        // false (ketat — beda tipe!)
\`\`\`

> **Penting:** \`===\` (strict) membandingkan nilai DAN tipe. \`==\` hanya nilai — sering jadi sumber bug. SELALU pakai \`===\`.

### null vs undefined

- \`undefined\` — variabel belum diisi
- \`null\` — sengaja dikosongkan programmer

\`\`\`js
let a;              // undefined
a = null;           // null — disengaja
\`\`\`
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Mainan tipe data ===
const nama = "Raka";
const umur = 20;
const tinggi = 1.75;
const sudahMakan = true;
const pacar = null;
let belumDiisi;      // undefined

console.log("Panjang nama:", nama.length);
console.log("Nama besar:", nama.toUpperCase());
console.log("Umur + 5:", umur + 5);
console.log("Tinggi dibulatkan:", Math.round(tinggi * 100) / 100);
console.log("Random 1-100:", Math.floor(Math.random() * 100) + 1);

// Strict equality
console.log(1 === 1);      // true
console.log(1 === "1");    // false — beda tipe!
console.log("1" == 1);     // true — longgar, hindari!

// Type conversion
console.log(Number("42"));    // 42
console.log(String(42));      // "42"
console.log(Boolean(0));      // false
console.log(Boolean(""));     // false`,
      penjelasan: 'Semua tipe data primitif + konversi + strict equality.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Buat variabel: nama, umur, tinggi, hobi (array nanti), sudahMinum
2. Log panjang nama, nama uppercase
3. Hitung umur + 10 dan log
4. Bandingkan 5 === "5" dan 5 == "5" — lihat bedanya
5. Coba Math.floor, Math.ceil, Math.round pada 4.7, 4.2, 4.5
6. Konversi "123" ke number dan log typeof-nya

**Target:** bisa membedakan string vs number dan tahu kapan pakai ===.`,
  tantangan: 'Buat "tip calculator": harga (number), jumlah (string dari input nanti), total = harga * Number(jumlah). Log hasilnya.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami string, number, boolean, null, undefined',
    'Gunakan Math functions',
    'Latihan strict equality ===',
    'Tulis satu catatan: kenapa == berbahaya',
  ],
  referensi: [
    { judul: 'MDN — Tipe data JS', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Data_structures' },
    { judul: 'javascript.info — Tipe data', url: 'https://javascript.info/types' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Tipe data JavaScript ===
const nama = "Raka";
const umur = 20;
const tinggi = 1.75;
const sudahMakan = true;
const pacar = null;

// String methods
console.log("Nama:", nama);
console.log("Panjang:", nama.length);
console.log("Uppercase:", nama.toUpperCase());
console.log("Slice(0,3):", nama.slice(0, 3));

// Number
console.log("Umur + 5:", umur + 5);
console.log("Tinggi * 2:", tinggi * 2);
console.log("Round:", Math.round(tinggi));
console.log("Random 1-10:", Math.floor(Math.random() * 10) + 1);

// Boolean & equality
console.log("true === true:", true === true);
console.log("1 === '1':", 1 === '1');  // false — beda tipe
console.log("1 == '1':", 1 == '1');    // true — longgar!

// Type conversion
console.log("Number('42'):", Number("42"));
console.log("String(42):", String(42));
console.log("typeof 'text':", typeof "text");
console.log("typeof 42:", typeof 42);

// === COBA ===
// Ganti nilai variabel, coba method string lain
`,
  },
}),

/* ---------- HARI 28 ---------- */
CQ_DAY({
  hari: 28,
  judul: 'Operator',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Operator matematika, perbandingan, logika, dan assignment — alat hitung JavaScript.',
  teori: `
## Operator = simbol untuk operasi

### Matematika

\`\`\`js
10 + 5    // 15
10 - 5    // 5
10 * 5    // 50
10 / 5    // 2
10 % 3    // 1 — sisa bagi (modulus)
10 ** 2   // 100 — pangkat
\`\`\`

### Assignment (penyingkatan)

\`\`\`js
let x = 10;
x += 5;    // x = x + 5 → 15
x -= 3;    // x = 12
x *= 2;    // x = 24
x++;       // x = 25 — increment
x--;       // x = 24 — decrement
\`\`\`

### Perbandingan

\`\`\`js
5 > 3      // true
5 < 3      // false
5 >= 5     // true
5 <= 4     // false
5 === 5    // true — strict (value + type)
5 !== 3    // true — not equal
\`\`\`

### Logika

\`\`\`js
true && false   // false — AND
true || false   // true  — OR
!true           // false — NOT
\`\`\`

### Operator string

\`\`\`js
"Halo" + " Dunia"        // "Halo Dunia" — concat
\`Halo \${nama}\`          // template literal
"abc" + 123              // "abc123" — number jadi string!
\`\`\`

### Operator ternary (if satu baris)

\`\`\`js
let status = umur >= 17 ? "Dewasa" : "Anak";
//     kondisi ? jika_true : jika_false
\`\`\`

> **Hati-hati:** \`"5" + 5\` = \`"55"\` (string concat!), tapi \`"5" - 2\` = \`3\` (JS otomatis konversi). Pakai \`Number()\` kalau ragu.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Kalkulator XP ===
let xp = 100;
const questSelesai = 3;
const bonus = 50;

// Matematika
let totalXP = xp + (questSelesai * 50) + bonus;
console.log("Total XP:", totalXP);   // 300

// Modulus — sisa bagi
console.log("Sisa 10 / 3:", 10 % 3);  // 1

// Perbandingan
console.log("XP cukup?", totalXP >= 200);  // true

// Logika
const punyaKunci = true;
const sudahLogin = false;
console.log("Bisa masuk?", punyaKunci && sudahLogin);  // false
console.log("Atau tamu?", punyaKunci || sudahLogin);  // true

// Ternary
const level = totalXP >= 500 ? "Expert" : totalXP >= 200 ? "Intermediate" : "Beginner";
console.log("Level:", level);

// Increment
let hari = 1;
hari++; console.log("Hari:", hari);  // 2
hari += 7; console.log("Minggu depan:", hari);  // 9`,
      penjelasan: 'Semua operator dalam konteks game: XP, level, hari.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Hitung total belanja: harga * jumlah + pajak (10%)
2. Cek sisa bagi: apakah 100 habis dibagi 7? (100 % 7 === 0)
3. Logika: "bisa main?" jika punyaKunci && (sudahLogin || tamu)
4. Ternary: status "HEBAT" jika skor >= 90, "OK" jika >= 70, "COBA LAGI" lainnya
5. Increment counter hari dari 1 sampai 5

**Target:** paham semua operator dan bisa menggunakannya dalam ekspresi.`,
  tantangan: 'Buat "BMI calculator": berat / (tinggi * tinggi). Log kategori: <18.5 kurus, 18.5-25 normal, >25 overweight.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami operator matematika & assignment',
    'Pahami perbandingan & strict equality',
    'Pahami logika && || !',
    'Tulis satu catatan: kapan pakai ternary vs if',
  ],
  referensi: [
    { judul: 'MDN — Operators', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Operators' },
    { judul: 'javascript.info — Operator', url: 'https://javascript.info/operators' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Operator JavaScript ===
let xp = 100;
const questSelesai = 3;
const bonus = 50;

// Matematika
let totalXP = xp + (questSelesai * 50) + bonus;
console.log("Total XP:", totalXP);  // 300

// Modulus
console.log("100 % 7:", 100 % 7);    // 2
console.log("100 % 5:", 100 % 5);    // 0 — habis dibagi!

// Perbandingan & logika
console.log("XP >= 200?", totalXP >= 200);       // true
console.log("XP < 50?", totalXP < 50);           // false
console.log("Kunci && login:", true && false);  // false
console.log("Kunci || tamu:", true || false);   // true

// Ternary
const level = totalXP >= 500 ? "Expert" : totalXP >= 200 ? "Intermediate" : "Beginner";
console.log("Level:", level);  // "Intermediate"

// Increment
let hari = 1;
console.log("Hari ini:", hari++);  // 1 (post-increment)
console.log("Besok:", ++hari);     // 3 (pre-increment)

// === COBA ===
// Hitung: harga 15000 * 3 + pajak 10%
// Cek: apakah 100 habis dibagi 8?
`,
  },
}),

/* ---------- HARI 29 ---------- */
CQ_DAY({
  hari: 29,
  judul: 'Conditional: if, else if, switch',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Mengambil keputusan di kode: if/else, else if, switch, dan nested conditions.',
  teori: `
## if = "kalau kondisi benar, lakukan ini"

\`\`\`js
let umur = 20;

if (umur >= 17) {
  console.log("Kamu dewasa");
} else {
  console.log("Kamu masih anak");
}
\`\`\`

### if / else if / else

\`\`\`js
let nilai = 85;

if (nilai >= 90) {
  console.log("A — Luar biasa!");
} else if (nilai >= 80) {
  console.log("B — Bagus!");
} else if (nilai >= 70) {
  console.log("C — Cukup");
} else {
  console.log("D — Perlu belajar lagi");
}
\`\`\`

### Kondisi majemuk

\`\`\`js
let punyaKunci = true;
let sudahLogin = true;

if (punyaKunci && sudahLogin) {
  console.log("Masuk dungeon!");
}

if (umur < 13 || umur > 60) {
  console.log("Diskon khusus!");
}
\`\`\`

### Truthy & Falsy

Nilai yang dianggap **false** dalam if:

\`\`\`js
false, 0, "", null, undefined, NaN
\`\`\`

Semua lainnya **true** — termasuk \`"0"\`, \`[]\`, \`{}\` (array & object kosong tetap true!).

\`\`\`js
let nama = "";
if (nama) {
  console.log("Nama ada");
} else {
  console.log("Nama kosong!");  // ini yang jalan
}
\`\`\`

### switch — untuk banyak kondisi tetap

\`\`\`js
let hari = "Senin";

switch (hari) {
  case "Senin":
    console.log("Hari belajar!");
    break;
  case "Jumat":
    console.log("Jumat berkah!");
    break;
  default:
    console.log("Hari biasa");
}
\`\`\`

> **Tips:** pakai if/else untuk kondisi kompleks, switch untuk nilai tetap (hari, level, menu). Jangan lupa \`break\` di setiap case!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Sistem Level Game ===
function cekLevel(xp) {
  if (xp >= 1000) return "Legend";
  if (xp >= 500)  return "Expert";
  if (xp >= 200)  return "Intermediate";
  if (xp >= 50)   return "Beginner";
  return "Newbie";
}

console.log("1000 XP:", cekLevel(1000));  // "Legend"
console.log("500 XP:", cekLevel(500));    // "Expert"
console.log("30 XP:", cekLevel(30));     // "Newbie"

// === Status quest ===
function statusQuest(selesai, deadline) {
  if (selesai) return "✅ Selesai";
  if (deadline < Date.now()) return "⏰ Terlambat";
  return "🔥 Sedang dikerjakan";
}

console.log(statusQuest(true));           // ✅ Selesai
console.log(statusQuest(false, Date.now() - 1000));  // ⏰ Terlambat`,
      penjelasan: 'if/else if untuk range nilai + fungsi yang mengembalikan status.'
    },
    {
      bahasa: 'javascript',
      kode: `// === Switch untuk menu ===
let pilihan = "bantu";

switch (pilihan) {
  case "mulai":
    console.log("Quest dimulai!");
    break;
  case "bantu":
    console.log("NPC memberimu item...");
    break;
  case "skip":
    console.log("Kamu skip quest.");
    break;
  default:
    console.log("Perintah tidak dikenal");
}

// === Nested if ===
let cuaca = "hujan";
let punyaPayung = true;

if (cuaca === "hujan") {
  if (punyaPayung) {
    console.log("Bawa payung, aman!");
  } else {
    console.log("Beli payung dulu!");
  }
} else {
  console.log("Cuaca cerah, santai!");
}`,
      penjelasan: 'Switch untuk menu perintah + nested if untuk keputusan berlapis.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Buat fungsi \`grade(nilai)\` yang return A/B/C/D berdasarkan range
2. Cek "bisa diskon?" jika member === true && umur < 18
3. Switch hari dalam seminggu → pesan motivasi berbeda
4. Nested if: cuaca (cerah/hujan/berawan) + punyaPayung → saran aktivitas
5. Truthy test: log hasil if untuk 0, "", null, [], {}

**Target:** bisa menulis logika keputusan yang benar dan readable.`,
  tantangan: 'Buat "traffic light" — warna lampu (merah/kuning/hijau) menentukan aksi: berhenti/bersiap/jalan. Pakai switch.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami if/else if/else',
    'Pahami truthy & falsy',
    'Pahami switch + break',
    'Tulis satu catatan: if vs switch — kapan pakai mana',
  ],
  referensi: [
    { judul: 'MDN — if...else', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Statements/if...else' },
    { judul: 'javascript.info — Kondisi', url: 'https://javascript.info/ifelse' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Conditional JavaScript ===

// Fungsi cek level
function cekLevel(xp) {
  if (xp >= 1000) return "Legend";
  if (xp >= 500)  return "Expert";
  if (xp >= 200)  return "Intermediate";
  if (xp >= 50)   return "Beginner";
  return "Newbie";
}

console.log("30 XP:", cekLevel(30));     // Newbie
console.log("250 XP:", cekLevel(250));   // Intermediate
console.log("800 XP:", cekLevel(800));   // Expert

// Status dengan kondisi majemuk
function bisaMain(punyaKunci, sudahLogin, tamu) {
  if (punyaKunci && (sudahLogin || tamu)) {
    return "🎮 Bisa main!";
  }
  return "🔒 Belum bisa";
}

console.log(bisaMain(true, true, false));   // Bisa main
console.log(bisaMain(true, false, true));   // Bisa main (tamu)
console.log(bisaMain(false, true, false));  // Belum bisa

// Switch hari
const hari = "Jumat";
switch (hari) {
  case "Senin": console.log("Semangat! Hari baru."); break;
  case "Jumat": console.log("Jumat berkah! 🎉"); break;
  case "Sabtu": console.log("Weekend! Istirahat atau coding?"); break;
  default: console.log("Hari biasa, tetap semangat!");
}

// Truthy/Falsy test
console.log("if(0):", 0 ? "true" : "false");       // false
console.log("if(''):", "" ? "true" : "false");     // false
console.log("if([]):", [] ? "true" : "false");     // true!
console.log("if(null):", null ? "true" : "false"); // false

// === COBA ===
// Buat fungsi grade(nilai) → A/B/C/D
`,
  },
}),

/* ---------- HARI 30 ---------- */
CQ_DAY({
  hari: 30,
  judul: 'Loops: for, while, forEach',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Perulangan kode: for, while, do-while, dan method array seperti forEach/map.',
  teori: `
## Loop = ulangi instruksi berkali-kali

### for — paling umum

\`\`\`js
for (let i = 0; i < 5; i++) {
  console.log("Iterasi ke-" + i);
}
// i = 0,1,2,3,4 → 5 kali
\`\`\`

Struktur: \`initialization; condition; increment\`

### while — selama kondisi benar

\`\`\`js
let nyawa = 3;
while (nyawa > 0) {
  console.log("Nyawa:", nyawa);
  nyawa--;
}
// Output: 3, 2, 1
\`\`\`

### do...while — jalankan dulu baru cek

\`\`\`js
let i = 0;
do {
  console.log(i);
  i++;
} while (i < 3);
// Output: 0, 1, 2 — dijamin jalan minimal 1x
\`\`\`

### Loop pada array

\`\`\`js
let hari = ["Senin", "Selasa", "Rabu"];

// for biasa
for (let i = 0; i < hari.length; i++) {
  console.log(hari[i]);
}

// for...of — paling modern & readable
for (const h of hari) {
  console.log(h);
}

// forEach — method array
hari.forEach(function(h, index) {
  console.log(index + ": " + h);
});
\`\`\`

### break & continue

\`\`\`js
for (let i = 0; i < 10; i++) {
  if (i === 5) break;      // berhenti total
  if (i % 2 === 0) continue; // skip bilangan genap
  console.log(i);          // 1, 3 (5 tidak sampai)
}
\`\`\`

> **Tips:** pakai \`for...of\` untuk array, \`for\` klasik untuk index/control, \`forEach/map/filter\` untuk transformasi (besok di array).
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === FizzBuzz klasik ===
for (let i = 1; i <= 20; i++) {
  if (i % 15 === 0) {
    console.log(i + ": FizzBuzz!");
  } else if (i % 3 === 0) {
    console.log(i + ": Fizz");
  } else if (i % 5 === 0) {
    console.log(i + ": Buzz");
  } else {
    console.log(i);
  }
}

// === Loop array ===
const misi = ["Baca", "Latihan", "Catat", "Review"];
let totalWaktu = 0;

for (const m of misi) {
  console.log("Misi:", m);
}

// === Nested loop: tabel perkalian ===
for (let i = 1; i <= 5; i++) {
  let baris = "";
  for (let j = 1; j <= 5; j++) {
    baris += (i * j) + "\\t";
  }
  console.log(baris);
}`,
      penjelasan: 'FizzBuzz + loop array + nested loop — tiga pola perulangan penting.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. For loop: log angka 1 sampai 10
2. While loop: hitung mundur dari 5 ke 0
3. Loop array hari: print "Hari ke-N: [nama]"
4. For...of: jumlahkan semua angka dalam array [10, 20, 30, 40]
5. Break: loop 1-20, berhenti saat ketemu angka > 15
6. FizzBuzz: 1-30 (Fizz untuk 3, Buzz untuk 5, FizzBuzz untuk 15)

**Target:** bisa menulis loop untuk iterasi array dan kondisi break/continue.`,
  tantangan: 'Buat "persegi bintang": nested loop untuk mencetak segitiga bintang di console.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami for vs while vs for...of',
    'Buat loop array dengan index dan tanpa index',
    'Pahami break vs continue',
    'Tulis satu catatan: loop mana untuk kasus apa',
  ],
  referensi: [
    { judul: 'MDN — Loops', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Guide/Loops_and_iteration' },
    { judul: 'javascript.info — Loop', url: 'https://javascript.info/while-for' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Loops JavaScript ===

// For loop dasar
console.log("=== For loop ===");
for (let i = 1; i <= 5; i++) {
  console.log("Iterasi", i);
}

// While loop
console.log("\\n=== While loop ===");
let nyawa = 3;
while (nyawa > 0) {
  console.log("Nyawa:", nyawa);
  nyawa--;
}

// For...of pada array
console.log("\\n=== For...of array ===");
const misi = ["Baca materi", "Coba kode", "Tulis catatan"];
for (const m of misi) {
  console.log("✅", m);
}

// Jumlahkan array
console.log("\\n=== Jumlah array ===");
const angka = [10, 20, 30, 40];
let total = 0;
for (const n of angka) {
  total += n;
}
console.log("Total:", total);  // 100

// Break & continue
console.log("\\n=== Break & continue ===");
for (let i = 1; i <= 10; i++) {
  if (i === 5) break;
  if (i % 2 === 0) continue;
  console.log("Ganjil:", i);  // 1, 3
}

// FizzBuzz mini (1-15)
console.log("\\n=== FizzBuzz ===");
for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log(i, "FizzBuzz!");
  else if (i % 3 === 0) console.log(i, "Fizz");
  else if (i % 5 === 0) console.log(i, "Buzz");
  else console.log(i);
}

// === COBA ===
// Loop 1-100, hanya log kelipatan 10
`,
  },
}),

/* ---------- HARI 31 ---------- */
CQ_DAY({
  hari: 31,
  judul: 'Functions',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Fungsi: deklarasi, parameter, return, arrow function, dan scope — reusable code blocks.',
  teori: `
## Function = blok kode yang bisa dipanggil ulang

### Deklarasi fungsi

\`\`\`js
function sapa(nama) {
  return "Halo, " + nama + "!";
}

console.log(sapa("Raka"));  // "Halo, Raka!"
console.log(sapa("Sari"));  // "Halo, Sari!"
\`\`\`

### Parameter & return

\`\`\`js
function tambah(a, b) {
  return a + b;   // kembalikan hasil
}

let hasil = tambah(5, 3);  // 8
\`\`\`

- **Parameter** = input fungsi (di dalam kurung)
- **return** = output fungsi (keluar dari fungsi)
- Tanpa return → fungsi return \`undefined\`

### Arrow function (modern)

\`\`\`js
const tambah = (a, b) => {
  return a + b;
};

// Versi singkat (implicit return)
const kali = (a, b) => a * b;

// Satu parameter tanpa kurung
const dobel = n => n * 2;
\`\`\`

### Default parameter

\`\`\`js
function sapa(nama = "Petualang") {
  return "Halo, " + nama;
}
sapa();        // "Halo, Petualang"
sapa("Raka");  // "Halo, Raka"
\`\`\`

### Scope: variabel punya "wilayah"

\`\`\`js
const global = "Semua bisa akses";

function tes() {
  const lokal = "Hanya di dalam fungsi";
  console.log(global);  // ✅ bisa akses global
  console.log(lokal);   // ✅ bisa akses lokal
}

console.log(lokal);  // ❌ Error! tidak ada di luar
\`\`\`

> **Praktik baik:** fungsi kecil yang melakukan SATU hal. Nama fungsi menjelaskan apa yang dilakukan: \`hitungTotal()\`, \`tampilkanPeringatan()\`, \`formatTanggal()\`.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Fungsi untuk game ===
function hitungXP(hariSelesai, bonus = 0) {
  return hariSelesai * 50 + bonus;
}

function naikLevel(xp, levelSekarang) {
  if (xp >= levelSekarang * 200) {
    return levelSekarang + 1;
  }
  return levelSekarang;
}

function formatWaktu(detik) {
  const m = Math.floor(detik / 60);
  const s = detik % 60;
  return \`\${m} menit \${s} detik\`;
}

// Arrow functions
const kalimatMotivasi = () => "Kamu pasti bisa! 💪";
const kaliDua = n => n * 2;
const sapaUser = (nama = "Petualang") => \`Selamat datang, \${nama}!\`;

// Test
console.log("XP hari ini:", hitungXP(3, 50));   // 200
console.log("Level baru:", naikLevel(450, 2)); // 3
console.log("Waktu:", formatWaktu(125));       // "2 menit 5 detik"
console.log(sapaUser("Raka"));                 // "Selamat datang, Raka!"`,
      penjelasan: 'Fungsi dengan default parameter, return, dan arrow function.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Buat fungsi \`hitungDiskon(harga, persen)\` → return harga setelah diskon
2. Buat arrow function \`isGenap(n)\` → return true jika n habis dibagi 2
3. Buat fungsi \`hitungUmur(tahunLahir, tahunSekarang)\` → return umur
4. Buat fungsi dengan default parameter: \`sapa(nama = "Kamu")\`
5. Buat fungsi \`daftarNilai(...angka)\` yang menjumlahkan semua argumen

**Target:** bisa menulis fungsi reusable dengan parameter & return value.`,
  tantangan: 'Buat "fungsi pembuat fungsi": \`buatSalam(sapaan)\` yang return fungsi baru \`(nama) => sapaan + ", " + nama\`.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami parameter, return, default parameter',
    'Pahami function declaration vs arrow function',
    'Pahami scope lokal vs global',
    'Tulis satu catatan: kapan pakai function vs arrow',
  ],
  referensi: [
    { judul: 'MDN — Functions', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Guide/Functions' },
    { judul: 'javascript.info — Fungsi', url: 'https://javascript.info/function-basics' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Functions JavaScript ===

// Function declaration
function hitungXP(hariSelesai, bonus = 0) {
  return hariSelesai * 50 + bonus;
}

// Arrow function
const kaliDua = n => n * 2;
const sapaUser = (nama = "Petualang") => \`Selamat datang, \${nama}!\`;

// Fungsi dengan multiple return
function cekStatus(xp) {
  if (xp >= 1000) return "Legend 🏆";
  if (xp >= 500) return "Expert ⭐";
  if (xp >= 100) return "Intermediate 🔥";
  return "Beginner 🌱";
}

// Fungsi nested
function outer() {
  function inner() {
    return "Hello dari inner!";
  }
  return inner();
}

// Test
console.log("XP 3 hari + bonus:", hitungXP(3, 50));  // 200
console.log("Kali dua 21:", kaliDua(21));           // 42
console.log(sapaUser("Raka"));                      // Selamat datang, Raka!
console.log("Status 600 XP:", cekStatus(600));      // Expert ⭐
console.log(outer());                               // Hello dari inner!

// === COBA ===
// Buat fungsi hitungDiskon(harga, persen)
// Buat arrow function isGenap(n)
`,
  },
}),

/* ---------- HARI 32 ---------- */
CQ_DAY({
  hari: 32,
  judul: 'Arrays',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Array: membuat, mengakses, dan memanipulasi list data dengan method powerful.',
  teori: `
## Array = list data berurutan

\`\`\`js
let buah = ["apel", "jeruk", "mangga"];

buah[0];          // "apel" — index mulai dari 0!
buah.length;      // 3
buah.push("anggur");  // tambah di akhir → ["apel","jeruk","mangga","anggur"]
buah.pop();           // hapus terakhir
buah.unshift("pisang"); // tambah di awal
buah.shift();         // hapus pertama
buah.indexOf("jeruk"); // 1
buah.includes("mangga"); // true
\`\`\`

### Method penting

**forEach — iterasi:**

\`\`\`js
const angka = [1, 2, 3];
angka.forEach(n => console.log(n * 2));  // 2, 4, 6
\`\`\`

**map — transformasi:**

\`\`\`js
const dobel = angka.map(n => n * 2);  // [2, 4, 6] — array BARU
\`\`\`

**filter — saring:**

\`\`\`js
const genap = angka.filter(n => n % 2 === 0);  // [2]
\`\`\`

**reduce — akumulasi:**

\`\`\`js
const total = angka.reduce((acc, n) => acc + n, 0);  // 6
\`\`\`

**find / findIndex:**

\`\`\`js
const misi = [
  { nama: "Baca", selesai: true },
  { nama: "Latihan", selesai: false },
];
misi.find(m => m.selesai);        // { nama: "Baca", selesai: true }
misi.findIndex(m => !m.selesai);  // 1
\`\`\`

### Spread & destructuring array

\`\`\`js
const a = [1, 2, 3];
const b = [...a, 4, 5];  // [1,2,3,4,5] — copy + tambah

const [pertama, kedua] = a;  // pertama=1, kedua=2
\`\`\`

> **Penting:** array method seperti map/filter/reduce mengembalikan array BARU — array asli tidak berubah (immutable pattern).
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Array of objects: data game ===
const players = [
  { nama: "Raka", level: 5, xp: 450 },
  { nama: "Sari", level: 8, xp: 720 },
  { nama: "Budi", level: 3, xp: 180 },
];

// Akses
console.log("Player pertama:", players[0].nama);  // "Raka"
console.log("Total players:", players.length);     // 3

// map — ambil nama saja
const namaList = players.map(p => p.nama);
console.log(namaList);  // ["Raka","Sari","Budi"]

// filter — player level > 4
const pro = players.filter(p => p.level > 4);
console.log("Pro players:", pro.length);  // 2

// reduce — total XP semua player
const totalXP = players.reduce((sum, p) => sum + p.xp, 0);
console.log("Total XP:", totalXP);  // 1350

// find — cari player level tertinggi
const champion = players.reduce((max, p) => p.xp > max.xp ? p : max);
console.log("Champion:", champion.nama);  // "Sari"

// push & sort
players.push({ nama: "Dewi", level: 6, xp: 500 });
players.sort((a, b) => b.xp - a.xp);  // urut XP tertinggi
console.log("Top:", players[0].nama);  // "Sari"`,
      penjelasan: 'Array of objects + semua method penting dalam konteks game.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Buat array \`belanjaan = ["susu", "roti", "telur"]\`
2. Tambah "kopi" dengan push, hapus "roti" dengan splice
3. map: ubah array angka [1,2,3,4,5] → kuadrat
4. filter: dari array [1..10] ambil hanya kelipatan 3
5. reduce: jumlahkan [10, 20, 30, 40, 50]
6. Array objects: buat 3 produk {nama, harga, stok} — filter stok > 0

**Target:** mahir menggunakan map/filter/reduce untuk transformasi data.`,
  tantangan: 'Buat "leaderboard": array player objects, sort by XP desc, tampilkan top 3 dengan map ke format string.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami array creation & access',
    'Pahami push/pop/shift/unshift',
    'Pahami map/filter/reduce/find',
    'Tulis satu catatan: method array immutable vs mutable',
  ],
  referensi: [
    { judul: 'MDN — Arrays', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Global_Objects/Array' },
    { judul: 'javascript.info — Array', url: 'https://javascript.info/array-methods' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Arrays JavaScript ===

// Array dasar
const buah = ["apel", "jeruk", "mangga"];
console.log("Buah[0]:", buah[0]);       // apel
console.log("Jumlah:", buah.length);    // 3

// Mutasi
buah.push("anggur");
console.log("Setelah push:", buah);
buah.pop();
console.log("Setelah pop:", buah);

// Method transformasi
const angka = [1, 2, 3, 4, 5];
console.log("\\n=== map ===");
const dobel = angka.map(n => n * 2);
console.log("Dobel:", dobel);  // [2,4,6,8,10]

console.log("\\n=== filter ===");
const genap = angka.filter(n => n % 2 === 0);
console.log("Genap:", genap);  // [2,4]

console.log("\\n=== reduce ===");
const total = angka.reduce((sum, n) => sum + n, 0);
console.log("Total:", total);  // 15

// Array of objects
const players = [
  { nama: "Raka", xp: 450 },
  { nama: "Sari", xp: 720 },
  { nama: "Budi", xp: 180 },
];
console.log("\\n=== Players ===");
console.log("Nama:", players.map(p => p.nama));
const topPlayer = players.reduce((max, p) => p.xp > max.xp ? p : max);
console.log("Top XP:", topPlayer.nama, "-", topPlayer.xp);

// Sort by XP desc
players.sort((a, b) => b.xp - a.xp);
console.log("Ranking:", players.map(p => p.nama).join(", "));

// === COBA ===
// Filter angka > 3, map ke kuadrat, reduce jumlah
`,
  },
}),

/* ---------- HARI 33 ---------- */
CQ_DAY({
  hari: 33,
  judul: 'Objects',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Object: key-value pairs untuk data terstruktur — player, produk, config.',
  teori: `
## Object = data dengan nama field

\`\`\`js
const player = {
  nama: "Raka",
  level: 5,
  xp: 450,
  aktif: true,
};

player.nama;        // "Raka" — dot notation
player["level"];   // 5 — bracket notation
player.umur = 20;   // tambah property
\`\`\`

### Object methods

\`\`\`js
const player = {
  nama: "Raka",
  xp: 450,
  naikXP(jumlah) {
    this.xp += jumlah;
    console.log(this.nama + " XP: " + this.xp);
  },
  info() {
    return \`\${this.nama} — Level \${this.level}\`;
  }
};

player.naikXP(50);   // "Raka XP: 500"
console.log(player.info());
\`\`\`

### Object.keys / values / entries

\`\`\`js
const config = { tema: "gelap", suara: true, animasi: false };

Object.keys(config);    // ["tema", "suara", "animasi"]
Object.values(config);  // ["gelap", true, false]
Object.entries(config); // [["tema","gelap"], ["suara",true], ...]
\`\`\`

### Destructuring object

\`\`\`js
const { nama, level } = player;  // nama="Raka", level=5
const { tema = "terang" } = config;  // default value
\`\`\`

### Nested objects

\`\`\`js
const game = {
  player: { nama: "Raka", level: 5 },
  inventory: ["pedang", "perisai"],
  stats: { hp: 100, mp: 50 },
};

game.player.nama;      // "Raka"
game.inventory[0];     // "pedang"
game.stats.hp;         // 100
\`\`\`

> **Object vs Array:** array untuk list berurutan (index 0,1,2), object untuk data dengan field bernama. Kebanyakan data nyata = array of objects!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Object game character ===
const hero = {
  nama: "Code Knight",
  level: 5,
  xp: 450,
  inventory: ["pedang", "perisai", "potion"],
  stats: {
    hp: 100,
    mp: 50,
    attack: 25,
  },
  skill: ["Slash", "Fireball", "Heal"],
  
  naikXP(jumlah) {
    this.xp += jumlah;
    if (this.xp >= this.level * 200) {
      this.level++;
      this.stats.hp += 20;
      console.log(\`\${this.nama} naik ke level \${this.level}!\`);
    }
  },
  
  serang(target) {
    const damage = this.stats.attack + Math.floor(Math.random() * 10);
    return \`\${this.nama} menyerang \${target} sebesar \${damage} damage!\`;
  },
};

console.log(hero.serang("Slime"));
hero.naikXP(600);  // naik level!
console.log("HP:", hero.stats.hp);

// Object methods
console.log("Keys:", Object.keys(hero.stats));
console.log("Values:", Object.values(hero.stats));

// Destructuring
const { nama, level } = hero;
console.log(\`\${nama} level \${level}\`);`,
      penjelasan: 'Object kompleks dengan nested data, methods, dan this.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Buat object \`produk = { nama, harga, stok }\`
2. Tambah method \`tambahStok(jumlah)\` dan \`kurangiStok(jumlah)\`
3. Object keys/values/entries pada config object
4. Destructuring: \`const { nama, harga } = produk\`
5. Nested object: \`user = { profil: { nama, email }, settings: { tema } }\`
6. Array of objects: buat 3 produk, filter stok > 5

**Target:** paham object sebagai data terstruktur dan bisa manipulasi property-nya.`,
  tantangan: 'Buat "inventory system": object player dengan array items, method tambahItem/hapusItem/cariItem.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami object literal & property access',
    'Pahami object methods & this',
    'Pahami destructuring',
    'Tulis satu catatan: object vs array — kapan pakai mana',
  ],
  referensi: [
    { judul: 'MDN — Objects', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Guide/Working_with_Objects' },
    { judul: 'javascript.info — Object', url: 'https://javascript.info/object' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Objects JavaScript ===

const hero = {
  nama: "Code Knight",
  level: 5,
  xp: 450,
  inventory: ["pedang", "perisai", "potion"],
  stats: { hp: 100, mp: 50, attack: 25 },
  skill: ["Slash", "Fireball", "Heal"],
  
  naikXP(jumlah) {
    this.xp += jumlah;
    if (this.xp >= this.level * 200) {
      this.level++;
      this.stats.hp += 20;
      console.log(\`⬆ \${this.nama} naik ke level \${this.level}! HP +20\`);
    } else {
      console.log(\`+\${jumlah} XP → total \${this.xp} XP\`);
    }
  },
  
  serang(target) {
    const damage = this.stats.attack + Math.floor(Math.random() * 10);
    return \`⚔ \${this.nama} → \${target}: \${damage} damage!\`;
  },
  
  info() {
    return \`\${this.nama} | Lv\${this.level} | XP:\${this.xp} | HP:\${this.stats.hp}\`;
  },
};

// Test
console.log(hero.info());
console.log(hero.serang("Slime"));
hero.naikXP(100);
hero.naikXP(600);  // naik level!
console.log(hero.info());

// Object methods
console.log("\\nStats keys:", Object.keys(hero.stats));
console.log("Stats values:", Object.values(hero.stats));

// Destructuring
const { nama, level, stats } = hero;
console.log(\`\${nama} level \${level}, HP \${stats.hp}\`);

// Nested access
console.log("Inventory:", hero.inventory.join(", "));
console.log("Skills:", hero.skill.join(" / "));

// === COBA ===
// Tambah property baru: hero.element = "api"
// Buat method hero.minumPotion() → hp + 30
`,
  },
}),

/* ---------- HARI 34 ---------- */
CQ_DAY({
  hari: 34,
  judul: 'DOM Basics',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Document Object Model: mengakses dan mengubah elemen HTML dengan JavaScript.',
  teori: `
## DOM = representasi HTML sebagai object

Browser mengubah HTML menjadi **tree of objects** yang bisa dimanipulasi JavaScript.

\`\`\`
Document
 └── html
      ├── head
      │    └── title
      └── body
           ├── h1
           ├── p
           └── button
\`\`\`

### Cara memilih elemen

\`\`\`js
// getElementById — paling cepat, untuk id unik
document.getElementById("judul");

// querySelector — CSS selector, paling fleksibel
document.querySelector(".kartu");       // class pertama
document.querySelectorAll(".kartu");    // SEMUA yang cocok → NodeList

// querySelector dengan tag
document.querySelector("h1");
document.querySelector("#hero .judul"); // descendant selector!
\`\`\`

### Mengubah konten

\`\`\`js
const judul = document.querySelector("h1");

judul.textContent = "Judul Baru";   // teks saja (aman)
judul.innerHTML = "<b>Judul</b>";   // HTML (hati-hati XSS!)
\`\`\`

### Mengubah style & class

\`\`\`js
judul.style.color = "red";           // inline style
judul.style.fontSize = "24px";
judul.classList.add("aktif");        // tambah class
judul.classList.remove("aktif");     // hapus class
judul.classList.toggle("aktif");     // toggle on/off
judul.classList.contains("aktif");   // cek ada/tidak
\`\`\`

### Membuat elemen baru

\`\`\`js
const li = document.createElement("li");
li.textContent = "Item baru";
li.className = "item";
document.querySelector("ul").appendChild(li);
\`\`\`

### Parent & children

\`\`\`js
elemen.parentElement;      // parent
parent.children;           // semua anak (HTMLCollection)
elemen.nextElementSibling; // saudara berikutnya
\`\`\`

> **textContent vs innerHTML:** textContent lebih aman (tidak parse HTML). Pakai innerHTML hanya kalau memang perlu render HTML.
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>DOM</title></head>
<body>
  <h1 id="judul">Halo!</h1>
  <p class="teks">Ini paragraf.</p>
  <button id="tombol">Klik saya</button>
  <ul id="daftar">
    <li>Item 1</li>
    <li>Item 2</li>
  </ul>
  <script>
    // Pilih elemen
    const judul = document.getElementById("judul");
    const tombol = document.querySelector("#tombol");
    const daftar = document.querySelector("#daftar");
    
    // Ubah konten
    judul.textContent = "DOM-ku aktif!";
    
    // Tambah class
    judul.classList.add("judul-besar");
    
    // Buat elemen baru
    const li = document.createElement("li");
    li.textContent = "Item dari JS!";
    daftar.appendChild(li);
  </script>
</body>
</html>`,
      penjelasan: 'Contoh DOM lengkap: pilih, ubah, tambah class, buat elemen.'
    },
    {
      bahasa: 'javascript',
      kode: `// === DOM manipulation ===
const judul = document.querySelector("h1");
const tombol = document.querySelector("button");
const kartu = document.querySelector(".kartu");

// Ubah teks
judul.textContent = "Selamat Datang!";

// Ubah style langsung
kartu.style.border = "3px solid #C62828";
kartu.style.borderRadius = "12px";

// Toggle class (butuh CSS .aktif)
// tombol.addEventListener("click", () => {
//   kartu.classList.toggle("aktif");
// });

// Buat elemen dinamis
const p = document.createElement("p");
p.textContent = "Paragraf dibuat oleh JavaScript";
p.style.color = "#6B7280";
document.body.appendChild(p);

// Hapus elemen
// kartu.remove();`,
      penjelasan: 'Manipulasi DOM: textContent, style, classList, createElement.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Buat halaman dengan h1, p, button, ul
2. JS: ubah h1 textContent saat halaman load
3. JS: tambah class "highlight" ke p (styling di CSS)
4. JS: buat 3 li baru dan appendChild ke ul
5. JS: tombol yang mengubah warna background body saat diklik
6. Bonus: tombol "hapus" yang remove() elemen terakhir dari ul

**Target:** bisa memilih, mengubah, dan membuat elemen DOM dengan JavaScript.`,
  tantangan: 'Buat "dark mode toggle" — tombol yang toggle class "dark" di body, styling dark di CSS.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami DOM tree structure',
    'Pahami querySelector vs getElementById',
    'Pahami textContent vs innerHTML',
    'Tulis satu catatan: kapan pakai classList vs style langsung',
  ],
  referensi: [
    { judul: 'MDN — DOM Introduction', url: 'https://developer.mozilla.org/id/docs/Web/API/Document_Object_Model/Introduction' },
    { judul: 'javascript.info — DOM', url: 'https://javascript.info/document' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>DOM Basics</title></head>
<body>
  <main>
    <h1 id="judul">Halo Dunia!</h1>
    <p class="teks">Ini paragraf pertama.</p>
    <p class="teks">Ini paragraf kedua.</p>
    <button id="tombol">Ubah Judul</button>
    <button id="tambah">Tambah Item</button>
    <ul id="daftar">
      <li>Item 1</li>
      <li>Item 2</li>
    </ul>
  </main>
</body>
</html>`,
    starterCSS: `body { font-family: 'Montserrat', sans-serif; background: #FDF3E1; margin: 0; }
main { max-width: 600px; margin: 40px auto; padding: 24px; background: #fff; border-radius: 16px; border: 2px solid #E7E0D2; }
h1 { color: #6E0B10; }
.teks { color: #1F2937; line-height: 1.6; }
button { background: #C62828; color: #fff; border: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; margin-right: 8px; }
button:hover { background: #A31616; }
ul { padding-left: 20px; }
li { margin: 6px 0; }
`,
    starterJS: `// === DOM Basics ===
const judul = document.getElementById("judul");
const tombol = document.getElementById("tombol");
const tambah = document.getElementById("tambah");
const daftar = document.getElementById("daftar");

// Ubah judul saat load
judul.textContent = "DOM-ku aktif! 🚀";

// Tombol ubah warna
tombol.addEventListener("click", () => {
  const warna = ["#C62828", "#2EC866", "#4DA3FF", "#FFC20E"];
  const random = warna[Math.floor(Math.random() * warna.length)];
  judul.style.color = random;
});

// Tombol tambah item
let counter = 3;
tambah.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "Item " + counter;
  daftar.appendChild(li);
  counter++;
});

// Hapus item terakhir saat klik item
// daftar.addEventListener("click", (e) => {
//   if (e.target.tagName === "LI") e.target.remove();
// });
`,
  },
}),

/* ---------- HARI 35 ---------- */
CQ_DAY({
  hari: 35,
  judul: 'Events',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Event handling: click, input, submit, keyboard — membuat halaman interaktif.',
  teori: `
## Event = "sesuatu terjadi" → JavaScript merespons

### addEventListener — cara modern

\`\`\`js
const tombol = document.querySelector("button");

tombol.addEventListener("click", () => {
  console.log("Diklik!");
});
\`\`\`

### Event umum

| Event | Kapan |
|-------|-------|
| \`click\` | klik mouse / tap |
| \`dblclick\` | double click |
| \`mouseover\` | mouse masuk elemen |
| \`mouseout\` | mouse keluar |
| \`keydown\` | tombol keyboard ditekan |
| \`keyup\` | tombol keyboard dilepas |
| \`input\` | nilai input berubah |
| \`change\` | nilai input "final" (blur/submit) |
| \`submit\` | form disubmit |
| \`load\` | halaman selesai load |

### Event object

Setiap event memberikan **event object** dengan info:

\`\`\`js
tombol.addEventListener("click", (event) => {
  console.log("Target:", event.target);  // elemen yang diklik
  console.log("Tipe:", event.type);       // "click"
  console.log("Koordinat:", event.clientX, event.clientY);
});
\`\`\`

### Keyboard events

\`\`\`js
document.addEventListener("keydown", (e) => {
  console.log("Tombol:", e.key);     // "a", "Enter", "Escape"
  console.log("Ctrl?", e.ctrlKey);   // true jika Ctrl ditekan
  
  if (e.key === "Escape") {
    console.log("Escape ditekan!");
  }
});
\`\`\`

### Form events

\`\`\`js
const form = document.querySelector("form");
const input = document.querySelector("input");

input.addEventListener("input", (e) => {
  console.log("Nilai:", e.target.value);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();  // CEgah reload halaman!
  console.log("Form disubmit!");
});
\`\`\`

> **e.preventDefault()** sangat penting untuk form — tanpa ini halaman akan reload.
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Events</title></head>
<body>
  <button id="tombol">Klik saya!</button>
  <p id="status">Belum diklik.</p>
  <input id="nama" placeholder="Ketik nama...">
  <p id="sapaan"></p>
  <script>
    const tombol = document.getElementById("tombol");
    const status = document.getElementById("status");
    const input = document.getElementById("nama");
    const sapaan = document.getElementById("sapaan");
    
    let count = 0;
    tombol.addEventListener("click", () => {
      count++;
      status.textContent = "Diklik " + count + " kali!";
    });
    
    input.addEventListener("input", (e) => {
      sapaan.textContent = "Halo, " + e.target.value + "!";
    });
  </script>
</body>
</html>`,
      penjelasan: 'Click counter + live input — dua event paling dasar.'
    },
    {
      bahasa: 'javascript',
      kode: `// === Event delegation ===
// Satu listener untuk banyak elemen — efisien!
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("item")) {
    console.log("Item diklik:", e.target.textContent);
  }
});

// === Keyboard shortcuts ===
document.addEventListener("keydown", (e) => {
  // N = next, P = prev (seperti website ini!)
  if (e.key === "n" || e.key === "N") {
    console.log("Next →");
  }
  if (e.key === "p" || e.key === "P") {
    console.log("Prev ←");
  }
});

// === Form validation ===
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();  // cegah reload
  const nama = form.nama.value.trim();
  if (!nama) {
    alert("Nama wajib diisi!");
    return;
  }
  console.log("Selamat datang, " + nama + "!");
});`,
      penjelasan: 'Event delegation, keyboard shortcuts, dan form validation.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Tombol counter: klik untuk menambah angka
2. Input live: ketik nama → sapaan berubah real-time
3. Tombol "mode gelap": toggle class di body
4. Keyboard: tekan "h" untuk help, "q" untuk quit (console.log)
5. Form: input nama + submit → tampilkan sapaan (preventDefault!)
6. Mouse: hover pada kartu → ubah border color

**Target:** paham event types dan bisa membuat interaksi dasar.`,
  tantangan: 'Buat "Konami code": jika user menekan sequence ↑↑↓↓←→←→BA, tampilkan pesan rahasia!',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami addEventListener',
    'Pahami event object & preventDefault',
    'Pahami keyboard events',
    'Tulis satu catatan: event delegation vs listener per elemen',
  ],
  referensi: [
    { judul: 'MDN — Introduction to events', url: 'https://developer.mozilla.org/id/docs/Learn/JavaScript/Building_blocks/Events' },
    { judul: 'javascript.info — Events', url: 'https://javascript.info/events' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Events</title></head>
<body>
  <main>
    <h1>Event Handler</h1>
    <button id="counter">Klik: 0</button>
    <button id="warna">Ganti Warna</button>
    <p id="sapaan"></p>
    <input id="nama" placeholder="Ketik nama...">
    <p><small>Tekan tombol keyboard: N (next), P (prev), H (help)</small></p>
    <ul id="daftar">
      <li class="item">Item A</li>
      <li class="item">Item B</li>
      <li class="item">Item C</li>
    </ul>
    <p id="log"></p>
  </main>
</body>
</html>`,
    starterCSS: `body { font-family: 'Montserrat', sans-serif; background: #FDF3E1; margin: 0; }
main { max-width: 500px; margin: 40px auto; padding: 24px; background: #fff; border-radius: 16px; border: 2px solid #E7E0D2; }
h1 { color: #6E0B10; }
button { background: #C62828; color: #fff; border: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; margin: 4px 8px 4px 0; }
button:hover { background: #A31616; }
input { width: 100%; padding: 10px; border: 2px solid #E7E0D2; border-radius: 8px; font-size: 1rem; margin: 8px 0; }
.item { padding: 8px; margin: 4px 0; background: #FDF3E1; border-radius: 6px; cursor: pointer; transition: background .2s; }
.item:hover { background: #FFF6D6; }
#log { min-height: 20px; color: #6B7280; font-size: .85rem; }
`,
    starterJS: `// === Events ===
const counter = document.getElementById("counter");
const warna = document.getElementById("warna");
const sapaan = document.getElementById("sapaan");
const input = document.getElementById("nama");
const log = document.getElementById("log");
const daftar = document.getElementById("daftar");

// Click counter
let count = 0;
counter.addEventListener("click", () => {
  count++;
  counter.textContent = "Klik: " + count;
});

// Ganti warna acak
warna.addEventListener("click", () => {
  const warnaList = ["#C62828", "#2EC866", "#4DA3FF", "#FFC20E", "#8B1015"];
  document.body.style.background = warnaList[Math.floor(Math.random() * warnaList.length)];
});

// Input live
input.addEventListener("input", (e) => {
  sapaan.textContent = e.target.value ? "Halo, " + e.target.value + "!" : "";
});

// Event delegation untuk list
daftar.addEventListener("click", (e) => {
  if (e.target.classList.contains("item")) {
    log.textContent = "Kamu klik: " + e.target.textContent;
  }
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (e.key === "n" || e.key === "N") log.textContent = "→ Next";
  if (e.key === "p" || e.key === "P") log.textContent = "← Prev";
  if (e.key === "h" || e.key === "H") log.textContent = "❓ Help: N/P/H";
});
`,
  },
}),

/* ---------- HARI 36 ---------- */
CQ_DAY({
  hari: 36,
  judul: 'DOM Manipulation Lanjutan',
  jenis: 'materi',
  durasiMenit: 50,
  tujuan: 'Manipulasi DOM kompleks: traversal, innerHTML templates, dan membangun UI dinamis.',
  teori: `
## DOM lanjutan = membangun UI dinamis

### Traversal: navigasi DOM tree

\`\`\`js
const parent = document.querySelector(".list");
const children = parent.children;        // HTMLCollection
const first = parent.firstElementChild;  // anak pertama
const last = parent.lastElementChild;    // anak terakhir
const next = element.nextElementSibling; // saudara berikutnya
const prev = element.previousElementSibling;
const closest = element.closest(".kartu"); // parent terdekat yang cocok
\`\`\`

### innerHTML untuk template

\`\`\`js
const daftar = document.querySelector("#daftar");
daftar.innerHTML = "";  // kosongkan

const items = ["Apel", "Jeruk", "Mangga"];
daftar.innerHTML = items.map(item => \`<li>\${item}</li>\`).join("");
\`\`\`

### insertAdjacentHTML

\`\`\`js
element.insertAdjacentHTML("beforeend", "<p>Baru</p>");
// Positions: beforebegin, afterbegin, beforeend, afterend
\`\`\`

### Class & attribute manipulation

\`\`\`js
element.classList.add("aktif", "highlight");  // multi class
element.classList.remove("old");
element.classList.toggle("visible", condition);  // toggle dengan kondisi

// Attributes
element.setAttribute("data-id", "123");
element.getAttribute("data-id");
element.dataset.id;  // shorthand untuk data-*
\`\`\`

### Contoh: render list dinamis

\`\`\`js
const produk = [
  { nama: "Keyboard", harga: 500000 },
  { nama: "Mouse", harga: 250000 },
  { nama: "Monitor", harga: 1500000 },
];

const container = document.querySelector("#produk");

function renderProduk() {
  container.innerHTML = produk.map(p => \`
    <div class="kartu-produk">
      <h3>\${p.nama}</h3>
      <p>Rp \${p.harga.toLocaleString("id-ID")}</p>
      <button onclick="tambahKeranjang('\${p.nama}')">+ Keranjang</button>
    </div>
  \`).join("");
}

renderProduk();
\`\`\`

### Event listener cleanup

\`\`\`js
const btn = document.querySelector("button");
function handler() { console.log("Klik!"); }

btn.addEventListener("click", handler);
// Nanti untuk hapus:
// btn.removeEventListener("click", handler);
\`\`\`

> **innerHTML vs DOM methods:** innerHTML lebih cepat untuk list besar, tapi hati-hati XSS jika data dari user. Untuk data dinamis, pertimbangkan \`textContent\` atau sanitasi.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Render list dinamis ===
const produk = [
  { id: 1, nama: "Keyboard", harga: 500000, stok: 10 },
  { id: 2, nama: "Mouse", harga: 250000, stok: 25 },
  { id: 3, nama: "Monitor", harga: 1500000, stok: 5 },
];

const container = document.querySelector("#produk");

function renderProduk(filter = "") {
  const filtered = filter 
    ? produk.filter(p => p.nama.toLowerCase().includes(filter.toLowerCase()))
    : produk;
  
  container.innerHTML = filtered.map(p => \`
    <div class="kartu-produk" data-id="\${p.id}">
      <h3>\${p.nama}</h3>
      <p class="harga">Rp \${p.harga.toLocaleString("id-ID")}</p>
      <p class="stok">Stok: \${p.stok}</p>
      <button class="btn-tambah" data-id="\${p.id}">+ Keranjang</button>
    </div>
  \`).join("");
  
  // Event delegation untuk tombol
  container.querySelectorAll(".btn-tambah").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const item = produk.find(p => p.id === id);
      console.log("Tambah:", item.nama);
      // Update UI keranjang di sini
    });
  });
}

renderProduk();`,
      penjelasan: 'Render dinamis dengan innerHTML template + event delegation + dataset.'
    },
    {
      bahasa: 'html',
      kode: `<div id="produk"></div>
<input id="cari" placeholder="Cari produk..." oninput="renderProduk(this.value)">

<style>
.kartu-produk {
  border: 2px solid #E7E0D2;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  background: #fff;
}
.kartu-produk h3 { margin: 0 0 8px; color: #6E0B10; }
.harga { color: #C62828; font-weight: 700; }
.stok { color: #6B7280; font-size: .85rem; }
.btn-tambah {
  background: #C62828; color: #fff; border: none;
  padding: 8px 16px; border-radius: 8px; cursor: pointer; font-weight: 700;
}
</style>`,
      penjelasan: 'Struktur HTML + CSS untuk list produk dinamis.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Array produk {nama, harga, stok}
2. Render ke HTML dengan innerHTML template
3. Search filter: input yang filter produk real-time
4. Tombol "tambah" per produk → update counter keranjang
5. Sort button: harga rendah→tinggi, tinggi→rendah
6. Hapus produk: tombol × yang remove dari array + re-render

**Target:** membangun mini "toko" interaktif dengan DOM manipulation.`,
  tantangan: 'Buat "drag & drop" sederhana: item yang bisa di-drag antara dua list (HTML5 Drag API).',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami DOM traversal methods',
    'Pahami innerHTML vs createElement',
    'Pahami dataset & data attributes',
    'Tulis satu catatan: performa innerHTML untuk list besar',
  ],
  referensi: [
    { judul: 'MDN — Manipulating the DOM', url: 'https://developer.mozilla.org/id/docs/Web/API/Document_Object_Model/Introduction' },
    { judul: 'javascript.info — DOM Nodes', url: 'https://javascript.info/dom-nodes' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>DOM Lanjut</title></head>
<body>
  <main>
    <h1>🛒 Toko Mini</h1>
    <input id="cari" placeholder="Cari produk...">
    <div id="produk"></div>
    <div class="keranjang">
      <h3>Keranjang (<span id="count">0</span>)</h3>
      <p id="total">Total: Rp 0</p>
    </div>
  </main>
</body>
</html>`,
    starterCSS: `body { font-family: 'Montserrat', sans-serif; background: #FDF3E1; margin: 0; }
main { max-width: 700px; margin: 30px auto; padding: 24px; }
h1 { color: #6E0B10; }
input { width: 100%; padding: 12px; border: 2px solid #E7E0D2; border-radius: 10px; font-size: 1rem; margin-bottom: 20px; box-sizing: border-box; }
.kartu-produk { background: #fff; border: 2px solid #E7E0D2; border-radius: 12px; padding: 16px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; }
.kartu-produk h3 { margin: 0; color: #6E0B10; }
.harga { color: #C62828; font-weight: 700; }
.btn-tambah { background: #C62828; color: #fff; border: none; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-weight: 700; }
.keranjang { margin-top: 24px; padding: 16px; background: #fff; border: 2px solid #2EC866; border-radius: 12px; }
#total { color: #2EC866; font-weight: 700; }
`,
    starterJS: `// === DOM Manipulation Lanjut ===
const produk = [
  { id: 1, nama: "Keyboard", harga: 500000, stok: 10 },
  { id: 2, nama: "Mouse", harga: 250000, stok: 25 },
  { id: 3, nama: "Monitor", harga: 1500000, stok: 5 },
  { id: 4, nama: "Headset", harga: 350000, stok: 15 },
];

let keranjang = [];
const container = document.getElementById("produk");
const cari = document.getElementById("cari");
const count = document.getElementById("count");
const total = document.getElementById("total");

function formatRp(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

function renderProduk(filter = "") {
  const filtered = filter 
    ? produk.filter(p => p.nama.toLowerCase().includes(filter.toLowerCase()))
    : produk;
  
  container.innerHTML = filtered.map(p => \`
    <div class="kartu-produk">
      <div>
        <h3>\${p.nama}</h3>
        <span class="harga">\${formatRp(p.harga)}</span> · Stok: \${p.stok}
      </div>
      <button class="btn-tambah" data-id="\${p.id}">+ Keranjang</button>
    </div>
  \`).join("");
  
  // Event delegation
  container.querySelectorAll(".btn-tambah").forEach(btn => {
    btn.addEventListener("click", () => tambahKeranjang(parseInt(btn.dataset.id)));
  });
}

function tambahKeranjang(id) {
  const item = produk.find(p => p.id === id);
  const existing = keranjang.find(k => k.id === id);
  if (existing) {
    existing.qty++;
  } else {
    keranjang.push({ ...item, qty: 1 });
  }
  updateKeranjang();
}

function updateKeranjang() {
  const totalItem = keranjang.reduce((sum, k) => sum + k.qty, 0);
  const totalHarga = keranjang.reduce((sum, k) => sum + (k.harga * k.qty), 0);
  count.textContent = totalItem;
  total.textContent = "Total: " + formatRp(totalHarga);
}

// Search
cari.addEventListener("input", (e) => renderProduk(e.target.value));

// Initial render
renderProduk();
`,
  },
}),

/* ---------- HARI 37 — PROYEK ---------- */
CQ_DAY({
  hari: 37,
  judul: 'PROYEK: Interactive JavaScript Mini App',
  jenis: 'proyek',
  durasiMenit: 60,
  tujuan: 'Proyek Fase 3: bangun aplikasi JavaScript mini yang interaktif — To-Do, Kalkulator, atau Kuiz.',
  teori: `
## 🏆 BOSS BATTLE: Interactive Mini App

Proyek ketiga — sekarang kamu membuat aplikasi sungguhan dengan JavaScript!

### Brief Proyek

Pilih SATU dari tiga ide:

**A. To-Do App**
- Tambah/hapus/tandai selesai tugas
- Filter: semua / aktif / selesai
- Simpan ke localStorage
- Counter tugas tersisa

**B. Kalkulator**
- Operasi +, -, ×, ÷
- Display hasil real-time
- Tombol C (clear) dan ±
- Keyboard support (opsional)

**C. Kuis Interaktif**
- 5-10 pertanyaan dengan pilihan
- Skor di akhir
- Timer per soal (opsional)
- Review jawaban benar/salah

### Yang dinilai

- DOM manipulation (bukan hanya alert)
- Event handling yang benar
- State management (variabel untuk data)
- UI yang rapi & responsif
- Error handling (input kosong, dll)

> **localStorage note:** Playground sandbox memblokir localStorage demi keamanan. Di proyek nyata (file HTML lokal), localStorage berfungsi normal — coba buka file HTML-mu langsung di browser!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Contoh: To-Do App logic ===
let todos = [];
let filter = "semua";

function tambahTodo(teks) {
  if (!teks.trim()) return;  // cegah kosong
  todos.push({ id: Date.now(), teks, selesai: false });
  render();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) todo.selesai = !todo.selesai;
  render();
}

function hapusTodo(id) {
  todos = todos.filter(t => t.id !== id);
  render();
}

function render() {
  const filtered = filter === "semua" 
    ? todos 
    : filter === "aktif" 
      ? todos.filter(t => !t.selesai) 
      : todos.filter(t => t.selesai);
  
  // Render ke DOM di sini
  console.log("Todos:", filtered.length);
}`,
      penjelasan: 'Logika dasar to-do app: state, functions, filter.'
    }
  ],
  latihan: `**MISI PROYEK (~60 menit, bisa 2 hari):**

1. Pilih ide: To-Do / Kalkulator / Kuis
2. Setup HTML structure + CSS styling
3. JavaScript: state management (array/object)
4. Functions: tambah, hapus, update, render
5. Event listeners: click, input, submit
6. UI feedback: counter, status, empty state
7. (Bonus) localStorage persistence
8. (Bonus) Keyboard shortcuts

**Checklist boss:**
- [ ] Fitur utama berfungsi penuh
- [ ] Event handling benar (tidak ada listener dobel)
- [ ] State management jelas
- [ ] UI responsif & rapi
- [ ] Error handling (input kosong, dsb)
- [ ] Tidak ada console.error
- [ ] Self-test: coba semua fitur`,
  tantangan: 'Bonus XP: tambah animasi CSS saat item ditambah/dihapus (fade, slide).',
  subTugas: [
    'Baca brief & pilih ide proyek',
    'Setup HTML + CSS structure',
    'Implementasi state management',
    'Functions untuk CRUD operations',
    'Event listeners untuk interaksi',
    'UI feedback & polish',
    'Self-test semua fitur',
  ],
  referensi: [
    { judul: 'MDN — DOM & Events', url: 'https://developer.mozilla.org/id/docs/Web/API/Document_Object_Model' },
    { judul: 'javascript.info — Browser', url: 'https://javascript.info/ui' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Mini App Logic ===
// Contoh: To-Do App (logic only)
let todos = [];
let filter = "semua";

function tambahTodo(teks) {
  if (!teks || !teks.trim()) {
    console.log("❌ Teks kosong!");
    return;
  }
  todos.push({ id: Date.now(), teks: teks.trim(), selesai: false });
  console.log("✅ Ditambah:", teks);
  render();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.selesai = !todo.selesai;
    console.log(todo.selesai ? "✅ Selesai" : "🔄 Aktif", todo.teks);
    render();
  }
}

function hapusTodo(id) {
  todos = todos.filter(t => t.id !== id);
  console.log("🗑️ Dihapus");
  render();
}

function render() {
  const filtered = filter === "semua" 
    ? todos 
    : filter === "aktif" 
      ? todos.filter(t => !t.selesai) 
      : todos.filter(t => t.selesai);
  
  console.log("\\n=== Todos (" + filtered.length + ") ===");
  filtered.forEach(t => {
    console.log((t.selesai ? "✅" : "⬜") + " " + t.teks);
  });
}

// Test
tambahTodo("Baca materi JS");
tambahTodo("Latihan DOM");
tambahTodo("Tulis catatan");
toggleTodo(todos[0].id);
render();

// === COBA ===
// Implementasikan filter: filter = "aktif" atau "selesai"
// Tambah fitur: clear all completed
`,
  },
}),

]);
