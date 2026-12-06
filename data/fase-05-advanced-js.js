/* ============================================================
   FASE 5 — Advanced JavaScript (Hari 46-55) — konten lengkap
   ============================================================ */
CQ_DAYS(5, [

/* ---------- HARI 46 ---------- */
CQ_DAY({
  hari: 46,
  judul: 'ES6+: Fitur Modern JavaScript',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Fitur JavaScript modern: optional chaining, nullish coalescing, default params, modules.',
  teori: `
## JavaScript modern = kode lebih singkat & aman

Kamu sudah tahu \`let/const/arrow\` dari Fase 3. Sekarang fitur ES6+ yang lebih advanced.

### Optional chaining \`?.\`

Akses property yang mungkin null/undefined tanpa error:

\`\`\`js
const user = { nama: "Raka" };
console.log(user.alamat?.kota);  // undefined — tidak error!
console.log(user.alamat.kota);   // ❌ TypeError!

// Chain panjang
const kota = user?.alamat?.kota ?? "Tidak diketahui";
\`\`\`

### Nullish coalescing \`??\`

Nilai default HANYA jika null/undefined (bukan 0 atau ""):

\`\`\`js
const volume = user.volume ?? 50;    // 50 jika undefined
const volume2 = user.volume || 50;   // 50 jika 0 juga! ← beda!
\`\`\`

### Default parameters

\`\`\`js
function sapa(nama = "Petualang", sapaan = "Halo") {
  return \`\${sapaan}, \${nama}!\`;
}
sapa();                    // "Halo, Petualang!"
sapa("Raka", "Hai");       // "Hai, Raka!"
\`\`\`

### Rest parameters \`...args\`

Kumpulkan semua argumen jadi array:

\`\`\`js
function total(...angka) {
  return angka.reduce((sum, n) => sum + n, 0);
}
total(1, 2, 3, 4, 5);  // 15
\`\`\`

### Modules: import/export

\`\`\`js
// utils.js
export function tambah(a, b) { return a + b; }
export const VERSI = "1.0";

// main.js
import { tambah, VERSI } from "./utils.js";
console.log(tambah(2, 3));  // 5
\`\`\`

> **Catatan:** modules butuh \`type="module"\` di script tag atau server. Untuk website statis sederhana, kita pakai script biasa.

### Template literal lanjutan

\`\`\`js
const produk = { nama: "Keyboard", harga: 500000 };
console.log(\`\${produk.nama} seharga Rp \${produk.harga.toLocaleString("id-ID")}\`);
// "Keyboard seharga Rp 500.000"
\`\`\`
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === ES6+ features ===

// Optional chaining & nullish
const user = {
  nama: "Raka",
  alamat: { kota: "Jakarta" },
  settings: null,
};

console.log(user?.alamat?.kota);        // "Jakarta"
console.log(user?.settings?.tema);       // undefined — aman!
console.log(user.settings?.tema ?? "gelap"); // "gelap" — nullish!

// Default parameters
function buatUser(nama, role = "user", aktif = true) {
  return { nama, role, aktif };
}
console.log(buatUser("Raka"));                    // role: "user"
console.log(buatUser("Admin", "admin", false));   // custom

// Rest parameters
function hitung(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log("Total:", hitung(10, 20, 30));  // 60
console.log("Total2:", hitung(1,2,3,4,5));  // 15

// Spread dalam function call
const args = [1, 2, 3];
console.log("Spread:", hitung(...args));  // 6

// Array methods modern
const teks = "halo dunia";
console.log(teks.replaceAll("a", "A"));  // "hAlo duniA"`,
      penjelasan: 'Semua fitur ES6+ dalam satu contoh: optional chaining, nullish, default params, rest, spread.'
    },
    {
      bahasa: 'javascript',
      kode: `// === Destructuring + default ===
const config = {
  tema: "gelap",
  bahasa: "id",
  notifikasi: true,
};

// Destructuring dengan rename & default
const { tema, bahasa: lang = "en", ukuranFont = 16 } = config;
console.log(tema, lang, ukuranFont);  // "gelap", "id", 16

// Array destructuring
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first, second, rest);  // 1, 2, [3,4,5]

// Nested destructuring
const user2 = { nama: "Sari", alamat: { kota: "Bandung" } };
const { alamat: { kota } } = user2;
console.log(kota);  // "Bandung"`,
      penjelasan: 'Destructuring object & array dengan default values dan nested.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Buat fungsi \`infoUser(user)\` yang handle user = null dengan optional chaining
2. Default parameter: \`sapa(nama = "Kamu", waktu = "hari")\`
3. Rest params: \`kali(...nums)\` yang mengalikan semua argumen
4. Destructuring: \`const { nama, level = 1 } = player\`
5. Template literal: format harga dengan toLocaleString

**Target:** paham kapan pakai ?. vs ?? vs ||.`,
  tantangan: 'Buat "safe getter": \`getUserName(user)\` yang return nama atau "Anonymous" jika user null — pakai ?. dan ??.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami optional chaining ?. dan nullish ??',
    'Pahami default parameters & rest params',
    'Pahami destructuring dengan default',
    'Tulis satu catatan: ?. vs ?? vs || — kapan pakai mana',
  ],
  referensi: [
    { judul: 'MDN — Optional chaining', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Operators/Optional_chaining' },
    { judul: 'javascript.info — Modern JS', url: 'https://javascript.info/js' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === ES6+ Features ===

const user = {
  nama: "Raka",
  alamat: { kota: "Jakarta", kodePos: "12345" },
  settings: null,
};

// Optional chaining
console.log("Kota:", user?.alamat?.kota);
console.log("Tema:", user?.settings?.tema);  // undefined — aman!

// Nullish coalescing
const tema = user?.settings?.tema ?? "gelap";
console.log("Tema default:", tema);  // "gelap"

// Default parameters
function sapa(nama = "Petualang", waktu = "pagi") {
  return \`Selamat \${waktu}, \${nama}!\`;
}
console.log(sapa());                    // "Selamat pagi, Petualang!"
console.log(sapa("Raka", "malam"));     // "Selamat malam, Raka!"

// Rest parameters
function total(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log("Total:", total(10, 20, 30));  // 60

// Spread dalam array
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log("Spread array:", arr2);  // [1,2,3,4,5]

// Destructuring dengan default
const { nama, level = 1 } = { nama: "Sari" };
console.log(\`\${nama} level \${level}\`);  // "Sari level 1"

// === COBA ===
// Buat fungsi safeGet(obj, path) yang aman akses nested
`,
  },
}),

/* ---------- HARI 47 ---------- */
CQ_DAY({
  hari: 47,
  judul: 'Destructuring Lanjutan',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Destructuring array & object kompleks: nested, rename, default, dalam function params.',
  teori: `
## Destructuring = "bongkar" data jadi variabel

### Object destructuring

\`\`\`js
const user = { nama: "Raka", umur: 20, kota: "Jakarta" };

// Cara lama
const nama = user.nama;
const umur = user.umur;

// Destructuring
const { nama, umur } = user;
\`\`\`

### Dengan rename & default

\`\`\`js
const { nama: playerName, umur: age = 18 } = user;
// playerName = "Raka", age = 20 (bukan 18 karena ada nilai)
\`\`\`

### Nested destructuring

\`\`\`js
const data = {
  user: { nama: "Raka", alamat: { kota: "Jakarta" } },
  settings: { tema: "gelap" },
};

const { user: { nama, alamat: { kota } }, settings: { tema } } = data;
console.log(nama, kota, tema);  // "Raka", "Jakarta", "gelap"
\`\`\`

### Array destructuring

\`\`\`js
const angka = [10, 20, 30, 40];
const [pertama, kedua] = angka;        // 10, 20
const [a, , c] = angka;                // skip index 1! a=10, c=30
const [head, ...tail] = angka;         // head=10, tail=[20,30,40]
\`\`\`

### Dalam function parameters

\`\`\`js
// Cara lama
function tampilkan(user) {
  console.log(user.nama, user.umur);
}

// Destructuring di parameter
function tampilkan({ nama, umur }) {
  console.log(nama, umur);
}

tampilkan({ nama: "Raka", umur: 20 });
\`\`\`

### Swap values

\`\`\`js
let a = 1, b = 2;
[a, b] = [b, a];  // a=2, b=1 — swap tanpa variabel temp!
\`\`\`

> **Praktik baik:** destructuring membuat kode lebih readable — langsung terlihat field apa yang dipakai.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Destructuring examples ===

// Object
const player = {
  nama: "Code Knight",
  level: 5,
  stats: { hp: 100, mp: 50 },
  inventory: ["pedang", "perisai"],
};

// Simple
const { nama, level } = player;
console.log(nama, level);  // "Code Knight", 5

// Rename + default
const { nama: hero, stats: { hp = 0, mp = 0 } = {} } = player;
console.log(hero, hp, mp);  // "Code Knight", 100, 50

// Array
const [senjata, perisai, ...lainnya] = player.inventory;
console.log(senjata, perisai, lainnya);  // "pedang", "perisai", []

// Function params
function serang({ nama, stats: { attack = 10 } }) {
  return \`\${nama} attack: \${attack}\`;
}
console.log(serang({ nama: "Raka", stats: { attack: 25 } }));

// Swap
let x = 10, y = 20;
[x, y] = [y, x];
console.log(x, y);  // 20, 10`,
      penjelasan: 'Semua pola destructuring: object, array, nested, function params, swap.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Destructuring object: \`const { nama, umur } = user\`
2. Dengan rename: \`const { nama: playerName } = user\`
3. Dengan default: \`const { level = 1 } = player\`
4. Nested: \`const { user: { nama, alamat: { kota } } } = data\`
5. Array: \`const [first, second, ...rest] = [1,2,3,4,5]\`
6. Function params: \`function f({ a, b }) { ... }\`

**Target:** bisa menulis destructuring untuk kasus umum tanpa lookup property manual.`,
  tantangan: 'Buat "deep merge" function yang merge dua object nested dengan destructuring.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami object vs array destructuring',
    'Pahami rename, default, nested',
    'Pahami destructuring di function params',
    'Tulis satu catatan: destructuring vs manual access',
  ],
  referensi: [
    { judul: 'MDN — Destructuring', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Operators/Destructuring' },
    { judul: 'javascript.info — Destructuring', url: 'https://javascript.info/destructuring-assignment' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Destructuring Lanjutan ===

const player = {
  nama: "Code Knight",
  level: 5,
  stats: { hp: 100, mp: 50, attack: 25 },
  inventory: ["pedang", "perisai", "potion"],
  settings: { tema: "gelap", suara: true },
};

// Simple destructuring
const { nama, level } = player;
console.log("Player:", nama, "Level:", level);

// Rename + nested
const { nama: hero, stats: { hp, mp, attack = 10 } } = player;
console.log("Hero:", hero, "| HP:", hp, "| MP:", mp, "| ATK:", attack);

// Array destructuring
const [senjata, perisai, ...items] = player.inventory;
console.log("Senjata:", senjata, "| Perisai:", perisai, "| Lainnya:", items);

// Function params destructuring
function tampilkan({ nama, level, stats: { hp } }) {
  console.log(\`\${nama} Lv\${level} — HP \${hp}\`);
}
tampilkan(player);

// Swap values
let a = 1, b = 2;
[a, b] = [b, a];
console.log("Swap:", a, b);  // 2, 1

// Default values
const { tema = "terang", bahasa = "id" } = player.settings || {};
console.log("Tema:", tema, "| Bahasa:", bahasa);

// === COBA ===
// Destructure player.settings dengan default
`,
  },
}),

/* ---------- HARI 48 ---------- */
CQ_DAY({
  hari: 48,
  judul: 'Spread & Rest Operators',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Operator ... untuk spread (copy/expand) dan rest (kumpulkan) array & object.',
  teori: `
## Spread \`...\` = "bentangkan" data

### Spread dalam array

\`\`\`js
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];  // [1,2,3,4,5] — copy + tambah
const arr3 = [...arr1, ...arr2]; // gabung
const copy = [...arr1];         // shallow copy!
\`\`\`

### Spread dalam object

\`\`\`js
const base = { nama: "Raka", level: 5 };
const user = { ...base, kota: "Jakarta" };
// { nama: "Raka", level: 5, kota: "Jakarta" }

const updated = { ...user, level: 10 };  // override level
\`\`\`

### Spread dalam function call

\`\`\`js
function tambah(a, b, c) { return a + b + c; }
const nums = [1, 2, 3];
tambah(...nums);  // 6 — sama dengan tambah(1,2,3)
\`\`\`

### Rest \`...\` = "kumpulkan sisa"

Kebalikan spread — mengumpulkan elemen jadi array:

\`\`\`js
function total(...angka) {  // semua argumen jadi array
  return angka.reduce((a, b) => a + b, 0);
}
total(1, 2, 3, 4, 5);  // 15

// Destructuring dengan rest
const [first, ...rest] = [1, 2, 3, 4];
// first = 1, rest = [2,3,4]

const { a, ...lainnya } = { a: 1, b: 2, c: 3 };
// a = 1, lainnya = { b: 2, c: 3 }
\`\`\`

### Spread vs Rest

| Operator | Konteks | Fungsi |
|----------|---------|--------|
| \`...\` | Array/object literal | Spread — expand |
| \`...\` | Function params | Rest — collect |
| \`...\` | Function call | Spread — expand args |

> **Penting:** spread melakukan SHALLOW copy — object/array nested masih referensi yang sama!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Spread & Rest ===

// Spread array
const base = [1, 2, 3];
const extended = [...base, 4, 5];
console.log("Extended:", extended);  // [1,2,3,4,5]

// Spread object
const user = { nama: "Raka", level: 5 };
const updated = { ...user, level: 10, kota: "Jakarta" };
console.log("Updated:", updated);

// Spread function call
function max(...nums) {
  return Math.max(...nums);
}
console.log("Max:", max(1, 5, 3, 9, 2));  // 9

// Rest params
function ringkasan(judul, ...tags) {
  return \`\${judul}: \${tags.join(", ")}\`;
}
console.log(ringkasan("Belajar JS", "html", "css", "js"));

// Destructuring dengan rest
const [kepala, ...ekor] = [1, 2, 3, 4, 5];
console.log("Kepala:", kepala, "Ekor:", ekor);  // 1, [2,3,4,5]

const { nama, ...detail } = { nama: "Raka", umur: 20, kota: "Jakarta" };
console.log("Nama:", nama, "Detail:", detail);  // Raka, {umur:20, kota:"Jakarta"}

// Merge objects
const defaults = { tema: "terang", bahasa: "id" };
const custom = { tema: "gelap" };
const merged = { ...defaults, ...custom };  // tema:"gelap", bahasa:"id"
console.log("Merged:", merged);`,
      penjelasan: 'Semua pola spread & rest: array, object, function call, destructuring, merge.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Spread: gabung dua array \`[1,2,3]\` + \`[4,5,6]\` → \`[1,2,3,4,5,6]\`
2. Spread object: \`{...user, level: 99}\` untuk override
3. Rest params: \`function sum(...nums)\` jumlahkan semua argumen
4. Destructuring rest: \`const [first, ...rest] = [1,2,3,4]\`
5. Merge: \`{...defaults, ...custom}\` — custom override defaults
6. Function call spread: \`Math.max(...array)\`

**Target:** paham bedanya spread (expand) vs rest (collect).`,
  tantangan: 'Buat "immutable update": function yang update nested object tanpa mutasi asli (deep clone + spread).',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami spread dalam array & object',
    'Pahami rest dalam function params & destructuring',
    'Pahami shallow copy limitation',
    'Tulis satu catatan: spread vs Object.assign',
  ],
  referensi: [
    { judul: 'MDN — Spread syntax', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Operators/Spread_syntax' },
    { judul: 'javascript.info — Spread', url: 'https://javascript.info/rest-parameters' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Spread & Rest ===

// Spread array
const base = [1, 2, 3];
const extended = [...base, 4, 5];
console.log("Extended:", extended);

// Spread object
const user = { nama: "Raka", level: 5, kota: "Jakarta" };
const updated = { ...user, level: 10 };
console.log("Updated:", updated);

// Spread function call
const nums = [5, 10, 15, 20];
console.log("Max:", Math.max(...nums));  // 20
console.log("Min:", Math.min(...nums));  // 5

// Rest parameters
function total(...args) {
  return args.reduce((sum, n) => sum + n, 0);
}
console.log("Total:", total(1, 2, 3, 4, 5));  // 15

// Destructuring dengan rest
const [first, ...rest] = [10, 20, 30, 40];
console.log("First:", first, "Rest:", rest);

const { nama, ...info } = user;
console.log("Nama:", nama, "Info:", info);

// Merge objects
const defaults = { tema: "terang", bahasa: "id", notifikasi: true };
const custom = { tema: "gelap" };
const merged = { ...defaults, ...custom };
console.log("Merged:", merged);  // tema:"gelap", bahasa:"id"

// === COBA ===
// Buat function gabung(...arrays) yang flatten semua array
`,
  },
}),

/* ---------- HARI 49 ---------- */
CQ_DAY({
  hari: 49,
  judul: 'Promises',
  jenis: 'materi',
  durasiMenit: 50,
  tujuan: 'Promise: representasi nilai async — then, catch, finally, chaining, Promise.all.',
  teori: `
## Promise = "janji" hasil di masa depan

Operasi async (fetch API, timer, database) tidak langsung return — Promise adalah placeholder untuk hasilnya.

### Status Promise

- **pending** — masih proses
- **fulfilled** — berhasil (ada hasil)
- **rejected** — gagal (ada error)

### Membuat Promise

\`\`\`js
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const berhasil = true;
    if (berhasil) {
      resolve("Data berhasil!");  // fulfilled
    } else {
      reject("Gagal!");           // rejected
    }
  }, 1000);
});
\`\`\`

### Menggunakan Promise

\`\`\`js
promise
  .then((hasil) => {
    console.log(hasil);  // "Data berhasil!"
  })
  .catch((error) => {
    console.log("Error:", error);
  })
  .finally(() => {
    console.log("Selesai!");  // selalu jalan
  });
\`\`\`

### Chaining promises

\`\`\`js
fetch("/api/user")
  .then(res => res.json())
  .then(data => {
    console.log(data.nama);
    return fetch("/api/posts");
  })
  .then(res => res.json())
  .then(posts => console.log(posts))
  .catch(err => console.error(err));
\`\`\`

### Promise.all — paralel

\`\`\`js
Promise.all([
  fetch("/api/user"),
  fetch("/api/posts"),
  fetch("/api/comments"),
]).then(([user, posts, comments]) => {
  console.log(user, posts, comments);
});
\`\`\`

> **Promise.all** menunggu SEMUA selesai — kalau satu gagal, semua reject. Untuk partial success, pakai \`Promise.allSettled\`.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Promise basics ===

// Promise sederhana dengan setTimeout
const delay = (ms, pesan) => new Promise((resolve) => {
  setTimeout(() => resolve(pesan), ms);
});

// Chaining
delay(1000, "Mulai...")
  .then(msg => {
    console.log(msg);
    return delay(1000, "Sedang proses...");
  })
  .then(msg => {
    console.log(msg);
    return delay(1000, "Selesai!");
  })
  .then(msg => console.log(msg))
  .catch(err => console.error("Error:", err));

// Promise dengan error handling
const fetchData = (sukses) => new Promise((resolve, reject) => {
  setTimeout(() => {
    if (sukses) {
      resolve({ data: "Berhasil!", status: 200 });
    } else {
      reject({ error: "Gagal!", status: 500 });
    }
  }, 500);
});

// Test success & failure
fetchData(true)
  .then(res => console.log("✅", res.data))
  .catch(err => console.log("❌", err.error));

fetchData(false)
  .then(res => console.log("✅", res.data))
  .catch(err => console.log("❌", err.error));  // "❌ Gagal!"

// Promise.all parallel
Promise.all([
  delay(100, "Task 1"),
  delay(200, "Task 2"),
  delay(300, "Task 3"),
]).then(results => {
  console.log("Semua selesai:", results);
});`,
      penjelasan: 'Promise creation, chaining, error handling, dan parallel execution.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Buat promise \`delay(ms, pesan)\` yang resolve setelah ms
2. Chain 3 promise: "Mulai" → "Proses" → "Selesai"
3. Promise dengan reject: simulasi fetch gagal
4. Promise.all: jalankan 3 delay paralel
5. Promise.allSettled: handle success & failure bersamaan

**Target:** paham promise lifecycle dan bisa chain multiple async operations.`,
  tantangan: 'Buat "retry" function: coba fetch sampai berhasil atau max 3x, dengan delay antar percobaan.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami promise states: pending/fulfilled/rejected',
    'Pahami then/catch/finally',
    'Pahami chaining & Promise.all',
    'Tulis satu catatan: promise vs callback',
  ],
  referensi: [
    { judul: 'MDN — Using promises', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Guide/Using_promises' },
    { judul: 'javascript.info — Promise', url: 'https://javascript.info/promise-basics' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Promises ===

// Helper: delay promise
const delay = (ms, pesan) => new Promise((resolve) => {
  setTimeout(() => resolve(pesan), ms);
});

console.log("=== Chaining ===");
delay(500, "Langkah 1")
  .then(msg => {
    console.log("✅", msg);
    return delay(500, "Langkah 2");
  })
  .then(msg => {
    console.log("✅", msg);
    return delay(500, "Langkah 3");
  })
  .then(msg => {
    console.log("✅", msg);
    console.log("Selesai semua!");
  })
  .catch(err => console.log("❌", err));

console.log("\\n=== Promise dengan error ===");
const fetchSimulasi = (sukses) => new Promise((resolve, reject) => {
  setTimeout(() => {
    if (sukses) resolve("Data berhasil dimuat");
    else reject("Koneksi gagal");
  }, 800);
});

fetchSimulasi(true)
  .then(data => console.log("✅", data))
  .catch(err => console.log("❌", err));

fetchSimulasi(false)
  .then(data => console.log("✅", data))
  .catch(err => console.log("❌", err));

console.log("\\n=== Promise.all (parallel) ===");
Promise.all([
  delay(1000, "API User"),
  delay(1500, "API Posts"),
  delay(1200, "API Comments"),
]).then(results => {
  console.log("Semua data:", results);
});
`,
  },
}),

/* ---------- HARI 50 ---------- */
CQ_DAY({
  hari: 50,
  judul: 'Async/Await',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Menulis kode async yang readable dengan async/await — syntactic sugar untuk promises.',
  teori: `
## async/await = promises yang terlihat synchronous

Kode async dengan \`.then()\` chaining bisa sulit dibaca. \`async/await\` membuatnya seperti kode biasa.

### Konversi promise ke async/await

\`\`\`js
// Promise style
fetch("/api/user")
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));

// Async/await style — LEBIH READABLE!
async function loadUser() {
  try {
    const res = await fetch("/api/user");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}
\`\`\`

### Aturan main

- \`async\` function SELALU return Promise
- \`await\` hanya bisa di dalam \`async\` function
- \`await\` "menunggu" promise selesai
- Error handling pakai \`try/catch\` (bukan .catch)

### Parallel dengan await

\`\`\`js
// Sequential — lambat!
const user = await fetchUser();
const posts = await fetchPosts();

// Parallel — cepat!
const [user, posts] = await Promise.all([
  fetchUser(),
  fetchPosts(),
]);
\`\`\`

### Error handling

\`\`\`js
async function loadData() {
  try {
    const res = await fetch("/api/data");
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  } catch (err) {
    console.error("Gagal:", err.message);
    return null;
  }
}
\`\`\`

> **Kapan pakai apa?** async/await untuk readability, promises untuk chaining complex. Keduanya sama kuat — pilih yang lebih jelas.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Async/Await examples ===

// Simulasi fetch dengan delay
const fetchUser = () => new Promise(resolve => 
  setTimeout(() => resolve({ nama: "Raka", level: 5 }), 500)
);

const fetchPosts = () => new Promise(resolve => 
  setTimeout(() => resolve([{ title: "Post 1" }, { title: "Post 2" }]), 800)
);

// Sequential (lambat)
async function loadSequential() {
  console.log("Mulai sequential...");
  const user = await fetchUser();
  console.log("User loaded:", user.nama);
  const posts = await fetchPosts();
  console.log("Posts loaded:", posts.length);
  console.log("Total waktu: ~1300ms");
}

// Parallel (cepat!)
async function loadParallel() {
  console.log("Mulai parallel...");
  const [user, posts] = await Promise.all([
    fetchUser(),
    fetchPosts(),
  ]);
  console.log("User:", user.nama, "| Posts:", posts.length);
  console.log("Total waktu: ~800ms (lebih cepat!)");
}

// Error handling
async function loadWithError() {
  try {
    const data = await fetch("https://api.example.com/data");
    if (!data.ok) throw new Error("HTTP " + data.status);
    return await data.json();
  } catch (err) {
    console.log("Error ditangkap:", err.message);
    return null;
  }
}

// Jalankan
loadSequential();
setTimeout(loadParallel, 2000);`,
      penjelasan: 'Async/await dengan sequential vs parallel comparison.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Buat \`delay(ms)\` async function yang return Promise
2. Async function yang await delay 3x dengan pesan berbeda
3. Promise.all: jalankan 3 fetch simulasi paralel
4. try/catch: simulasi error dan tangani dengan baik
5. Bandingkan sequential vs parallel timing

**Target:** paham async/await dan kapan pakai Promise.all untuk parallel.`,
  tantangan: 'Buat "async retry": coba fetch, kalau gagal tunggu 1 detik dan coba lagi (max 3x).',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami async function & await keyword',
    'Pahami try/catch untuk async errors',
    'Pahami Promise.all untuk parallel',
    'Tulis satu catatan: async/await vs promise chaining',
  ],
  referensi: [
    { judul: 'MDN — Async functions', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Statements/async_function' },
    { judul: 'javascript.info — Async', url: 'https://javascript.info/async' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Async/Await ===

// Simulasi API calls
const fetchUser = () => new Promise(resolve => 
  setTimeout(() => resolve({ nama: "Raka", level: 5 }), 600)
);

const fetchPosts = () => new Promise(resolve => 
  setTimeout(() => resolve([{ title: "Post 1" }, { title: "Post 2" }]), 900)
);

const fetchComments = () => new Promise(resolve => 
  setTimeout(() => resolve([{ text: "Nice!" }, { text: "Great!" }]), 750)
);

// Sequential
async function loadSequential() {
  console.log("=== Sequential ===");
  const start = Date.now();
  const user = await fetchUser();
  console.log("User:", user.nama);
  const posts = await fetchPosts();
  console.log("Posts:", posts.length);
  const comments = await fetchComments();
  console.log("Comments:", comments.length);
  console.log("Waktu:", Date.now() - start, "ms\\n");
}

// Parallel
async function loadParallel() {
  console.log("=== Parallel ===");
  const start = Date.now();
  const [user, posts, comments] = await Promise.all([
    fetchUser(),
    fetchPosts(),
    fetchComments(),
  ]);
  console.log("User:", user.nama);
  console.log("Posts:", posts.length);
  console.log("Comments:", comments.length);
  console.log("Waktu:", Date.now() - start, "ms (lebih cepat!)\\n");
}

// Error handling
async function loadWithError() {
  try {
    console.log("=== Error handling ===");
    const data = await fetch("https://api.example.com/data");
    if (!data.ok) throw new Error("HTTP " + data.status);
    return await data.json();
  } catch (err) {
    console.log("❌ Error ditangkap:", err.message);
    return null;
  }
}

// Jalankan
loadSequential();
setTimeout(loadParallel, 3000);
setTimeout(loadWithError, 5000);
`,
  },
}),

/* ---------- HARI 51 ---------- */
CQ_DAY({
  hari: 51,
  judul: 'Fetch API',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Mengambil data dari API eksternal dengan fetch() — GET, POST, headers.',
  teori: `
## Fetch = cara modern mengambil data dari internet

\`fetch()\` mengembalikan Promise yang resolve ke Response object.

### GET request (ambil data)

\`\`\`js
fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data => console.log(data));
\`\`\`

### Async/await style

\`\`\`js
async function loadUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();
  console.log(users);
}
\`\`\`

### Cek response

\`\`\`js
const res = await fetch(url);
if (!res.ok) {
  throw new Error(\`HTTP \${res.status}\`);
}
const data = await res.json();
\`\`\`

### POST request (kirim data)

\`\`\`js
const res = await fetch("https://api.example.com/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ nama: "Raka", email: "raka@mail.com" }),
});
const result = await res.json();
\`\`\`

### Error handling

\`\`\`js
try {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const data = await res.json();
} catch (err) {
  console.error("Gagal:", err.message);
}
\`\`\`

### API publik gratis untuk latihan

- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) — users, posts, comments
- [DummyJSON](https://dummyjson.com/) — products, users, carts
- [REST Countries](https://restcountries.com/) — data negara

> **CORS:** fetch hanya bisa ke API yang mengizinkan cross-origin. API publik di atas sudah support CORS.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Fetch API examples ===

// GET users
async function loadUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const users = await res.json();
    console.log("Users:", users.length);
    users.slice(0, 3).forEach(u => console.log("-", u.name));
    return users;
  } catch (err) {
    console.error("Gagal load users:", err.message);
    return [];
  }
}

// GET single post
async function loadPost(id) {
  const res = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`);
  return await res.json();
}

// POST create user
async function createUser(userData) {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return await res.json();
}

// Parallel fetch
async function loadDashboard() {
  const [users, posts] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/users").then(r => r.json()),
    fetch("https://jsonplaceholder.typicode.com/posts").then(r => r.json()),
  ]);
  console.log("Users:", users.length, "Posts:", posts.length);
}

// Jalankan
loadUsers();
loadPost(1).then(post => console.log("Post:", post.title));
loadDashboard();`,
      penjelasan: 'Fetch GET, POST, error handling, dan parallel requests.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Fetch users dari JSONPlaceholder — log 5 nama pertama
2. Fetch single post by ID — log title & body
3. POST create user — log response
4. Parallel fetch: users + posts sekaligus dengan Promise.all
5. Error handling: fetch URL yang tidak ada → tangani error

**Target:** paham fetch lifecycle dan bisa handle success/error dengan baik.`,
  tantangan: 'Buat "search users": fetch semua users, filter yang namanya mengandung keyword tertentu.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami fetch() dan Response object',
    'Pahami GET vs POST',
    'Pahami error handling dengan res.ok',
    'Tulis satu catatan: fetch vs axios vs XMLHttpRequest',
  ],
  referensi: [
    { judul: 'MDN — Fetch API', url: 'https://developer.mozilla.org/id/docs/Web/API/Fetch_API' },
    { judul: 'JSONPlaceholder', url: 'https://jsonplaceholder.typicode.com/' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Fetch API ===
// NOTE: Butuh internet! Coba fetch ke JSONPlaceholder.

async function loadUsers() {
  try {
    console.log("Fetching users...");
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const users = await res.json();
    console.log("✅ Loaded", users.length, "users");
    users.slice(0, 5).forEach(u => {
      console.log("-", u.name, "(", u.email, ")");
    });
    return users;
  } catch (err) {
    console.error("❌ Gagal:", err.message);
    console.log("(Offline? Coba buka file HTML di browser dengan internet)");
    return [];
  }
}

async function loadPost(id) {
  try {
    const res = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`);
    const post = await res.json();
    console.log("\\nPost", id, ":", post.title);
    return post;
  } catch (err) {
    console.error("❌ Post gagal:", err.message);
  }
}

async function createPost(data) {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    console.log("\\n✅ Post created:", result.id);
    return result;
  } catch (err) {
    console.error("❌ Create failed:", err.message);
  }
}

// Jalankan
loadUsers();
setTimeout(() => loadPost(1), 2000);
setTimeout(() => createPost({ title: "Test Post", body: "Hello!", userId: 1 }), 4000);
`,
  },
}),

/* ---------- HARI 52 ---------- */
CQ_DAY({
  hari: 52,
  judul: 'Error Handling',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'try/catch/finally, throw, dan penanganan error async — kode yang robust.',
  teori: `
## Error handling = antisipasi yang salah

Kode tanpa error handling rapuh — satu error bisa crash seluruh aplikasi.

### try/catch/finally

\`\`\`js
try {
  // kode yang mungkin error
  const result = riskyOperation();
  console.log(result);
} catch (err) {
  // handle error
  console.error("Terjadi error:", err.message);
} finally {
  // selalu jalan — cleanup
  console.log("Selesai!");
}
\`\`\`

### throw — melempar error sendiri

\`\`\`js
function bagi(a, b) {
  if (b === 0) {
    throw new Error("Tidak bisa dibagi nol!");
  }
  return a / b;
}

try {
  console.log(bagi(10, 0));
} catch (err) {
  console.log("Error:", err.message);  // "Tidak bisa dibagi nol!"
}
\`\`\`

### Error types

\`\`\`js
new Error("Pesan generic")
new TypeError("Tipe data salah")
new RangeError("Nilai di luar range")
new SyntaxError("Syntax salah")
\`\`\`

### Async error handling

\`\`\`js
async function loadData() {
  try {
    const res = await fetch("/api/data");
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.error("Gagal load:", err.message);
    return null;  // fallback
  } finally {
    console.log("Loading selesai");
  }
}
\`\`\`

### Promise error handling

\`\`\`js
fetch("/api/data")
  .then(res => {
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return res.json();
  })
  .then(data => console.log(data))
  .catch(err => console.error("Error:", err.message))
  .finally(() => console.log("Done"));
\`\`\`

> **Praktik baik:** selalu handle error di boundary (fetch, user input, external API). Jangan biarkan error silent — minimal log untuk debugging.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Error handling ===

// Custom error
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

// Fungsi dengan validasi
function prosesUser(user) {
  if (!user) throw new ValidationError("User tidak boleh null");
  if (!user.nama) throw new ValidationError("Nama wajib diisi");
  if (user.umur < 0) throw new ValidationError("Umur tidak valid");
  return \`User: \${user.nama}, Umur: \${user.umur}\`;
}

// Test error handling
const tests = [
  { nama: "Raka", umur: 20 },
  null,
  { umur: 20 },  // no nama
  { nama: "Test", umur: -5 },
];

tests.forEach((user, i) => {
  try {
    console.log(\`Test \${i+1}:", prosesUser(user));
  } catch (err) {
    console.log(\`Test \${i+1} Error:\`, err.name, "-", err.message);
  }
});

// Async error handling
async function fetchSafe(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.error("Fetch error:", err.message);
    return null;
  }
}

// finally always runs
async function demoFinally() {
  try {
    console.log("Try block");
    throw new Error("Test error");
  } catch (err) {
    console.log("Catch:", err.message);
  } finally {
    console.log("Finally: selalu jalan!");
  }
}
demoFinally();`,
      penjelasan: 'Custom errors, try/catch/finally, async error handling.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Fungsi \`bagi(a, b)\` yang throw error jika b = 0
2. try/catch: tangani error bagi dengan nol
3. Custom error class untuk validasi input
4. Async function dengan try/catch untuk fetch
5. finally block: log "selesai" selalu jalan

**Target:** paham error handling dan bisa membuat kode yang robust.`,
  tantangan: 'Buat "error boundary" component pattern: function wrapper yang catch semua error dan tampilkan fallback UI.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami try/catch/finally',
    'Pahami throw dan custom errors',
    'Pahami async error handling',
    'Tulis satu catatan: kapan throw vs return null',
  ],
  referensi: [
    { judul: 'MDN — Error handling', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Guide/Control_flow_and_error_handling' },
    { judul: 'javascript.info — Errors', url: 'https://javascript.info/error-handling' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Error Handling ===

// Custom error class
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

// Fungsi dengan validasi
function prosesUser(user) {
  if (!user) throw new ValidationError("User tidak boleh null");
  if (!user.nama) throw new ValidationError("Nama wajib diisi");
  if (user.umur < 0 || user.umur > 150) {
    throw new ValidationError("Umur tidak valid");
  }
  return \`✅ User: \${user.nama}, Umur: \${user.umur}\`;
}

// Test cases
const tests = [
  { nama: "Raka", umur: 20 },
  { nama: "Sari", umur: 25 },
  null,
  { umur: 20 },
  { nama: "Test", umur: -5 },
  { nama: "Budi", umur: 200 },
];

console.log("=== Testing Error Handling ===");
tests.forEach((user, i) => {
  try {
    const result = prosesUser(user);
    console.log(\`Test \${i+1} OK:\`, result);
  } catch (err) {
    console.log(\`Test \${i+1} ❌:\`, err.name, "-", err.message);
  } finally {
    console.log("  (finally: cleanup done)\\n");
  }
});

// Async error handling demo
async function demoAsync() {
  console.log("=== Async Error Handling ===");
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users/999");
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    const data = await res.json();
    console.log("Data:", data);
  } catch (err) {
    console.log("❌ Async error:", err.message);
  } finally {
    console.log("✅ Async cleanup\\n");
  }
}
demoAsync();
`,
  },
}),

/* ---------- HARI 53 ---------- */
CQ_DAY({
  hari: 53,
  judul: 'Closures',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Fungsi yang mengingat lingkup variabelnya — konsep penting JavaScript.',
  teori: `
## Closure = fungsi + memori variabelnya

Fungsi "ingat" variabel dari scope tempat ia dibuat, bahkan setelah scope itu selesai.

### Contoh dasar

\`\`\`js
function outer() {
  const rahasia = "JS itu mudah!";
  
  function inner() {
    console.log(rahasia);  // akses variabel outer
  }
  
  return inner;
}

const fn = outer();
fn();  // "JS itu mudah!" — outer sudah selesai, tapi inner masih ingat!
\`\`\`

### Counter dengan closure

\`\`\`js
function buatCounter() {
  let count = 0;
  
  return function() {
    count++;
    return count;
  };
}

const counter1 = buatCounter();
const counter2 = buatCounter();

console.log(counter1());  // 1
console.log(counter1());  // 2
console.log(counter2());  // 1 — counter2 punya count sendiri!
console.log(counter1());  // 3
\`\`\`

### Private variables

Closure memungkinkan "private" variables:

\`\`\`js
function buatDompet() {
  let saldo = 100;
  
  return {
    cekSaldo: () => saldo,
    tambah: (jumlah) => { saldo += jumlah; },
    kurangi: (jumlah) => { saldo -= jumlah; },
  };
}

const dompet = buatDompet();
dompet.tambah(50);
console.log(dompet.cekSaldo());  // 150
// saldo tidak bisa diakses langsung — private!
\`\`\`

### Closure dalam loop (gotcha)

\`\`\`js
// ❌ Masalah klasik dengan var
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);  // 3,3,3 — semua share i yang sama!
}

// ✅ Solusi dengan let atau closure
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);  // 0,1,2 — setiap iterasi punya i sendiri
}
\`\`\`

> **Closure adalah fondasi** banyak pattern JS: callbacks, promises, modules, React hooks. Pahami ini = paham JS lebih dalam.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Closures ===

// Counter factory
function buatCounter(start = 0) {
  let count = start;
  return {
    naik: () => ++count,
    turun: () => --count,
    nilai: () => count,
  };
}

const counter = buatCounter(10);
console.log(counter.naik());   // 11
console.log(counter.naik());   // 12
console.log(counter.nilai());  // 12
console.log(counter.turun());  // 11

// Private variable
function buatRekening(nama, saldoAwal) {
  let saldo = saldoAwal;
  return {
    nama,
    setor: (jumlah) => { saldo += jumlah; return saldo; },
    tarik: (jumlah) => {
      if (jumlah > saldo) return "Saldo tidak cukup";
      saldo -= jumlah;
      return saldo;
    },
    cekSaldo: () => saldo,
  };
}

const rekening = buatRekening("Raka", 1000);
console.log(rekening.setor(500));   // 1500
console.log(rekening.tarik(200));   // 1300
console.log(rekening.cekSaldo());   // 1300

// Closure dalam array
function buatFungsi(i) {
  return () => i;
}
const fns = [buatFungsi(1), buatFungsi(2), buatFungsi(3)];
console.log(fns[0](), fns[1](), fns[2]());  // 1, 2, 3

// Memoization (cache dengan closure)
function buatMemo(fn) {
  const cache = {};
  return (...args) => {
    const key = JSON.stringify(args);
    if (key in cache) return cache[key];
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

const fibonacci = buatMemo((n) => {
  if (n <= 1) return n;
  return fibonacci(n-1) + fibonacci(n-2);
});

console.time("Fibonacci 40");
console.log("F(40):", fibonacci(40));
console.timeEnd("Fibonacci 40");`,
      penjelasan: 'Closures untuk private state, factory functions, dan memoization.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Buat \`buatCounter()\` yang return fungsi increment
2. Buat \`buatRekening(saldo)\` dengan private saldo + methods setor/tarik
3. Loop dengan closure: buat 3 fungsi yang masing-masing return i berbeda
4. Memoization: cache hasil fungsi fibonacci
5. Coba pahami: kenapa \`var\` di loop bermasalah tapi \`let\` tidak?

**Target:** paham closure dan bisa menggunakannya untuk private state.`,
  tantangan: 'Buat "rate limiter": closure yang batasi fungsi dipanggil max N kali per detik.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami closure = function + lexical scope',
    'Pahami private variables dengan closure',
    'Pahami closure dalam loop (var vs let)',
    'Tulis satu catatan: closure vs class private fields',
  ],
  referensi: [
    { judul: 'MDN — Closures', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Guide/Closures' },
    { judul: 'javascript.info — Closures', url: 'https://javascript.info/closure' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Closures ===

// Counter factory
function buatCounter(start = 0) {
  let count = start;
  return {
    naik: () => ++count,
    turun: () => --count,
    nilai: () => count,
    reset: () => { count = start; },
  };
}

const c1 = buatCounter(10);
const c2 = buatCounter(100);

console.log("Counter 1:", c1.naik(), c1.naik(), c1.nilai());  // 11, 12, 12
console.log("Counter 2:", c2.naik(), c2.nilai());              // 101, 101 — independent!

// Private variable (closure)
function buatDompet() {
  let saldo = 100;
  return {
    cekSaldo: () => \`Rp \${saldo.toLocaleString("id-ID")}\`,
    tambah: (n) => { saldo += n; return saldo; },
    kurang: (n) => { saldo -= n; return saldo; },
  };
}

const dompet = buatDompet();
console.log("\\nSaldo awal:", dompet.cekSaldo());
dompet.tambah(50);
console.log("Setelah tambah:", dompet.cekSaldo());
dompet.kurang(30);
console.log("Setelah kurang:", dompet.cekSaldo());

// Closure dalam loop
console.log("\\n=== Closure in loop ===");
const functions = [];
for (let i = 0; i < 3; i++) {
  functions.push(() => i);
}
console.log("fns:", functions.map(f => f()));  // [0,1,2] — let works!

// Memoization
function memoize(fn) {
  const cache = {};
  return (...args) => {
    const key = JSON.stringify(args);
    if (key in cache) {
      console.log("  (cache hit!)");
      return cache[key];
    }
    console.log("  (calculating...)");
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

const expensive = memoize((n) => {
  console.log("  Computing", n, "...");
  return n * n;
});

console.log("\\nExpensive calls:");
console.log(expensive(5));
console.log(expensive(5));  // cache!
console.log(expensive(10));
console.log(expensive(5));  // cache!
`,
  },
}),

/* ---------- HARI 54 ---------- */
CQ_DAY({
  hari: 54,
  judul: 'Hoisting & Scope',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'var vs let vs const, scope block/function, temporal dead zone — menghindari bug halus.',
  teori: `
## Hoisting = JS "mengangkat" deklarasi ke atas

### var — function scoped, di-hoist

\`\`\`js
console.log(x);  // undefined — tidak error!
var x = 5;
console.log(x);  // 5
\`\`\`

\`var\` di-hoist ke atas function — bisa dipakai sebelum dideklarasikan (tapi undefined).

### let/const — block scoped, TDZ

\`\`\`js
console.log(y);  // ❌ ReferenceError!
let y = 5;
\`\`\`

\`let/const\` di-hoist tapi tidak diinisialisasi — ada **Temporal Dead Zone (TDZ)** antara deklarasi dan assignment.

### Scope types

\`\`\`js
// Global scope
const global = "Semua bisa akses";

function outer() {
  const outerVar = "Hanya outer & inner";
  
  function inner() {
    const innerVar = "Hanya inner";
    console.log(global, outerVar, innerVar);  // ✅ semua bisa
  }
  inner();
  // console.log(innerVar);  // ❌ Error!
}
outer();
// console.log(outerVar);  // ❌ Error!
\`\`\`

### Block scope

\`\`\`js
if (true) {
  const x = 10;  // hanya di dalam if
}
// console.log(x);  // ❌ Error!

for (let i = 0; i < 3; i++) {
  // i hanya ada di dalam loop
}
// console.log(i);  // ❌ Error!
\`\`\`

### Function scope vs block scope

\`\`\`js
var a = 1;  // function/global scoped
let b = 2;  // block scoped
const c = 3; // block scoped

function test() {
  var x = "function";  // hanya di function ini
  let y = "block";    // block/function scoped
}
\`\`\`

> **Aturan modern:** SELALU pakai \`const\`, \`let\` hanya jika perlu reassign, JANGAN pakai \`var\`. Block scope mencegah bug.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Hoisting & Scope ===

// var hoisting
console.log("var x:", x);  // undefined (hoisted)
var x = 5;
console.log("var x after:", x);  // 5

// let TDZ — uncomment untuk lihat error
// console.log("let y:", y);  // ❌ ReferenceError!
let y = 10;
console.log("let y:", y);  // 10

// Scope demonstration
const global = "Global";

function outer() {
  const outerVar = "Outer";
  
  function inner() {
    const innerVar = "Inner";
    console.log("Inner sees:", global, outerVar, innerVar);
  }
  inner();
  // console.log(innerVar);  // ❌ Error!
}
outer();
// console.log(outerVar);  // ❌ Error!

// Block scope
if (true) {
  const blockVar = "Block only";
  console.log("In block:", blockVar);
}
// console.log(blockVar);  // ❌ Error!

// var in loop vs let
console.log("\\n=== var vs let in loop ===");
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var i:", i), 100);  // 3,3,3!
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let j:", j), 100);  // 0,1,2
}`,
      penjelasan: 'Hoisting, TDZ, scope chains, dan var vs let dalam loop.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Test hoisting: log variabel sebelum deklarasi (var vs let vs const)
2. Scope: buat nested functions dan akses variabel outer
3. Block scope: variabel dalam if/for — coba akses di luar
4. Loop closure: jelaskan kenapa var dan let berbeda
5. Refactor: ubah semua var ke let/const di kode latihan sebelumnya

**Target:** paham scope chain dan menghindari bug hoisting/TDZ.`,
  tantangan: 'Buat "scope quiz": tebak output kode sebelum menjalankannya — latih intuisi scope!',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami hoisting untuk var/let/const',
    'Pahami TDZ (Temporal Dead Zone)',
    'Pahami scope: global, function, block',
    'Tulis satu catatan: kenapa var dihindari',
  ],
  referensi: [
    { judul: 'MDN — Scope', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Guide/Grammar_and_types#scope' },
    { judul: 'javascript.info — Scope', url: 'https://javascript.info/closure#lexical-scope' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Hoisting & Scope ===

// Test 1: var hoisting
console.log("=== Test 1: var hoisting ===");
console.log("x before:", x);  // undefined — hoisted!
var x = 5;
console.log("x after:", x);   // 5

// Test 2: let TDZ — uncomment untuk lihat error
// console.log("y before:", y);  // ❌ ReferenceError!
let y = 10;
console.log("y after:", y);    // 10

// Test 3: Scope
console.log("\\n=== Test 2: Scope ===");
const global = "Global scope";

function outer() {
  const outerVar = "Outer scope";
  
  function inner() {
    const innerVar = "Inner scope";
    console.log("Inner sees:", global, "|", outerVar, "|", innerVar);
  }
  inner();
  // console.log(innerVar);  // ❌ Error!
}
outer();
// console.log(outerVar);  // ❌ Error!

// Test 4: Block scope
console.log("\\n=== Test 3: Block scope ===");
if (true) {
  const blockVar = "Block only";
  console.log("In block:", blockVar);
}
// console.log(blockVar);  // ❌ Error!

// Test 5: var vs let in loop
console.log("\\n=== Test 4: var vs let in loop ===");
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var i:", i), 50);  // 3,3,3
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let j:", j), 100); // 0,1,2
}

// === COBA ===
// Buat nested scopes dan test akses variabel
`,
  },
}),

/* ---------- HARI 55 ---------- */
CQ_DAY({
  hari: 55,
  judul: 'Event Delegation',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Menangani banyak event dengan satu listener di parent — pola efisien untuk list dinamis.',
  teori: `
## Event delegation = satu listener untuk semua

Alih-alih menambah listener ke setiap elemen, tambahkan SATU listener ke parent dan gunakan \`event.target\`.

### Masalah tanpa delegation

\`\`\`js
// ❌ Inefficient untuk banyak elemen
document.querySelectorAll(".item").forEach(item => {
  item.addEventListener("click", () => {
    console.log("Klik:", item.textContent);
  });
});
// Element baru tidak punya listener!
\`\`\`

### Solusi: delegation

\`\`\`js
// ✅ Satu listener di parent
document.querySelector("#list").addEventListener("click", (e) => {
  // Cek apakah yang diklik adalah .item
  const item = e.target.closest(".item");
  if (item) {
    console.log("Klik:", item.textContent);
  }
});
\`\`\`

### closest() — cari parent terdekat

\`\`\`js
// Jika HTML: <li class="item"><span>Text</span><button>×</button></li>
// Klik span → e.target = span
// closest(".item") → li (parent)
\`\`\`

### Pattern umum

\`\`\`js
// List dengan tombol hapus
document.querySelector("#list").addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-hapus")) {
    const item = e.target.closest("li");
    item.remove();
  }
});

// Toggle checkbox
document.querySelector("#list").addEventListener("change", (e) => {
  if (e.target.type === "checkbox") {
    const item = e.target.closest("li");
    item.classList.toggle("selesai", e.target.checked);
  }
});
\`\`\`

### Keuntungan

- ✅ Satu listener untuk ribuan elemen
- ✅ Elemen dinamis (baru ditambah) otomatis bekerja
- ✅ Memory lebih efisien
- ✅ Code lebih clean

> **Praktik baik:** delegation untuk list dinamis, direct listener untuk elemen tunggal yang jarang berubah.
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Event Delegation</title></head>
<body>
  <ul id="list">
    <li class="item"><span>Item 1</span><button class="btn-hapus">×</button></li>
    <li class="item"><span>Item 2</span><button class="btn-hapus">×</button></li>
    <li class="item"><span>Item 3</span><button class="btn-hapus">×</button></li>
  </ul>
  <button id="tambah">Tambah Item</button>
  
  <script>
    const list = document.getElementById("list");
    const tambah = document.getElementById("tambah");
    let counter = 4;
    
    // SATU listener untuk semua item
    list.addEventListener("click", (e) => {
      // Klik tombol hapus?
      if (e.target.classList.contains("btn-hapus")) {
        e.target.closest("li").remove();
        return;
      }
      // Klik item lain?
      const item = e.target.closest(".item");
      if (item) {
        item.classList.toggle("aktif");
        console.log("Toggle:", item.querySelector("span").textContent);
      }
    });
    
    // Tambah item baru — otomatis punya listener!
    tambah.addEventListener("click", () => {
      const li = document.createElement("li");
      li.className = "item";
      li.innerHTML = \`<span>Item \${counter}</span><button class="btn-hapus">×</button>\`;
      list.appendChild(li);
      counter++;
    });
  </script>
</body>
</html>`,
      penjelasan: 'Event delegation lengkap: satu listener menangani click, toggle, dan hapus untuk semua item — termasuk yang baru ditambah.'
    },
    {
      bahasa: 'javascript',
      kode: `// === Event delegation patterns ===

// Pattern 1: List dengan action buttons
document.querySelector("#list").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  
  const action = btn.dataset.action;
  const item = btn.closest("li");
  
  switch (action) {
    case "edit":
      console.log("Edit:", item.textContent);
      break;
    case "delete":
      item.remove();
      break;
    case "toggle":
      item.classList.toggle("selesai");
      break;
  }
});

// Pattern 2: Form validation dengan delegation
document.querySelector("form").addEventListener("input", (e) => {
  const input = e.target;
  if (input.type === "email" && !input.value.includes("@")) {
    input.classList.add("invalid");
  } else {
    input.classList.remove("invalid");
  }
});`,
      penjelasan: 'Delegation untuk multi-action buttons dan form validation.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. List dengan delegation: satu listener untuk semua item
2. Tombol hapus per item menggunakan closest() + remove()
3. Checkbox toggle dengan delegation
4. Tambah item baru — pastikan listener tetap bekerja
5. Multi-action: tombol edit/delete/view dengan data-action

**Target:** paham event delegation dan bisa implementasi untuk list dinamis.`,
  tantangan: 'Buat "todo list" dengan delegation: tambah, toggle, hapus — semua dengan SATU listener di ul.',
  subTugas: [
    'Baca materi hari ini sampai paham',
    'Pahami event.target vs event.currentTarget',
    'Pahami closest() untuk cari parent',
    'Implementasi delegation untuk list',
    'Tulis satu catatan: kapan delegation vs direct listener',
  ],
  referensi: [
    { judul: 'javascript.info — Event delegation', url: 'https://javascript.info/event-delegation' },
    { judul: 'MDN — Element.closest()', url: 'https://developer.mozilla.org/id/docs/Web/API/Element/closest' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Event Delegation</title></head>
<body>
  <main>
    <h1>📋 Task List</h1>
    <form id="form">
      <input id="input" placeholder="Tambah tugas..." autocomplete="off">
      <button type="submit">Tambah</button>
    </form>
    <ul id="list"></ul>
    <p id="counter">0 tugas</p>
  </main>
</body>
</html>`,
    starterCSS: `body { font-family: 'Montserrat', sans-serif; background: #FDF3E1; margin: 0; }
main { max-width: 600px; margin: 40px auto; padding: 24px; background: #fff; border-radius: 16px; border: 2px solid #E7E0D2; }
h1 { color: #6E0B10; text-align: center; }
form { display: flex; gap: 8px; margin-bottom: 20px; }
input { flex: 1; padding: 12px; border: 2px solid #E7E0D2; border-radius: 10px; font-size: 1rem; }
button { background: #C62828; color: #fff; border: none; padding: 12px 20px; border-radius: 10px; font-weight: 700; cursor: pointer; }
button:hover { background: #A31616; }
ul { list-style: none; padding: 0; }
li { display: flex; align-items: center; gap: 12px; padding: 12px; border-bottom: 1px solid #E7E0D2; cursor: pointer; }
li:hover { background: #FDF3E1; }
li.selesai span { text-decoration: line-through; color: #6B7280; }
li span { flex: 1; }
.btn-hapus { background: #E63946; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: .85rem; }
#counter { text-align: center; color: #6B7280; font-size: .85rem; margin-top: 16px; }
`,
    starterJS: `// === Event Delegation ===
const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("input");
const counter = document.getElementById("counter");

let tasks = [];
let counterId = 1;

// SATU listener untuk semua events di list!
list.addEventListener("click", (e) => {
  // Klik tombol hapus?
  if (e.target.classList.contains("btn-hapus")) {
    const li = e.target.closest("li");
    const id = parseInt(li.dataset.id);
    tasks = tasks.filter(t => t.id !== id);
    render();
    return;
  }
  
  // Klik item → toggle selesai
  const li = e.target.closest("li");
  if (li) {
    const id = parseInt(li.dataset.id);
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.selesai = !task.selesai;
      render();
    }
  }
});

// Form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const teks = input.value.trim();
  if (!teks) return;
  tasks.push({ id: counterId++, teks, selesai: false });
  input.value = "";
  render();
});

function render() {
  list.innerHTML = tasks.map(t => \`
    <li data-id="\${t.id}" class="\${t.selesai ? 'selesai' : ''}">
      <span>\${t.teks}</span>
      <button class="btn-hapus" data-action="delete">×</button>
    </li>
  \`).join("");
  counter.textContent = tasks.length + " tugas (" + tasks.filter(t => !t.selesai).length + " aktif)";
}

// Init dengan data contoh
tasks = [
  { id: 1, teks: "Baca materi JS", selesai: true },
  { id: 2, teks: "Latihan event delegation", selesai: false },
  { id: 3, teks: "Tulis catatan", selesai: false },
];
render();
`,
  },
}),

]);
