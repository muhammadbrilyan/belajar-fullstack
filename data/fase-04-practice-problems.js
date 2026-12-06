/* ============================================================
   FASE 4 — Practice Problems (Hari 38-45) — konten lengkap
   Prinsip: 3-5 soal/hari, fokus logika bukan hafalan.
   ============================================================ */
CQ_DAYS(4, [

/* ---------- HARI 38 ---------- */
CQ_DAY({
  hari: 38,
  judul: 'Latihan: Arrays & Objects I',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: '3-5 soal array & object dasar di platform latihan.',
  teori: `
## Strategi latihan array & object

Hari ini fokus: manipulasi array dasar dan object property. Tujuannya bukan kecepatan, tapi **paham pola pikir** — "data masuk, proses, data keluar".

### Pola yang akan sering muncul

- **Iterasi + akumulasi** → \`for\`/\`forEach\`/\`reduce\`
- **Filter** → \`array.filter(kondisi)\`
- **Transformasi** → \`array.map(fn)\`
- **Pencarian** → \`find\`, \`findIndex\`, \`includes\`
- **Property object** → \`obj.field\`, nested \`obj.a.b\`

### Contoh soal + pendekatan

**Soal:** "Balik array" — input \`[1,2,3]\` → output \`[3,2,1]\`

**Pendekatan 1 (loop):** iterasi dari belakang, push ke array baru.
**Pendekatan 2 (method):** \`arr.reverse()\` — tapi hati-hati, ini mengubah array asli!

> **Tips:** sebelum coding, tulis dulu di catatan: input apa, output apa, langkah apa. 30 detik brainstorming = 5 menit lebih cepat coding.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Contoh solusi: Soal 1 "Jumlah array" ===
// Input: [10, 20, 30, 40] → Output: 100
function jumlah(arr) {
  return arr.reduce((sum, n) => sum + n, 0);
}
console.log(jumlah([10, 20, 30, 40]));  // 100

// === Contoh solusi: Soal 2 "Genap saja" ===
// Input: [1,2,3,4,5,6] → Output: [2,4,6]
function hanyaGenap(arr) {
  return arr.filter(n => n % 2 === 0);
}
console.log(hanyaGenap([1,2,3,4,5,6]));  // [2,4,6]

// === Contoh solusi: Soal 3 "Terbesar" ===
// Input: [3,7,2,9,1] → Output: 9
function terbesar(arr) {
  return Math.max(...arr);
}
console.log(terbesar([3,7,2,9,1]));  // 9`,
      penjelasan: 'Tiga soal pertama dengan solusi — pelajari polanya, lalu coba sendiri!'
    }
  ],
  latihan: `**Selesaikan 4 soal ini (~30 menit):**

**Soal 1 — Jumlah array** ⭐
Input: \`[10, 20, 30, 40]\` → Output: \`100\`
*Petunjuk: reduce atau loop + akumulator*

**Soal 2 — Hanya genap** ⭐
Input: \`[1, 2, 3, 4, 5, 6]\` → Output: \`[2, 4, 6]\`
*Petunjuk: filter dengan kondisi n % 2 === 0*

**Soal 3 — Cari terbesar** ⭐
Input: \`[3, 7, 2, 9, 1]\` → Output: \`9\`
*Petunjuk: Math.max(...arr) atau loop*

**Soal 4 — Object score** ⭐⭐
Input: \`{ math: 80, english: 90, science: 85 }\` → Output: \`rata-rata = 85\`
*Petunjuk: Object.values(obj) → array → reduce*

**Bonus (kalau masih ada waktu):**
- Soal 5: "Duplikat" — input \`[1,2,2,3,3,3]\` → output \`[2,3]\` (nilai yang muncul >1x)

**Platform latihan:** [Edabit](https://edabit.com/) · [Codewars](https://www.codewars.com/) (kyu 8) · [Exercism](https://exercism.org/)`,
  tantangan: 'Soal sulit: "Mode" — dari array \`[1,2,2,3,3,3,4]\` temukan angka yang paling sering muncul. Butuh object sebagai counter!',
  subTugas: [
    'Baca strategi & contoh solusi',
    'Selesaikan Soal 1-4 di playground',
    'Coba bonus soal jika ada waktu',
    'Catat pola yang kamu pakai berulang',
    'Review: soal mana yang paling sulit? Kenapa?',
  ],
  referensi: [
    { judul: 'MDN — Array methods', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Global_Objects/Array' },
    { judul: 'Edabit — JavaScript practice', url: 'https://edabit.com/languages/javascript' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Practice: Arrays & Objects ===
// Selesaikan soal-soal di latihan!

// TEST DATA
const arr1 = [10, 20, 30, 40];
const arr2 = [1, 2, 3, 4, 5, 6];
const arr3 = [3, 7, 2, 9, 1];
const scores = { math: 80, english: 90, science: 85 };

// === SOAL 1: Jumlah array ===
// function jumlah(arr) { ... }
// console.log(jumlah(arr1)); // 100

// === SOAL 2: Hanya genap ===
// function hanyaGenap(arr) { ... }
// console.log(hanyaGenap(arr2)); // [2,4,6]

// === SOAL 3: Terbesar ===
// function terbesar(arr) { ... }
// console.log(terbesar(arr3)); // 9

// === SOAL 4: Rata-rata object ===
// function rataRata(obj) { ... }
// console.log(rataRata(scores)); // 85

// === COBA SENDIRI ===
console.log("Mulai coding soal di atas!");
`,
  },
}),

/* ---------- HARI 39 ---------- */
CQ_DAY({
  hari: 39,
  judul: 'Latihan: Loops & Functions I',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: '3-5 soal perulangan & fungsi.',
  teori: `
## Strategi loops & functions

Loops untuk **repetisi**, functions untuk **reuse**. Soal hari ini menguji kedua konsep sekaligus.

### Pola yang sering muncul

- **Loop dengan counter** → \`for(let i=0; i<n; i++)\`
- **Loop sampai kondisi** → \`while\`
- **Fungsi rekursif** → fungsi yang memanggil dirinya (faktorial!)
- **Nested loop** → pola, tabel, kombinasi

### Contoh soal + pendekatan

**Soal:** "Faktorial" — \`faktorial(5) = 5×4×3×2×1 = 120\`

**Iteratif:**
\`\`\`js
function faktorial(n) {
  let hasil = 1;
  for (let i = 2; i <= n; i++) hasil *= i;
  return hasil;
}
\`\`\`

**Rekursif:**
\`\`\`js
function faktorial(n) {
  if (n <= 1) return 1;
  return n * faktorial(n - 1);
}
\`\`\`

> **Kedua cara valid!** Iteratif lebih intuitif, rekursif lebih elegan untuk masalah yang bisa dipecah.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Contoh: Segitiga bintang ===
function segitiga(n) {
  for (let i = 1; i <= n; i++) {
    console.log("*".repeat(i));
  }
}
segitiga(5);
// Output:
// *
// **
// ***
// ****
// *****

// === Contoh: Cek prima ===
function isPrima(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log(isPrima(17));  // true
console.log(isPrima(15));  // false

// === Contoh: FizzBuzz ===
function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
  }
}
fizzBuzz(15);`,
      penjelasan: 'Tiga pola loop: nested (segitiga), validasi (prima), kondisi majemuk (FizzBuzz).'
    }
  ],
  latihan: `**Selesaikan 4 soal ini (~30 menit):**

**Soal 1 — Faktorial** ⭐
\`faktorial(5)\` → \`120\` · \`faktorial(0)\` → \`1\`
*Petunjuk: loop atau rekursi*

**Soal 2 — Segitiga bintang** ⭐
\`segitiga(4)\` → cetak pola \`*\`, \`**\`, \`***\`, \`****\`
*Petunjuk: nested loop atau String.repeat()*

**Soal 3 — Cek prima** ⭐⭐
\`isPrima(17)\` → \`true\` · \`isPrima(15)\` → \`false\`
*Petunjuk: cek habis dibagi 2 sampai sqrt(n)*

**Soal 4 — FizzBuzz** ⭐⭐
1-30: kelipatan 3 → "Fizz", 5 → "Buzz", 15 → "FizzBuzz"

**Bonus:**
- Soal 5: "Palindrome" — \`isPalindrome("level")\` → true. Reverse string dan bandingkan!`,
  tantangan: 'Soal sulit: "Fibonacci" — return angka Fibonacci ke-n (0,1,1,2,3,5,8...). Bisa iteratif atau rekursif!',
  subTugas: [
    'Baca strategi & contoh solusi',
    'Selesaikan Soal 1-4 di playground',
    'Coba bonus palindrome jika ada waktu',
    'Bandingkan solusi iteratif vs rekursif untuk faktorial',
    'Review: mana yang paling menantang?',
  ],
  referensi: [
    { judul: 'MDN — Loops', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Guide/Loops_and_iteration' },
    { judul: 'MDN — Functions', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Guide/Functions' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Practice: Loops & Functions ===

// === SOAL 1: Faktorial ===
// function faktorial(n) { ... }
// console.log(faktorial(5)); // 120

// === SOAL 2: Segitiga bintang ===
// function segitiga(n) { ... }
// segitiga(4);

// === SOAL 3: Cek prima ===
// function isPrima(n) { ... }
// console.log(isPrima(17)); // true

// === SOAL 4: FizzBuzz ===
// function fizzBuzz(n) { ... }
// fizzBuzz(15);

// === CONTOH JAWABAN (hapus untuk latihan) ===
function faktorial(n) {
  let hasil = 1;
  for (let i = 2; i <= n; i++) hasil *= i;
  return hasil;
}
console.log("Faktorial 5:", faktorial(5));

function segitiga(n) {
  for (let i = 1; i <= n; i++) {
    console.log("*".repeat(i));
  }
}
console.log("\\nSegitiga 4:");
segitiga(4);

function isPrima(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log("\\n17 prima?", isPrima(17));
console.log("15 prima?", isPrima(15));

function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) console.log(i, "FizzBuzz");
    else if (i % 3 === 0) console.log(i, "Fizz");
    else if (i % 5 === 0) console.log(i, "Buzz");
    else console.log(i);
  }
}
console.log("\\nFizzBuzz 15:");
fizzBuzz(15);
`,
  },
}),

/* ---------- HARI 40 ---------- */
CQ_DAY({
  hari: 40,
  judul: 'Latihan: Arrays & Objects II',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Soal array/object menengah: nested, sorting, searching.',
  teori: `
## Level menengah: nested & kompleks

Hari ini lebih menantang — nested arrays, sorting, searching, dan manipulasi object kompleks.

### Konsep baru yang akan dipakai

- **Nested array** → array di dalam array \`[[1,2],[3,4]]\`
- **Flatten** → "ratakan" nested array jadi 1 dimensi
- **Sort** → urutkan array (ascending/descending)
- **Group by** → kelompokkan data berdasarkan property
- **Deep clone** → copy object/array tanpa referensi sama

### Contoh soal + pendekatan

**Soal:** "Flatten" — \`[[1,2],[3,4],[5]]\` → \`[1,2,3,4,5]\`

\`\`\`js
const flat = nested.flat();  // ES2019+
// atau manual:
const flat2 = [].concat(...nested);
\`\`\`

**Soal:** "Group by" — kelompokkan produk berdasarkan kategori.

\`\`\`js
const produk = [
  { nama: "Apel", kat: "buah" },
  { nama: "Wortel", kat: "sayur" },
  { nama: "Jeruk", kat: "buah" },
];
// Output: { buah: [...], sayur: [...] }
\`\`\`

> **Tips:** untuk soal kompleks, pecah jadi sub-masalah kecil. "Group by" = loop + object sebagai penampung.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Contoh: Flatten nested array ===
const nested = [[1, 2], [3, 4], [5]];
console.log(nested.flat());  // [1,2,3,4,5]

// Nested lebih dalam
const deep = [[1, [2, 3]], [4, [5, [6]]]];
console.log(deep.flat(Infinity));  // [1,2,3,4,5,6]

// === Contoh: Group by property ===
const produk = [
  { nama: "Apel", kat: "buah", harga: 5000 },
  { nama: "Wortel", kat: "sayur", harga: 3000 },
  { nama: "Jeruk", kat: "buah", harga: 8000 },
  { nama: "Bayam", kat: "sayur", harga: 4000 },
];

function groupBy(arr, key) {
  return arr.reduce((groups, item) => {
    const k = item[key];
    if (!groups[k]) groups[k] = [];
    groups[k].push(item);
    return groups;
  }, {});
}

const grouped = groupBy(produk, "kat");
console.log(grouped);  // { buah: [...], sayur: [...] }

// === Contoh: Sort custom ===
const sorted = produk.sort((a, b) => a.harga - b.harga);
console.log("Termurah:", sorted[0].nama);  // "Wortel"
console.log("Termahal:", sorted[sorted.length-1].nama);  // "Jeruk"`,
      penjelasan: 'Tiga teknik menengah: flat, groupBy dengan reduce, dan sort custom.'
    }
  ],
  latihan: `**Selesaikan 4 soal ini (~35 menit):**

**Soal 1 — Flatten** ⭐⭐
\`[[1,2],[3,4],[5,6]]\` → \`[1,2,3,4,5,6]\`
*Petunjuk: flat() atau spread + concat*

**Soal 2 — Group by** ⭐⭐⭐
Array produk → group berdasarkan "kategori" → object {kategori: [...]}
*Petunjuk: reduce dengan object sebagai accumulator*

**Soal 3 — Sort harga** ⭐⭐
Array produk {nama, harga} → urutkan termurah ke termahal
*Petunjuk: sort((a,b) => a.harga - b.harga)*

**Soal 4 — Unique values** ⭐⭐
\`[1,2,2,3,3,4,4,5]\` → \`[1,2,3,4,5]\`
*Petunjuk: Set atau filter + indexOf*

**Bonus:**
- Soal 5: "Chunk" — \`[1,2,3,4,5,6]\` size 2 → \`[[1,2],[3,4],[5,6]]\``,
  tantangan: 'Soal sulit: "Transpose matrix" — balik baris↔kolom. \`[[1,2,3],[4,5,6]]\` → \`[[1,4],[2,5],[3,6]]\`',
  subTugas: [
    'Baca strategi & contoh solusi',
    'Selesaikan Soal 1-4 di playground',
    'Coba bonus chunk jika ada waktu',
    'Pelajari groupBy pattern — akan sering dipakai',
    'Review: teknik mana yang paling baru buatmu?',
  ],
  referensi: [
    { judul: 'MDN — Array.prototype.flat', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Global_Objects/Array/flat' },
    { judul: 'MDN — Array.prototype.sort', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Global_Objects/Array/sort' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Practice: Arrays II ===

// TEST DATA
const nested = [[1, 2], [3, 4], [5]];
const produk = [
  { nama: "Apel", kat: "buah", harga: 5000 },
  { nama: "Wortel", kat: "sayur", harga: 3000 },
  { nama: "Jeruk", kat: "buah", harga: 8000 },
  { nama: "Bayam", kat: "sayur", harga: 4000 },
];
const duplikat = [1, 2, 2, 3, 3, 4, 4, 5];

// === SOAL 1: Flatten ===
// console.log(nested.flat()); // [1,2,3,4,5]

// === SOAL 2: Group by kategori ===
// function groupBy(arr, key) { ... }
// console.log(groupBy(produk, "kat"));

// === SOAL 3: Sort harga ===
// const sorted = produk.sort((a,b) => a.harga - b.harga);

// === SOAL 4: Unique ===
// const unique = [...new Set(duplikat)];
// console.log(unique); // [1,2,3,4,5]

// === CONTOH JAWABAN ===
console.log("\\n=== Flat ===");
console.log(nested.flat());

console.log("\\n=== Group by ===");
function groupBy(arr, key) {
  return arr.reduce((groups, item) => {
    const k = item[key];
    if (!groups[k]) groups[k] = [];
    groups[k].push(item);
    return groups;
  }, {});
}
console.log(JSON.stringify(groupBy(produk, "kat"), null, 2));

console.log("\\n=== Sort harga ===");
const sorted = [...produk].sort((a, b) => a.harga - b.harga);
sorted.forEach(p => console.log(p.nama, "-", p.harga));

console.log("\\n=== Unique ===");
console.log([...new Set(duplikat)]);
`,
  },
}),

/* ---------- HARI 41 ---------- */
CQ_DAY({
  hari: 41,
  judul: 'Latihan: Strings & Methods',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Soal manipulasi string: split, join, replace, regex dasar.',
  teori: `
## Strings = teks yang bisa dimanipulasi

String punya banyak method powerful untuk parsing dan transformasi.

### Method penting

\`\`\`js
"hello".length;           // 5
"hello".toUpperCase();    // "HELLO"
"hello".toLowerCase();    // "hello"
"hello world".split(" "); // ["hello", "world"]
["a","b"].join("-");      // "a-b"
"hello".replace("l", "L"); // "heLlo" (hanya pertama!)
"hello".replaceAll("l", "L"); // "heLLo" (semua)
"hello".includes("ell");  // true
"hello".indexOf("l");     // 2
"hello".slice(1, 4);      // "ell"
"hello".trim();           // hapus spasi di awal/akhir
\`\`\`

### Regex dasar

\`\`\`js
"Halo123".match(/\\d+/);   // ["123"] — cari angka
"Halo123".replace(/\\d+/g, "***"); // "Halo***"
/^\\d+$/.test("123");      // true — cek semua angka
\`\`\`

### Contoh soal + pendekatan

**Soal:** "Palindrome" — \`"level"\` → true, \`"hello"\` → false

\`\`\`js
function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === clean.split("").reverse().join("");
}
\`\`\`

> **Tips:** string selalu immutable — method mengembalikan string BARU, tidak mengubah asli.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Contoh: Palindrome ===
function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === clean.split("").reverse().join("");
}

console.log(isPalindrome("level"));     // true
console.log(isPalindrome("hello"));     // false
console.log(isPalindrome("A man a plan a canal Panama")); // true!

// === Contoh: Capitalize words ===
function capitalize(str) {
  return str.toLowerCase().split(" ").map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(" ");
}

console.log(capitalize("halo dunia"));  // "Halo Dunia"

// === Contoh: Hitung vokal ===
function hitungVokal(str) {
  const vokal = ["a","i","u","e","o"];
  return str.toLowerCase().split("").filter(c => vokal.includes(c)).length;
}

console.log(hitungVokal("hello world"));  // 3`,
      penjelasan: 'Tiga soal string klasik dengan solusi modern.'
    }
  ],
  latihan: `**Selesaikan 4 soal ini (~30 menit):**

**Soal 1 — Palindrome** ⭐⭐
\`isPalindrome("level")\` → true · \`"hello"\` → false
*Petunjuk: reverse dan bandingkan*

**Soal 2 — Capitalize** ⭐⭐
\`capitalize("halo dunia")\` → \`"Halo Dunia"\`
*Petunjuk: split → map → join*

**Soal 3 — Hitung vokal** ⭐
\`hitungVokal("hello")\` → \`2\`
*Petunjuk: filter karakter vokal*

**Soal 4 — Reverse words** ⭐⭐
\`"hello world"\` → \`"world hello"\`
*Petunjuk: split(" ").reverse().join(" ")*

**Bonus:**
- Soal 5: "Anagram" — \`isAnagram("listen","silent")\` → true`,
  tantangan: 'Soal sulit: "Valid parentheses" — \`"()[]{}"\` → true, \`"(]"\` → false. Butuh stack!',
  subTugas: [
    'Baca strategi & contoh solusi',
    'Selesaikan Soal 1-4 di playground',
    'Coba bonus anagram jika ada waktu',
    'Pelajari regex dasar untuk validasi',
    'Review: method string mana yang paling berguna?',
  ],
  referensi: [
    { judul: 'MDN — String methods', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Global_Objects/String' },
    { judul: 'MDN — Regular expressions', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Guide/Regular_expressions' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Practice: Strings ===

const test1 = "level";
const test2 = "hello";
const test3 = "halo dunia";
const test4 = "hello world";

// === SOAL 1: Palindrome ===
// function isPalindrome(str) { ... }
// console.log(isPalindrome(test1)); // true

// === SOAL 2: Capitalize ===
// function capitalize(str) { ... }
// console.log(capitalize(test3)); // "Halo Dunia"

// === SOAL 3: Hitung vokal ===
// function hitungVokal(str) { ... }
// console.log(hitungVokal("hello world")); // 3

// === SOAL 4: Reverse words ===
// function reverseWords(str) { ... }
// console.log(reverseWords(test4)); // "world hello"

// === CONTOH JAWABAN ===
function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === clean.split("").reverse().join("");
}
console.log("Palindrome 'level':", isPalindrome("level"));
console.log("Palindrome 'hello':", isPalindrome("hello"));

function capitalize(str) {
  return str.toLowerCase().split(" ").map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(" ");
}
console.log("Capitalize:", capitalize("halo dunia"));

function hitungVokal(str) {
  const vokal = ["a","i","u","e","o"];
  return str.toLowerCase().split("").filter(c => vokal.includes(c)).length;
}
console.log("Vokal 'hello world':", hitungVokal("hello world"));

function reverseWords(str) {
  return str.split(" ").reverse().join(" ");
}
console.log("Reverse words:", reverseWords("hello world"));
`,
  },
}),

/* ---------- HARI 42 ---------- */
CQ_DAY({
  hari: 42,
  judul: 'Latihan: Problem Solving Camp',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Soal campuran: gabungkan konsep multi topik.',
  teori: `
## Camp terakhir Fase 4

Hari ini soal yang menggabungkan **multiple konsep** — array + object + function + loop sekaligus. Ini simulasi soal interview dan proyek nyata.

### Strategi problem solving

1. **Baca soal 2x** — pahami input & output
2. **Pecah masalah** — "group by" = loop + object; "filter+map" = 2 step
3. **Tulis pseudocode** — bahasa manusia dulu
4. **Coding** — implementasi
5. **Test** — coba edge cases

### Contoh soal campuran

**Soal:** "Rekap penjualan" — dari array transaksi, hitung total per kategori.

\`\`\`js
const transaksi = [
  { item: "Apel", kat: "buah", qty: 2, harga: 5000 },
  { item: "Wortel", kat: "sayur", qty: 3, harga: 3000 },
  { item: "Jeruk", kat: "buah", qty: 1, harga: 8000 },
];
// Output: { buah: 18000, sayur: 9000 }
\`\`\`

Butuh: loop + object + reduce + property access.

> **Mental model:** setiap soal adalah kombinasi building blocks yang sudah kamu pelajari. Tidak ada yang benar-benar "baru" — hanya kombinasi baru.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Contoh: Rekap penjualan ===
const transaksi = [
  { item: "Apel", kat: "buah", qty: 2, harga: 5000 },
  { item: "Wortel", kat: "sayur", qty: 3, harga: 3000 },
  { item: "Jeruk", kat: "buah", qty: 1, harga: 8000 },
];

function rekapPenjualan(arr) {
  return arr.reduce((rekap, t) => {
    const total = t.qty * t.harga;
    rekap[t.kat] = (rekap[t.kat] || 0) + total;
    return rekap;
  }, {});
}

console.log(rekapPenjualan(transaksi));
// { buah: 18000, sayur: 9000 }

// === Contoh: Top 3 produk terlaris ===
function topProduk(arr, n = 3) {
  return arr
    .sort((a, b) => b.qty - a.qty)
    .slice(0, n)
    .map(p => p.item);
}

console.log(topProduk(transaksi));  // ["Wortel", "Apel", "Jeruk"]`,
      penjelasan: 'Dua soal campuran: reduce + object, dan sort + slice + map.'
    }
  ],
  latihan: `**Selesaikan 3 soal campuran ini (~40 menit):**

**Soal 1 — Rekap penjualan** ⭐⭐⭐
Dari array transaksi → total per kategori.
*Butuh: reduce + object + property access*

**Soal 2 — Top N produk** ⭐⭐⭐
Dari array transaksi → nama N produk qty terbesar.
*Butuh: sort + slice + map*

**Soal 3 — Filter & transform** ⭐⭐
Dari array user {nama, umur, aktif} → hanya aktif, map ke format "Nama (umur tahun)".
*Butuh: filter + map + template literal*

**Bonus (susah!):**
- Soal 4: "Inventory" — array produk {nama, stok, terjual} → return produk dengan stok < 5`,
  tantangan: 'Soal sulit: "Pyramid" — buat array of arrays berbentuk piramida: \`[[1],[2,2],[3,3,3]]\` untuk n=3',
  subTugas: [
    'Baca strategi problem solving',
    'Pecah setiap soal jadi sub-masalah',
    'Selesaikan Soal 1-3 di playground',
    'Coba bonus inventory jika ada waktu',
    'Review: soal mana yang butuh paling banyak konsep?',
  ],
  referensi: [
    { judul: 'MDN — Array methods', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Global_Objects/Array' },
    { judul: 'javascript.info — Array methods', url: 'https://javascript.info/array-methods' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Practice Camp: Mixed Problems ===

const transaksi = [
  { item: "Apel", kat: "buah", qty: 2, harga: 5000 },
  { item: "Wortel", kat: "sayur", qty: 3, harga: 3000 },
  { item: "Jeruk", kat: "buah", qty: 1, harga: 8000 },
];

const users = [
  { nama: "Raka", umur: 20, aktif: true },
  { nama: "Sari", umur: 25, aktif: false },
  { nama: "Budi", umur: 18, aktif: true },
];

// === SOAL 1: Rekap penjualan ===
// function rekapPenjualan(arr) { ... }
// console.log(rekapPenjualan(transaksi));
// Expected: { buah: 18000, sayur: 9000 }

// === SOAL 2: Top 2 produk ===
// function topProduk(arr, n) { ... }
// console.log(topProduk(transaksi, 2));
// Expected: ["Wortel", "Apel"]

// === SOAL 3: Filter & format ===
// const aktif = users.filter(u => u.aktif).map(u => \`\${u.nama} (\${u.umur} tahun)\`);
// console.log(aktif); // ["Raka (20 tahun)", "Budi (18 tahun)"]

// === CONTOH JAWABAN ===
function rekapPenjualan(arr) {
  return arr.reduce((rekap, t) => {
    const total = t.qty * t.harga;
    rekap[t.kat] = (rekap[t.kat] || 0) + total;
    return rekap;
  }, {});
}
console.log("Rekap:", JSON.stringify(rekapPenjualan(transaksi)));

function topProduk(arr, n = 3) {
  return arr
    .sort((a, b) => b.qty - a.qty)
    .slice(0, n)
    .map(p => p.item);
}
console.log("Top 2:", topProduk(transaksi, 2));

const aktif = users.filter(u => u.aktif).map(u => \`\${u.nama} (\${u.umur} tahun)\`);
console.log("Aktif:", aktif);
`,
  },
}),

/* ---------- HARI 43 ---------- */
CQ_DAY({
  hari: 43,
  judul: 'Latihan: Mixed Problems I',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Review soal yang pernah salah + soal baru.',
  teori: `
## Review & reinforcement

Hari ini fokus **review** — ulangi soal yang pernah kamu salah atau struggles. Otak belajar dari kesalahan, bukan hanya dari keberhasilan.

### Strategi review efektif

1. **Buka catatan** — apa yang kamu pelajari hari ini?
2. **Identifikasi pola salah** — tipe data? off-by-one? lupa break?
3. **Selesaikan ulang** — tanpa melihat solusi
4. **Bandingkan** — pendekatanmu vs solusi optimal

### Topik yang sudah dipelajari di Fase 4

- Arrays & Objects (hari 38, 40)
- Loops & Functions (hari 39)
- Strings (hari 41)
- Mixed problems (hari 42)

> **Pertanyaan reflektif:** dari semua soal sejauh ini, mana yang paling kamu kuasai? Mana yang masih sulit? Itulah fokus review-mu hari ini.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Review cepat: semua konsep ===
// Array + Object + Function + Loop

const students = [
  { nama: "Raka", nilai: [80, 90, 85], hadir: 28 },
  { nama: "Sari", nilai: [95, 88, 92], hadir: 30 },
  { nama: "Budi", nilai: [70, 75, 80], hadir: 25 },
];

// Hitung rata-rata per student
function rataRataNilai(nilai) {
  return nilai.reduce((sum, n) => sum + n, 0) / nilai.length;
}

students.forEach(s => {
  const avg = rataRataNilai(s.nilai);
  console.log(\`\${s.nama}: \${avg.toFixed(1)} (hadir \${s.hadir}/30)\`);
});

// Filter yang rata-rata > 85
const top = students.filter(s => rataRataNilai(s.nilai) > 85);
console.log("Top students:", top.map(s => s.nama));`,
      penjelasan: 'Review konsep: reduce untuk average, forEach untuk iterasi, filter untuk seleksi.'
    }
  ],
  latihan: `**Selesaikan 3 soal ini (~30 menit):**

**Soal 1 — Rata-rata nilai** ⭐⭐
Dari array student {nama, nilai[]} → hitung rata-rata per student.
*Butuh: reduce + map/forEach*

**Soal 2 — Filter top students** ⭐⭐
Dari hasil soal 1 → filter yang rata-rata > 85.
*Butuh: filter + custom function*

**Soal 3 — Rekap kehadiran** ⭐⭐
Dari array student → total kehadiran semua student.
*Butuh: reduce atau loop*

**Review task:**
- Buka catatanmu — soal mana yang pernah salah?
- Selesaikan ulang 1 soal yang pernah kamu struggle
- Tulis: "Yang kupelajari dari kesalahan itu..."`,
  tantangan: 'Bonus: buat "report card" — object {nama, rataRata, grade} untuk setiap student',
  subTugas: [
    'Review catatan 7 hari terakhir',
    'Identifikasi soal yang pernah salah',
    'Selesaikan Soal 1-3 di playground',
    'Selesaikan ulang 1 soal yang pernah struggle',
    'Tulis refleksi: pola kesalahan yang berulang',
  ],
  referensi: [
    { judul: 'MDN — Array methods', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Global_Objects/Array' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Practice: Mixed Review ===

const students = [
  { nama: "Raka", nilai: [80, 90, 85], hadir: 28 },
  { nama: "Sari", nilai: [95, 88, 92], hadir: 30 },
  { nama: "Budi", nilai: [70, 75, 80], hadir: 25 },
];

// === SOAL 1: Rata-rata per student ===
// function rataRataNilai(nilai) { ... }
// students.forEach(s => console.log(s.nama, rataRataNilai(s.nilai)));

// === SOAL 2: Filter top > 85 ===
// const top = students.filter(s => rataRataNilai(s.nilai) > 85);

// === SOAL 3: Total kehadiran ===
// const totalHadir = students.reduce((sum, s) => sum + s.hadir, 0);

// === CONTOH JAWABAN ===
function rataRataNilai(nilai) {
  return nilai.reduce((sum, n) => sum + n, 0) / nilai.length;
}

students.forEach(s => {
  const avg = rataRataNilai(s.nilai);
  console.log(\`\${s.nama}: \${avg.toFixed(1)} avg, \${s.hadir}/30 hadir\`);
});

const top = students.filter(s => rataRataNilai(s.nilai) > 85);
console.log("Top students:", top.map(s => s.nama));

const totalHadir = students.reduce((sum, s) => sum + s.hadir, 0);
console.log("Total kehadiran:", totalHadir);
`,
  },
}),

/* ---------- HARI 44 ---------- */
CQ_DAY({
  hari: 44,
  judul: 'Latihan: Mixed Problems II',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Soal terakhir fase + review catatan.',
  teori: `
## Latihan terakhir sebelum boss!

Hari ini soal penutup Fase 4 — kombinasi semua yang sudah dipelajari. Besok adalah **proyek boss**: To-Do App!

### Yang sudah kamu kuasai

- ✅ Arrays & Objects (manipulasi data)
- ✅ Loops & Functions (logika & reuse)
- ✅ Strings (parsing & transformasi)
- ✅ Problem solving campuran

### Persiapan untuk boss besok

To-Do App butuh:
- **Array of objects** untuk list tugas
- **Functions** untuk tambah/hapus/toggle
- **DOM manipulation** untuk render
- **localStorage** untuk persistensi
- **Events** untuk interaksi

> **Ini saat yang tepat untuk review semua!** Buka kembali materi hari 32-36 jika perlu.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Final review: semua konsep ===
// Data kompleks: array of objects dengan nested array

const tasks = [
  { id: 1, judul: "Baca materi", selesai: true, tags: ["belajar", "html"] },
  { id: 2, judul: "Latihan CSS", selesai: false, tags: ["latihan", "css"] },
  { id: 3, judul: "Tulis catatan", selesai: false, tags: ["catatan"] },
  { id: 4, judul: "Review JS", selesai: true, tags: ["review", "javascript"] },
];

// 1. Filter yang belum selesai
const aktif = tasks.filter(t => !t.selesai);
console.log("Aktif:", aktif.map(t => t.judul));

// 2. Group by tag
const byTag = tasks.reduce((groups, t) => {
  t.tags.forEach(tag => {
    if (!groups[tag]) groups[tag] = [];
    groups[tag].push(t.judul);
  });
  return groups;
}, {});
console.log("By tag:", byTag);

// 3. Statistik
const stats = {
  total: tasks.length,
  selesai: tasks.filter(t => t.selesai).length,
  aktif: tasks.filter(t => !t.selesai).length,
};
console.log("Stats:", stats);`,
      penjelasan: 'Review semua konsep dalam satu contoh: filter, reduce, group by, nested array.'
    }
  ],
  latihan: `**Selesaikan 3 soal terakhir ini (~30 menit):**

**Soal 1 — Task stats** ⭐⭐
Dari array tasks → return {total, selesai, aktif}.
*Butuh: filter + length*

**Soal 2 — Group by tag** ⭐⭐⭐
Dari array tasks dengan tags[] → group judul per tag.
*Butuh: nested loop + reduce + object*

**Soal 3 — Search tasks** ⭐⭐
Fungsi \`cariTask(keyword)\` → return tasks yang judul mengandung keyword.
*Butuh: filter + toLowerCase + includes*

**Review task:**
- Buka catatanmu — tulis 3 hal terpenting yang kamu pelajari minggu ini
- Review materi hari 32-36 (array, object, DOM)
- Siap untuk boss besok!`,
  tantangan: 'Bonus: buat "task sorter" — urutkan tasks berdasarkan: terbaru, nama, atau status',
  subTugas: [
    'Selesaikan Soal 1-3 di playground',
    'Review catatan 7 hari terakhir',
    'Tulis 3 hal terpenting yang dipelajari',
    'Review materi DOM (hari 34-36) untuk persiapan boss',
    'Istirahat — besok boss!',
  ],
  referensi: [
    { judul: 'MDN — Array methods', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Global_Objects/Array' },
  ],
  playground: {
    mode: 'js',
    starterHTML: '',
    starterCSS: '',
    starterJS: `// === Practice: Final Mixed ===

const tasks = [
  { id: 1, judul: "Baca materi", selesai: true, tags: ["belajar", "html"] },
  { id: 2, judul: "Latihan CSS", selesai: false, tags: ["latihan", "css"] },
  { id: 3, judul: "Tulis catatan", selesai: false, tags: ["catatan"] },
  { id: 4, judul: "Review JS", selesai: true, tags: ["review", "javascript"] },
];

// === SOAL 1: Task stats ===
// function stats(arr) { ... }
// Return: { total: 4, selesai: 2, aktif: 2 }

// === SOAL 2: Group by tag ===
// function groupByTag(arr) { ... }
// Return: { belajar: [...], html: [...], latihan: [...], ... }

// === SOAL 3: Search tasks ===
// function cariTask(arr, keyword) { ... }
// cariTask(tasks, "latihan") → tasks yang judul mengandung "latihan"

// === CONTOH JAWABAN ===
function stats(arr) {
  return {
    total: arr.length,
    selesai: arr.filter(t => t.selesai).length,
    aktif: arr.filter(t => !t.selesai).length,
  };
}
console.log("Stats:", stats(tasks));

function groupByTag(arr) {
  return arr.reduce((groups, t) => {
    t.tags.forEach(tag => {
      if (!groups[tag]) groups[tag] = [];
      groups[tag].push(t.judul);
    });
    return groups;
  }, {});
}
console.log("By tag:", JSON.stringify(groupByTag(tasks), null, 2));

function cariTask(arr, keyword) {
  const kw = keyword.toLowerCase();
  return arr.filter(t => t.judul.toLowerCase().includes(kw));
}
console.log("Cari 'latihan':", cariTask(tasks, "latihan").map(t => t.judul));
`,
  },
}),

/* ---------- HARI 45 — PROYEK ---------- */
CQ_DAY({
  hari: 45,
  judul: 'PROYEK: To-Do App',
  jenis: 'proyek',
  durasiMenit: 60,
  tujuan: 'Proyek Fase 4: aplikasi to-do list vanilla JS — tambah, hapus, centang, simpan ke localStorage.',
  teori: `
## 🏆 BOSS BATTLE: To-Do App

Proyek keempat — sekarang kamu membuat aplikasi yang benar-benar berguna!

### Brief Proyek

Buat To-Do App dengan fitur:

**Wajib:**
1. Input untuk menambah tugas baru
2. Tombol tambah / Enter untuk submit
3. List tugas yang tampil dinamis
4. Checkbox untuk tandai selesai/aktif
5. Tombol hapus per tugas
6. Counter: "X tugas tersisa"

**Bonus (kalau ada waktu):**
7. Filter: Semua / Aktif / Selesai
8. Simpan ke localStorage (persist saat refresh)
9. Edit tugas (double-click untuk edit)
10. Animasi saat tambah/hapus

### Yang dinilai

- State management (array of objects)
- DOM manipulation (render dinamis)
- Event handling (click, submit, input)
- localStorage (opsional tapi direkomendasikan)
- UI yang bersih & responsif

> **Ini aplikasi pertamamu yang bisa dipakai sehari-hari!** Portofolio-worthy.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Contoh: To-Do App logic ===
let todos = [];

function tambahTodo(teks) {
  if (!teks.trim()) return;
  todos.push({ id: Date.now(), teks: teks.trim(), selesai: false });
  render();
  saveToStorage();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) todo.selesai = !todo.selesai;
  render();
  saveToStorage();
}

function hapusTodo(id) {
  todos = todos.filter(t => t.id !== id);
  render();
  saveToStorage();
}

function render() {
  const list = document.getElementById("todo-list");
  list.innerHTML = todos.map(t => \`
    <li class="\${t.selesai ? 'selesai' : ''}">
      <input type="checkbox" \${t.selesai ? 'checked' : ''} onchange="toggleTodo(\${t.id})">
      <span>\${t.teks}</span>
      <button onclick="hapusTodo(\${t.id})">×</button>
    </li>
  \`).join("");
  
  const sisa = todos.filter(t => !t.selesai).length;
  document.getElementById("counter").textContent = sisa + " tugas tersisa";
}

function saveToStorage() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Load saat start
todos = JSON.parse(localStorage.getItem("todos")) || [];
render();`,
      penjelasan: 'Logika lengkap to-do app: state, functions, render, localStorage.'
    }
  ],
  latihan: `**MISI PROYEK (~60 menit, bisa 2 hari):**

1. Setup HTML: input, tombol tambah, ul untuk list, counter
2. CSS: styling bersih, checkbox custom, tombol hapus
3. JavaScript state: array todos [{id, teks, selesai}]
4. Functions: tambahTodo, toggleTodo, hapusTodo, render
5. Event listeners: submit form, click tombol, checkbox change
6. Render dinamis: innerHTML dengan template
7. Counter update: "X tugas tersisa"
8. (Bonus) Filter tabs: Semua/Aktif/Selesai
9. (Bonus) localStorage: save & load
10. Self-test: coba semua fitur

**Checklist boss:**
- [ ] Tambah tugas via input + Enter
- [ ] Checkbox toggle selesai/aktif
- [ ] Hapus tugas individual
- [ ] Counter update real-time
- [ ] Render dinamis (tidak ada hardcode)
- [ ] (Bonus) Filter berfungsi
- [ ] (Bonus) Data persist saat refresh
- [ ] UI responsif & rapi`,
  tantangan: 'Bonus XP: tambah fitur "edit" — double-click pada teks untuk edit inline',
  subTugas: [
    'Baca brief & contoh logic',
    'Setup HTML + CSS structure',
    'Implementasi state management',
    'Functions untuk CRUD operations',
    'Event listeners untuk interaksi',
    'Render dinamis dengan innerHTML',
    'Counter & UI feedback',
    'Self-test semua fitur',
  ],
  referensi: [
    { judul: 'MDN — localStorage', url: 'https://developer.mozilla.org/id/docs/Web/API/Window/localStorage' },
    { judul: 'javascript.info — Forms', url: 'https://javascript.info/forms' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>To-Do App</title></head>
<body>
  <main class="app">
    <h1>✅ To-Do App</h1>
    <form id="todo-form">
      <input id="todo-input" placeholder="Tambah tugas baru..." autocomplete="off">
      <button type="submit">Tambah</button>
    </form>
    <div class="filters">
      <button class="filter active" data-filter="semua">Semua</button>
      <button class="filter" data-filter="aktif">Aktif</button>
      <button class="filter" data-filter="selesai">Selesai</button>
    </div>
    <ul id="todo-list"></ul>
    <p id="counter">0 tugas tersisa</p>
  </main>
</body>
</html>`,
    starterCSS: `body { font-family: 'Montserrat', sans-serif; background: #FDF3E1; margin: 0; }
.app { max-width: 600px; margin: 40px auto; padding: 24px; background: #fff; border-radius: 16px; border: 2px solid #E7E0D2; }
h1 { color: #6E0B10; text-align: center; }
form { display: flex; gap: 8px; margin-bottom: 16px; }
input { flex: 1; padding: 12px; border: 2px solid #E7E0D2; border-radius: 10px; font-size: 1rem; }
button { background: #C62828; color: #fff; border: none; padding: 12px 20px; border-radius: 10px; font-weight: 700; cursor: pointer; }
button:hover { background: #A31616; }
.filters { display: flex; gap: 8px; margin-bottom: 16px; }
.filter { background: #FDF3E1; color: #1F2937; border: 2px solid #E7E0D2; padding: 8px 16px; border-radius: 8px; font-size: .85rem; }
.filter.active { background: #6E0B10; color: #fff; border-color: #6E0B10; }
ul { list-style: none; padding: 0; }
li { display: flex; align-items: center; gap: 12px; padding: 12px; border-bottom: 1px solid #E7E0D2; }
li.selesai span { text-decoration: line-through; color: #6B7280; }
li span { flex: 1; }
.btn-hapus { background: #E63946; padding: 6px 12px; font-size: .85rem; }
#counter { text-align: center; color: #6B7280; font-size: .85rem; margin-top: 16px; }
`,
    starterJS: `// === To-Do App ===
let todos = [];
let filter = "semua";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const counter = document.getElementById("counter");

// Load dari localStorage
function loadTodos() {
  try {
    todos = JSON.parse(localStorage.getItem("todos")) || [];
  } catch {
    todos = [];
  }
  render();
}

function saveTodos() {
  try {
    localStorage.setItem("todos", JSON.stringify(todos));
  } catch {}
}

function tambahTodo(teks) {
  if (!teks || !teks.trim()) return;
  todos.push({ id: Date.now(), teks: teks.trim(), selesai: false });
  input.value = "";
  saveTodos();
  render();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.selesai = !todo.selesai;
    saveTodos();
    render();
  }
}

function hapusTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos();
  render();
}

function render() {
  const filtered = filter === "semua" 
    ? todos 
    : filter === "aktif" 
      ? todos.filter(t => !t.selesai) 
      : todos.filter(t => t.selesai);
  
  list.innerHTML = filtered.map(t => \`
    <li class="\${t.selesai ? 'selesai' : ''}">
      <input type="checkbox" \${t.selesai ? 'checked' : ''} onchange="toggleTodo(\${t.id})">
      <span>\${t.teks}</span>
      <button class="btn-hapus" onclick="hapusTodo(\${t.id})">×</button>
    </li>
  \`).join("");
  
  const sisa = todos.filter(t => !t.selesai).length;
  counter.textContent = sisa + " tugas tersisa";
}

// Events
form.addEventListener("submit", (e) => {
  e.preventDefault();
  tambahTodo(input.value);
});

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    render();
  });
});

// Init
loadTodos();
`,
  },
}),

]);
