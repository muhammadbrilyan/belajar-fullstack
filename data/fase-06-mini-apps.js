/* ============================================================
   FASE 6 — Mini Apps (Hari 56-65) — konten lengkap
   Prinsip: belajar dengan membangun, bukan menonton.
   ============================================================ */
CQ_DAYS(6, [

/* ---------- HARI 56 ---------- */
CQ_DAY({
  hari: 56,
  judul: 'Mini App: Counter — Setup & UI',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Membangun Counter App: struktur HTML & styling dasar.',
  teori: `
## Mini App pertama: Counter

Counter App adalah "Hello World"-nya interaksi — sederhana tapi mengajarkan state, events, dan DOM.

### Konsep yang dipakai

- **State**: variabel \`count\` yang menyimpan nilai saat ini
- **UI**: display angka + tombol - dan +
- **Events**: click listener untuk update state & UI

### Struktur yang akan dibangun

\`\`\`
┌─────────────────────┐
│     COUNTER APP     │
│                     │
│        0            │  ← display
│                     │
│   [−]     [+]       │  ← tombol
└─────────────────────┘
\`\`\`

### HTML structure

\`\`\`html
<div class="counter">
  <h1>Counter</h1>
  <div class="display" id="display">0</div>
  <div class="controls">
    <button id="minus">−</button>
    <button id="reset">Reset</button>
    <button id="plus">+</button>
  </div>
</div>
\`\`\`

### CSS pixel-style

\`\`\`css
.display {
  font-family: 'Press Start 2P', monospace;
  font-size: 3rem;
  color: #6E0B10;
}
button {
  background: #C62828;
  color: #fff;
  border: 3px solid #3B0A0D;
  box-shadow: 3px 3px 0 rgba(62,8,10,.85);
}
button:active { transform: translate(3px, 3px); box-shadow: 0 0 0; }
\`\`\`

> **Hari ini fokus UI dulu** — besok kita tambah logika JS. Buat yang terlihat bagus dulu!
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Counter App</title></head>
<body>
  <div class="counter">
    <h1>⚔️ COUNTER</h1>
    <div class="display" id="display">0</div>
    <div class="controls">
      <button id="minus">−</button>
      <button id="reset">RESET</button>
      <button id="plus">+</button>
    </div>
  </div>
</body>
</html>`,
      penjelasan: 'Struktur HTML counter — display + 3 tombol.'
    },
    {
      bahasa: 'css',
      kode: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.counter {
  background: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 6px 6px 0 rgba(62,8,10,.85);
  text-align: center;
}
h1 {
  font-family: 'Press Start 2P', monospace;
  font-size: 1.2rem;
  color: #6E0B10;
  margin-bottom: 24px;
}
.display {
  font-family: 'Press Start 2P', monospace;
  font-size: 3.5rem;
  color: #6E0B10;
  margin-bottom: 24px;
  min-height: 60px;
}
.controls { display: flex; gap: 12px; justify-content: center; }
button {
  font-family: 'Press Start 2P', monospace;
  font-size: .9rem;
  background: #C62828;
  color: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 10px;
  padding: 14px 20px;
  cursor: pointer;
  box-shadow: 4px 4px 0 rgba(62,8,10,.85);
  transition: transform .08s, box-shadow .08s;
}
button:hover { background: #A31616; }
button:active { transform: translate(4px,4px); box-shadow: 0 0 0; }
#reset { background: #6B7280; }
#reset:hover { background: #4B5563; }`,
      penjelasan: 'Styling pixel arcade: font monospace, border tebal, shadow keras, efek tombol tenggelam.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Setup HTML structure counter (display + 3 tombol)
2. Styling CSS: card putih, display besar monospace, tombol merah pixel
3. Layout center di layar
4. Hover & active states untuk tombol
5. Reset button dengan warna berbeda (abu)

**Target:** counter app yang terlihat seperti game arcade — siap untuk logika besok!`,
  tantangan: 'Buat counter dengan ukuran font yang berubah sesuai nilai (kecil = besar angka).',
  subTugas: [
    'Setup HTML structure',
    'Styling CSS pixel arcade',
    'Layout center + responsive',
    'Hover & active button states',
    'Tulis catatan: struktur HTML yang kamu buat',
  ],
  referensi: [
    { judul: 'MDN — Button element', url: 'https://developer.mozilla.org/id/docs/Web/HTML/Element/button' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Counter</title></head>
<body>
  <div class="counter">
    <h1>⚔️ COUNTER</h1>
    <div class="display" id="display">0</div>
    <div class="controls">
      <button id="minus">−</button>
      <button id="reset">RESET</button>
      <button id="plus">+</button>
    </div>
  </div>
</body>
</html>`,
    starterCSS: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.counter {
  background: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 6px 6px 0 rgba(62,8,10,.85);
  text-align: center;
}
h1 { font-family: monospace; font-size: 1.1rem; color: #6E0B10; margin-bottom: 20px; }
.display {
  font-family: monospace;
  font-size: 4rem;
  font-weight: bold;
  color: #6E0B10;
  margin-bottom: 24px;
}
.controls { display: flex; gap: 12px; justify-content: center; }
button {
  font-family: monospace;
  font-size: 1rem;
  background: #C62828;
  color: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 10px;
  padding: 14px 22px;
  cursor: pointer;
  box-shadow: 4px 4px 0 rgba(62,8,10,.85);
  transition: transform .08s, box-shadow .08s;
}
button:hover { background: #A31616; }
button:active { transform: translate(4px,4px); box-shadow: 0 0 0; }
#reset { background: #6B7280; }
`,
    starterJS: `// === Counter App ===
// Besok kita tambah logika di sini!
// Hari ini: UI dulu, logic nanti.

console.log("Counter UI siap! Tambah logika besok.");
`,
  },
}),

/* ---------- HARI 57 ---------- */
CQ_DAY({
  hari: 57,
  judul: 'Mini App: Counter — Logic & Polish',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Menambah logika JS: increment, decrement, reset, animasi.',
  teori: `
## Logika Counter: state + events

Sekarang kita tambahkan JavaScript untuk membuat counter benar-benar berfungsi.

### Konsep inti

1. **State variable**: \`let count = 0\` — menyimpan nilai saat ini
2. **Update function**: mengubah state dan update UI
3. **Event listeners**: tombol → fungsi update

### JavaScript structure

\`\`\`js
let count = 0;
const display = document.getElementById("display");

function updateDisplay() {
  display.textContent = count;
}

document.getElementById("plus").addEventListener("click", () => {
  count++;
  updateDisplay();
});

document.getElementById("minus").addEventListener("click", () => {
  count--;
  updateDisplay();
});

document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  updateDisplay();
});
\`\`\`

### Polish: animasi saat berubah

\`\`\`js
function updateDisplay() {
  display.textContent = count;
  display.classList.remove("pop");
  void display.offsetWidth;  // restart animation
  display.classList.add("pop");
}
\`\`\`

\`\`\`css
@keyframes pop {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}
.pop { animation: pop .2s ease; }
\`\`\`

### Keyboard support

\`\`\`js
document.addEventListener("keydown", (e) => {
  if (e.key === "+" || e.key === "=") count++;
  if (e.key === "-") count--;
  if (e.key === "r") count = 0;
  updateDisplay();
});
\`\`\`

> **Best practice:** pisahkan state (data) dari UI (tampilan). Update state dulu, lalu render UI.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Counter Logic ===
let count = 0;
const display = document.getElementById("display");
const minusBtn = document.getElementById("minus");
const plusBtn = document.getElementById("plus");
const resetBtn = document.getElementById("reset");

function updateDisplay() {
  display.textContent = count;
  // Animasi pop
  display.classList.remove("pop");
  void display.offsetWidth;
  display.classList.add("pop");
}

plusBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});

minusBtn.addEventListener("click", () => {
  count--;
  updateDisplay();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (e.key === "+" || e.key === "=") { count++; updateDisplay(); }
  if (e.key === "-") { count--; updateDisplay(); }
  if (e.key === "r" || e.key === "R") { count = 0; updateDisplay(); }
});

// Init
updateDisplay();`,
      penjelasan: 'Logic lengkap counter: state, update function, event listeners, keyboard support.'
    },
    {
      bahasa: 'css',
      kode: `/* Animasi pop untuk display */
@keyframes pop {
  0% { transform: scale(1); }
  50% { transform: scale(1.15); }
  100% { transform: scale(1); }
}
.pop { animation: pop .2s ease; }

/* Warna berubah berdasarkan nilai */
.display.positif { color: #2EC866; }
.display.negatif { color: #C62828; }
.display.nol { color: #6B7280; }`,
      penjelasan: 'Animasi pop + warna dinamis berdasarkan nilai counter.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Tambah logika: count++, count--, reset
2. Update display setiap perubahan
3. Animasi pop saat angka berubah
4. Warna display: hijau (positif), merah (negatif), abu (nol)
5. Keyboard shortcuts: +, -, R
6. (Bonus) localStorage: simpan nilai counter

**Target:** counter app yang fully functional dengan animasi dan keyboard support.`,
  tantangan: 'Buat counter dengan "langkah" — tombol +5 dan -5, atau counter yang bisa negatif dengan warning.',
  subTugas: [
    'Tambah state variable count',
    'Buat updateDisplay function',
    'Event listeners untuk 3 tombol',
    'Animasi pop saat berubah',
    'Keyboard shortcuts + localStorage (bonus)',
  ],
  referensi: [
    { judul: 'MDN — addEventListener', url: 'https://developer.mozilla.org/id/docs/Web/API/EventTarget/addEventListener' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Counter App</title></head>
<body>
  <div class="counter">
    <h1>⚔️ COUNTER</h1>
    <div class="display" id="display">0</div>
    <div class="controls">
      <button id="minus">−</button>
      <button id="reset">RESET</button>
      <button id="plus">+</button>
    </div>
    <p class="hint">Keyboard: + / - / R</p>
  </div>
</body>
</html>`,
    starterCSS: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.counter {
  background: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 6px 6px 0 rgba(62,8,10,.85);
  text-align: center;
}
h1 { font-family: monospace; font-size: 1.1rem; color: #6E0B10; margin-bottom: 20px; }
.display {
  font-family: monospace;
  font-size: 4rem;
  font-weight: bold;
  color: #6E0B10;
  margin-bottom: 24px;
  transition: color .2s;
}
.display.positif { color: #2EC866; }
.display.negatif { color: #C62828; }
.display.nol { color: #6B7280; }
@keyframes pop {
  0% { transform: scale(1); }
  50% { transform: scale(1.15); }
  100% { transform: scale(1); }
}
.pop { animation: pop .2s ease; }
.controls { display: flex; gap: 12px; justify-content: center; }
button {
  font-family: monospace;
  font-size: 1rem;
  background: #C62828;
  color: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 10px;
  padding: 14px 22px;
  cursor: pointer;
  box-shadow: 4px 4px 0 rgba(62,8,10,.85);
  transition: transform .08s, box-shadow .08s;
}
button:hover { background: #A31616; }
button:active { transform: translate(4px,4px); box-shadow: 0 0 0; }
#reset { background: #6B7280; }
.hint { margin-top: 16px; color: #6B7280; font-size: .8rem; }
`,
    starterJS: `// === Counter Logic ===
let count = 0;
const display = document.getElementById("display");

function updateDisplay() {
  display.textContent = count;
  
  // Warna berdasarkan nilai
  display.className = "display";
  if (count > 0) display.classList.add("positif");
  else if (count < 0) display.classList.add("negatif");
  else display.classList.add("nol");
  
  // Animasi pop
  display.classList.remove("pop");
  void display.offsetWidth;
  display.classList.add("pop");
}

document.getElementById("plus").addEventListener("click", () => {
  count++;
  updateDisplay();
});

document.getElementById("minus").addEventListener("click", () => {
  count--;
  updateDisplay();
});

document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  updateDisplay();
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (e.key === "+" || e.key === "=") { count++; updateDisplay(); }
  if (e.key === "-") { count--; updateDisplay(); }
  if (e.key === "r" || e.key === "R") { count = 0; updateDisplay(); }
});

// Init
updateDisplay();
`,
  },
}),

/* ---------- HARI 58 ---------- */
CQ_DAY({
  hari: 58,
  judul: 'Mini App: Calculator — Layout',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Membuat tampilan kalkulator dengan grid tombol.',
  teori: `
## Kalkulator: layout dulu

Kalkulator adalah mini app klasik — grid tombol, display, dan logika operasi.

### Struktur HTML

\`\`\`html
<div class="calculator">
  <div class="display" id="display">0</div>
  <div class="keys">
    <button class="key clear">C</button>
    <button class="key">±</button>
    <button class="key">%</button>
    <button class="key op">÷</button>
    
    <button class="key">7</button>
    <button class="key">8</button>
    <button class="key">9</button>
    <button class="key op">×</button>
    
    <button class="key">4</button>
    <button class="key">5</button>
    <button class="key">6</button>
    <button class="key op">−</button>
    
    <button class="key">1</button>
    <button class="key">2</button>
    <button class="key">3</button>
    <button class="key op">+</button>
    
    <button class="key zero">0</button>
    <button class="key">.</button>
    <button class="key equals">=</button>
  </div>
</div>
\`\`\`

### CSS Grid untuk tombol

\`\`\`css
.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.key {
  padding: 20px;
  font-size: 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: #fff;
  border: 2px solid #E7E0D2;
}
.key:hover { background: #FDF3E1; }
.key.op { background: #C62828; color: #fff; }
.key.equals { background: #6E0B10; color: #fff; grid-row: span 2; }
.key.clear { background: #E63946; color: #fff; }
.key.zero { grid-column: span 2; }
\`\`\`

### Display

\`\`\`css
.display {
  background: #1F2937;
  color: #fff;
  padding: 20px;
  text-align: right;
  font-size: 2.5rem;
  font-family: monospace;
  border-radius: 10px;
  margin-bottom: 16px;
  min-height: 60px;
}
\`\`\`

> **Hari ini fokus layout** — besok kita tambah logika kalkulasi.
`,
  contohKode: [
    {
      bahasa: 'html',
      kode: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Kalkulator</title></head>
<body>
  <div class="calculator">
    <div class="display" id="display">0</div>
    <div class="keys">
      <button class="key clear">C</button>
      <button class="key">±</button>
      <button class="key">%</button>
      <button class="key op">÷</button>
      <button class="key">7</button>
      <button class="key">8</button>
      <button class="key">9</button>
      <button class="key op">×</button>
      <button class="key">4</button>
      <button class="key">5</button>
      <button class="key">6</button>
      <button class="key op">−</button>
      <button class="key">1</button>
      <button class="key">2</button>
      <button class="key">3</button>
      <button class="key op">+</button>
      <button class="key zero">0</button>
      <button class="key">.</button>
      <button class="key equals">=</button>
    </div>
  </div>
</body>
</html>`,
      penjelasan: 'Struktur HTML kalkulator dengan grid 4 kolom.'
    },
    {
      bahasa: 'css',
      kode: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.calculator {
  background: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 6px 6px 0 rgba(62,8,10,.85);
  width: 320px;
}
.display {
  background: #1F2937;
  color: #fff;
  padding: 20px;
  text-align: right;
  font-size: 2.5rem;
  font-family: monospace;
  border-radius: 10px;
  margin-bottom: 16px;
  min-height: 70px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}
.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.key {
  padding: 18px;
  font-size: 1.3rem;
  font-weight: 600;
  border: 2px solid #E7E0D2;
  border-radius: 10px;
  cursor: pointer;
  background: #fff;
  transition: background .15s, transform .08s;
}
.key:hover { background: #FDF3E1; }
.key:active { transform: scale(.95); }
.key.op { background: #C62828; color: #fff; border-color: #8B1015; }
.key.op:hover { background: #A31616; }
.key.equals { background: #6E0B10; color: #fff; border-color: #4A080B; }
.key.equals:hover { background: #8B1015; }
.key.clear { background: #E63946; color: #fff; border-color: #B02A37; }
.key.zero { grid-column: span 2; }`,
      penjelasan: 'Styling kalkulator: grid 4 kolom, display gelap, tombol berwarna per fungsi.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Setup HTML kalkulator (display + grid tombol)
2. CSS grid 4 kolom dengan gap
3. Styling display: background gelap, teks putih, align right
4. Tombol: hover, active, warna per fungsi (op/equals/clear)
5. Layout center + card style

**Target:** kalkulator yang terlihat profesional — siap untuk logika besok!`,
  tantangan: 'Buat kalkulator dengan "tampilan kecil" — angka panjang otomatis mengecil font-size-nya.',
  subTugas: [
    'Setup HTML structure kalkulator',
    'CSS grid untuk tombol',
    'Styling display',
    'Warna & state untuk tombol',
    'Tulis catatan: struktur grid yang kamu buat',
  ],
  referensi: [
    { judul: 'MDN — CSS Grid', url: 'https://developer.mozilla.org/id/docs/Learn/CSS/CSS_layout/Grids' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Kalkulator</title></head>
<body>
  <div class="calculator">
    <div class="display" id="display">0</div>
    <div class="keys">
      <button class="key clear">C</button>
      <button class="key">±</button>
      <button class="key">%</button>
      <button class="key op">÷</button>
      <button class="key">7</button>
      <button class="key">8</button>
      <button class="key">9</button>
      <button class="key op">×</button>
      <button class="key">4</button>
      <button class="key">5</button>
      <button class="key">6</button>
      <button class="key op">−</button>
      <button class="key">1</button>
      <button class="key">2</button>
      <button class="key">3</button>
      <button class="key op">+</button>
      <button class="key zero">0</button>
      <button class="key">.</button>
      <button class="key equals">=</button>
    </div>
  </div>
</body>
</html>`,
    starterCSS: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.calculator {
  background: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 6px 6px 0 rgba(62,8,10,.85);
  width: 320px;
}
.display {
  background: #1F2937;
  color: #fff;
  padding: 20px;
  text-align: right;
  font-size: 2.5rem;
  font-family: monospace;
  border-radius: 10px;
  margin-bottom: 16px;
  min-height: 70px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}
.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.key {
  padding: 18px;
  font-size: 1.3rem;
  font-weight: 600;
  border: 2px solid #E7E0D2;
  border-radius: 10px;
  cursor: pointer;
  background: #fff;
  transition: background .15s, transform .08s;
}
.key:hover { background: #FDF3E1; }
.key:active { transform: scale(.95); }
.key.op { background: #C62828; color: #fff; border-color: #8B1015; }
.key.op:hover { background: #A31616; }
.key.equals { background: #6E0B10; color: #fff; border-color: #4A080B; }
.key.clear { background: #E63946; color: #fff; border-color: #B02A37; }
.key.zero { grid-column: span 2; }`,
    starterJS: `// === Calculator Logic ===
// Besok kita tambah logika kalkulasi!
// Hari ini: layout dulu.

console.log("Calculator layout siap! Tambah logic besok.");
`,
  },
}),

/* ---------- HARI 59 ---------- */
CQ_DAY({
  hari: 59,
  judul: 'Mini App: Calculator — Logic',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Logika kalkulator: operasi, eval aman, tampilan hasil.',
  teori: `
## Logika Kalkulator: state machine

Kalkulator butuh state management yang hati-hati — display, operand, operator.

### State yang dibutuhkan

\`\`\`js
let display = "0";      // tampilan saat ini
let firstNum = null;    // angka pertama
let operator = null;    // operator yang dipilih
let waitingForSecond = false; // menunggu input kedua
\`\`\`

### Event handling

\`\`\`js
// Klik angka
document.querySelectorAll(".key:not(.op):not(.equals):not(.clear)").forEach(btn => {
  btn.addEventListener("click", () => {
    inputNumber(btn.textContent);
  });
});

// Klik operator
document.querySelectorAll(".op").forEach(btn => {
  btn.addEventListener("click", () => {
    setOperator(btn.textContent);
  });
});

// Klik equals
document.querySelector(".equals").addEventListener("click", calculate);
\`\`\`

### Fungsi inti

\`\`\`js
function inputNumber(num) {
  if (waitingForSecond) {
    display = num;
    waitingForSecond = false;
  } else {
    display = display === "0" ? num : display + num;
  }
  updateDisplay();
}

function setOperator(op) {
  if (operator && !waitingForSecond) calculate();
  firstNum = parseFloat(display);
  operator = op;
  waitingForSecond = true;
}

function calculate() {
  if (!operator || firstNum === null) return;
  const secondNum = parseFloat(display);
  let result;
  
  switch(operator) {
    case "+": result = firstNum + secondNum; break;
    case "−": result = firstNum - secondNum; break;
    case "×": result = firstNum * secondNum; break;
    case "÷": result = secondNum !== 0 ? firstNum / secondNum : "Error"; break;
  }
  
  display = String(result);
  operator = null;
  firstNum = null;
  waitingForSecond = true;
  updateDisplay();
}
\`\`\`

### JANGAN pakai eval()!

\`eval()\` berbahaya — bisa menjalankan kode arbitrary. Pakai switch/if untuk operasi.

> **State machine** adalah pola penting — kalkulator, form wizard, game states semuanya pakai ini.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Calculator Logic ===
let display = "0";
let firstNum = null;
let operator = null;
let waitingForSecond = false;

const displayEl = document.getElementById("display");

function updateDisplay() {
  displayEl.textContent = display;
}

function inputNumber(num) {
  if (waitingForSecond) {
    display = num;
    waitingForSecond = false;
  } else {
    display = display === "0" ? num : display + num;
  }
  updateDisplay();
}

function inputDecimal() {
  if (waitingForSecond) {
    display = "0.";
    waitingForSecond = false;
  } else if (!display.includes(".")) {
    display += ".";
  }
  updateDisplay();
}

function setOperator(op) {
  if (operator && !waitingForSecond) calculate();
  firstNum = parseFloat(display);
  operator = op;
  waitingForSecond = true;
}

function calculate() {
  if (!operator || firstNum === null) return;
  const secondNum = parseFloat(display);
  let result;
  
  switch(operator) {
    case "+": result = firstNum + secondNum; break;
    case "−": result = firstNum - secondNum; break;
    case "×": result = firstNum * secondNum; break;
    case "÷": result = secondNum !== 0 ? firstNum / secondNum : "Error"; break;
  }
  
  display = String(result);
  operator = null;
  firstNum = null;
  waitingForSecond = true;
  updateDisplay();
}

function clearAll() {
  display = "0";
  firstNum = null;
  operator = null;
  waitingForSecond = false;
  updateDisplay();
}

// Event listeners
document.querySelectorAll(".key").forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.textContent;
    if (val === "C") clearAll();
    else if (val === ".") inputDecimal();
    else if (["+", "−", "×", "÷"].includes(val)) setOperator(val);
    else if (val === "=") calculate();
    else inputNumber(val);
  });
});

// Init
updateDisplay();`,
      penjelasan: 'Logic kalkulator lengkap: state machine, input handling, operasi, error handling.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. State variables: display, firstNum, operator, waitingForSecond
2. inputNumber() untuk angka
3. inputDecimal() untuk titik desimal
4. setOperator() untuk memilih operasi
5. calculate() dengan switch statement
6. clearAll() untuk reset
7. Event listeners untuk semua tombol
8. Test: 5+3=8, 10÷2=5, 7×8=56

**Target:** kalkulator yang berfungsi penuh untuk operasi dasar.`,
  tantangan: 'Buat kalkulator dengan "riwayat" — tampilkan operasi terakhir di atas display.',
  subTugas: [
    'Pahami state machine kalkulator',
    'Implementasi inputNumber & inputDecimal',
    'Implementasi setOperator & calculate',
    'Event listeners untuk semua tombol',
    'Test semua operasi',
  ],
  referensi: [
    { judul: 'MDN — switch statement', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Statements/switch' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Kalkulator</title></head>
<body>
  <div class="calculator">
    <div class="display" id="display">0</div>
    <div class="keys">
      <button class="key clear">C</button>
      <button class="key">±</button>
      <button class="key">%</button>
      <button class="key op">÷</button>
      <button class="key">7</button>
      <button class="key">8</button>
      <button class="key">9</button>
      <button class="key op">×</button>
      <button class="key">4</button>
      <button class="key">5</button>
      <button class="key">6</button>
      <button class="key op">−</button>
      <button class="key">1</button>
      <button class="key">2</button>
      <button class="key">3</button>
      <button class="key op">+</button>
      <button class="key zero">0</button>
      <button class="key">.</button>
      <button class="key equals">=</button>
    </div>
  </div>
</body>
</html>`,
    starterCSS: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.calculator {
  background: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 6px 6px 0 rgba(62,8,10,.85);
  width: 320px;
}
.display {
  background: #1F2937;
  color: #fff;
  padding: 20px;
  text-align: right;
  font-size: 2.5rem;
  font-family: monospace;
  border-radius: 10px;
  margin-bottom: 16px;
  min-height: 70px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}
.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.key {
  padding: 18px;
  font-size: 1.3rem;
  font-weight: 600;
  border: 2px solid #E7E0D2;
  border-radius: 10px;
  cursor: pointer;
  background: #fff;
  transition: background .15s, transform .08s;
}
.key:hover { background: #FDF3E1; }
.key:active { transform: scale(.95); }
.key.op { background: #C62828; color: #fff; border-color: #8B1015; }
.key.op:hover { background: #A31616; }
.key.equals { background: #6E0B10; color: #fff; border-color: #4A080B; }
.key.clear { background: #E63946; color: #fff; border-color: #B02A37; }
.key.zero { grid-column: span 2; }`,
    starterJS: `// === Calculator Logic ===
let display = "0";
let firstNum = null;
let operator = null;
let waitingForSecond = false;

const displayEl = document.getElementById("display");

function updateDisplay() {
  displayEl.textContent = display;
}

function inputNumber(num) {
  if (waitingForSecond) {
    display = num;
    waitingForSecond = false;
  } else {
    display = display === "0" ? num : display + num;
  }
  updateDisplay();
}

function inputDecimal() {
  if (waitingForSecond) {
    display = "0.";
    waitingForSecond = false;
  } else if (!display.includes(".")) {
    display += ".";
  }
  updateDisplay();
}

function setOperator(op) {
  if (operator && !waitingForSecond) calculate();
  firstNum = parseFloat(display);
  operator = op;
  waitingForSecond = true;
}

function calculate() {
  if (!operator || firstNum === null) return;
  const secondNum = parseFloat(display);
  let result;
  switch(operator) {
    case "+": result = firstNum + secondNum; break;
    case "−": result = firstNum - secondNum; break;
    case "×": result = firstNum * secondNum; break;
    case "÷": result = secondNum !== 0 ? firstNum / secondNum : "Error"; break;
  }
  display = String(result);
  operator = null;
  firstNum = null;
  waitingForSecond = true;
  updateDisplay();
}

function clearAll() {
  display = "0";
  firstNum = null;
  operator = null;
  waitingForSecond = false;
  updateDisplay();
}

document.querySelectorAll(".key").forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.textContent;
    if (val === "C") clearAll();
    else if (val === ".") inputDecimal();
    else if (["+", "−", "×", "÷"].includes(val)) setOperator(val);
    else if (val === "=") calculate();
    else inputNumber(val);
  });
});

updateDisplay();
`,
  },
}),

/* ---------- HARI 60 ---------- */
CQ_DAY({
  hari: 60,
  judul: 'Mini App: Quiz — Data & Render',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Struktur data soal & render pertanyaan pertama.',
  teori: `
## Quiz App: data-driven

Quiz adalah contoh sempurna **data-driven UI** — semua soal disimpan dalam array, UI di-render dari data.

### Struktur data soal

\`\`\`js
const questions = [
  {
    question: "Apa kepanjangan HTML?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language", "Hyperlink Text Mode Language"],
    correct: 0,  // index jawaban benar
    explanation: "HTML = HyperText Markup Language"
  },
  {
    question: "Tag HTML untuk link adalah...",
    options: ["<link>", "<a>", "<href>", "<url>"],
    correct: 1,
    explanation: "<a href='...'> untuk hyperlink"
  },
  // ... lebih banyak soal
];
\`\`\`

### State management

\`\`\`js
let currentQuestion = 0;
let score = 0;
let answers = [];  // simpan jawaban user
\`\`\`

### Render function

\`\`\`js
function renderQuestion() {
  const q = questions[currentQuestion];
  
  document.getElementById("question").textContent = q.question;
  document.getElementById("progress").textContent = \`\${currentQuestion + 1} / \${questions.length}\`;
  
  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";
  
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = option;
    btn.addEventListener("click", () => selectAnswer(index));
    optionsContainer.appendChild(btn);
  });
}
\`\`\`

> **Data-driven** adalah pola penting — quiz, produk, menu, semua bisa di-render dari array data.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Quiz Data & Render ===
const questions = [
  {
    question: "Apa kepanjangan HTML?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language"],
    correct: 0,
    explanation: "HTML = HyperText Markup Language"
  },
  {
    question: "Tag untuk paragraf adalah...",
    options: ["<paragraph>", "<p>", "<text>", "<body>"],
    correct: 1,
    explanation: "<p> adalah tag paragraf"
  },
  {
    question: "CSS berfungsi untuk...",
    options: ["Struktur", "Styling", "Database", "Server"],
    correct: 1,
    explanation: "CSS untuk styling/penampilan"
  },
];

let currentQuestion = 0;
let score = 0;
let answers = [];

function renderQuestion() {
  const q = questions[currentQuestion];
  
  document.getElementById("question").textContent = q.question;
  document.getElementById("progress").textContent = \`Soal \${currentQuestion + 1} dari \${questions.length}\`;
  
  const container = document.getElementById("options");
  container.innerHTML = "";
  
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => selectAnswer(index));
    container.appendChild(btn);
  });
}

function selectAnswer(index) {
  const q = questions[currentQuestion];
  const isCorrect = index === q.correct;
  
  answers.push({ question: currentQuestion, answer: index, correct: isCorrect });
  if (isCorrect) score++;
  
  // TODO: tampilkan feedback & next button
  console.log("Jawaban:", index, "Benar?", isCorrect);
}

// Init
renderQuestion();`,
      penjelasan: 'Data structure + render function untuk quiz app.'
    },
    {
      bahasa: 'html',
      kode: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Quiz</title></head>
<body>
  <div class="quiz">
    <div class="progress" id="progress">Soal 1 dari 3</div>
    <h2 id="question"></h2>
    <div class="options" id="options"></div>
    <button id="next" class="next-btn" style="display:none">Next →</button>
    <div id="result" style="display:none"></div>
  </div>
</body>
</html>`,
      penjelasan: 'Struktur HTML quiz app.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Array questions dengan 5 soal (question, options, correct, explanation)
2. State: currentQuestion, score, answers
3. renderQuestion() untuk tampilkan soal saat ini
4. selectAnswer() untuk catat jawaban
5. Progress indicator: "Soal X dari Y"

**Target:** quiz yang bisa render soal pertama dan mencatat jawaban.`,
  tantangan: 'Buat quiz dengan "kategori" — filter soal berdasarkan topik (HTML, CSS, JS).',
  subTugas: [
    'Buat array questions dengan data lengkap',
    'State management untuk quiz',
    'renderQuestion() function',
    'selectAnswer() function',
    'Tulis catatan: struktur data yang kamu buat',
  ],
  referensi: [
    { judul: 'MDN — createElement', url: 'https://developer.mozilla.org/id/docs/Web/API/Document/createElement' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Quiz App</title></head>
<body>
  <div class="quiz">
    <div class="progress" id="progress">Soal 1 dari 3</div>
    <h2 id="question"></h2>
    <div class="options" id="options"></div>
    <div id="feedback"></div>
    <button id="next" class="next-btn" style="display:none">Next →</button>
    <div id="result" style="display:none"></div>
  </div>
</body>
</html>`,
    starterCSS: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.quiz {
  background: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 6px 6px 0 rgba(62,8,10,.85);
  width: 500px;
  max-width: 90%;
}
.progress { color: #6B7280; font-size: .85rem; margin-bottom: 16px; }
h2 { color: #6E0B10; margin-bottom: 24px; }
.options { display: flex; flex-direction: column; gap: 12px; }
.option-btn {
  padding: 14px 18px;
  border: 2px solid #E7E0D2;
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
  text-align: left;
  font-size: 1rem;
  transition: background .15s, border-color .15s;
}
.option-btn:hover { background: #FDF3E1; border-color: #C62828; }
.option-btn.correct { background: #E5F9EC; border-color: #2EC866; }
.option-btn.wrong { background: #FFE5E5; border-color: #E63946; }
.next-btn {
  margin-top: 20px;
  background: #C62828;
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
}
#feedback { margin-top: 16px; padding: 12px; border-radius: 8px; display: none; }
#feedback.correct { background: #E5F9EC; color: #2EC866; }
#feedback.wrong { background: #FFE5E5; color: #E63946; }
#result { margin-top: 20px; text-align: center; font-size: 1.2rem; font-weight: 700; color: #6E0B10; }
`,
    starterJS: `// === Quiz App ===
const questions = [
  {
    question: "Apa kepanjangan HTML?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language"],
    correct: 0,
    explanation: "HTML = HyperText Markup Language"
  },
  {
    question: "Tag untuk paragraf adalah...",
    options: ["<paragraph>", "<p>", "<text>", "<body>"],
    correct: 1,
    explanation: "<p> adalah tag paragraf"
  },
  {
    question: "CSS berfungsi untuk...",
    options: ["Struktur", "Styling", "Database", "Server"],
    correct: 1,
    explanation: "CSS untuk styling/penampilan"
  },
];

let currentQuestion = 0;
let score = 0;
let answers = [];

const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next");
const resultEl = document.getElementById("result");

function renderQuestion() {
  const q = questions[currentQuestion];
  progressEl.textContent = \`Soal \${currentQuestion + 1} dari \${questions.length}\`;
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  feedbackEl.style.display = "none";
  nextBtn.style.display = "none";
  
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => selectAnswer(index));
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(index) {
  const q = questions[currentQuestion];
  const isCorrect = index === q.correct;
  
  answers.push({ question: currentQuestion, answer: index, correct: isCorrect });
  if (isCorrect) score++;
  
  // Disable semua buttons
  optionsEl.querySelectorAll(".option-btn").forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
    else if (i === index && !isCorrect) btn.classList.add("wrong");
  });
  
  // Tampilkan feedback
  feedbackEl.textContent = isCorrect 
    ? "✅ Benar! " + q.explanation 
    : "❌ Salah. " + q.explanation;
  feedbackEl.className = isCorrect ? "correct" : "wrong";
  feedbackEl.style.display = "block";
  
  nextBtn.style.display = "block";
  nextBtn.textContent = currentQuestion < questions.length - 1 ? "Next →" : "Lihat Hasil";
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionEl.style.display = "none";
  optionsEl.style.display = "none";
  progressEl.style.display = "none";
  nextBtn.style.display = "none";
  feedbackEl.style.display = "none";
  
  const percentage = Math.round((score / questions.length) * 100);
  resultEl.innerHTML = \`
    <h2>Quiz Selesai!</h2>
    <p style="font-size:3rem;margin:16px 0">\${score}/\${questions.length}</p>
    <p>Skor: \${percentage}%</p>
    <p style="color:#6B7280;margin-top:12px">\${percentage >= 70 ? "🎉 Bagus!" : "📚 Perlu belajar lagi"}</p>
  \`;
  resultEl.style.display = "block";
}

nextBtn.addEventListener("click", nextQuestion);

// Init
renderQuestion();
`,
  },
}),

/* ---------- HARI 61 ---------- */
CQ_DAY({
  hari: 61,
  judul: 'Mini App: Quiz — Logic & Score',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Logika jawaban, skor, dan layar hasil.',
  teori: `
## Quiz Logic: dari render ke hasil

Hari ini kita lengkapi logika quiz: penilaian, navigasi, dan layar hasil.

### Flow quiz

\`\`\`
Start → Render Soal → User Jawab → Feedback → Next → ... → Hasil
\`\`\`

### State yang lengkap

\`\`\`js
let currentQuestion = 0;
let score = 0;
let answers = [];  // [{question, answer, correct}]
let quizFinished = false;
\`\`\`

### Penilaian

\`\`\`js
function selectAnswer(index) {
  const q = questions[currentQuestion];
  const isCorrect = index === q.correct;
  
  answers.push({
    questionIndex: currentQuestion,
    selected: index,
    correct: q.correct,
    isCorrect: isCorrect
  });
  
  if (isCorrect) score++;
  
  // Disable buttons, show feedback
  // ...
}
\`\`\`

### Layar hasil

\`\`\`js
function showResult() {
  const percentage = Math.round((score / questions.length) * 100);
  const grade = percentage >= 90 ? "A" : percentage >= 80 ? "B" : percentage >= 70 ? "C" : "D";
  
  resultEl.innerHTML = \`
    <h2>Quiz Selesai!</h2>
    <div class="score">\${score}/\${questions.length}</div>
    <div class="grade">Grade: \${grade}</div>
    <p>\${percentage}% benar</p>
    \${percentage >= 70 ? "🎉 Kerja bagus!" : "📚 Perlu review lagi"}
  \`;
}
\`\`\`

### Review jawaban (opsional)

\`\`\`js
function showReview() {
  answers.forEach((a, i) => {
    const q = questions[a.questionIndex];
    console.log(\`Soal \${i+1}: \${a.isCorrect ? "✅" : "❌"}\`);
    console.log("Pertanyaan:", q.question);
    console.log("Jawabanmu:", q.options[a.selected]);
    console.log("Jawaban benar:", q.options[q.correct]);
    console.log("Penjelasan:", q.explanation);
  });
}
\`\`\`

> **State machine** lagi — quiz punya states: playing, answered, finished. Setiap state punya UI berbeda.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Quiz Logic Lengkap ===
function selectAnswer(index) {
  const q = questions[currentQuestion];
  const isCorrect = index === q.correct;
  
  answers.push({
    questionIndex: currentQuestion,
    selected: index,
    correct: q.correct,
    isCorrect
  });
  
  if (isCorrect) score++;
  
  // Disable semua option buttons
  optionsEl.querySelectorAll(".option-btn").forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
    else if (i === index && !isCorrect) btn.classList.add("wrong");
  });
  
  // Tampilkan feedback
  feedbackEl.textContent = isCorrect 
    ? "✅ Benar! " + q.explanation 
    : "❌ Salah. " + q.explanation;
  feedbackEl.className = isCorrect ? "correct" : "wrong";
  feedbackEl.style.display = "block";
  
  // Tampilkan next button
  nextBtn.style.display = "block";
  nextBtn.textContent = currentQuestion < questions.length - 1 ? "Next →" : "Lihat Hasil";
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizFinished = true;
  const percentage = Math.round((score / questions.length) * 100);
  const grade = percentage >= 90 ? "A" : percentage >= 80 ? "B" : percentage >= 70 ? "C" : "D";
  
  // Hide quiz elements
  questionEl.style.display = "none";
  optionsEl.style.display = "none";
  progressEl.style.display = "none";
  nextBtn.style.display = "none";
  feedbackEl.style.display = "none";
  
  // Show result
  resultEl.innerHTML = \`
    <h2>Quiz Selesai!</h2>
    <div style="font-size:3rem;font-weight:bold;color:#6E0B10;margin:16px 0">
      \${score}/\${questions.length}
    </div>
    <div style="font-size:1.5rem;font-weight:700">Grade: \${grade}</div>
    <p style="color:#6B7280">\${percentage}% benar</p>
    <p style="margin-top:16px">\${percentage >= 70 ? "🎉 Kerja bagus!" : "📚 Perlu review materi lagi"}</p>
  \`;
  resultEl.style.display = "block";
}

// Review function
function showReview() {
  console.log("=== Review Jawaban ===");
  answers.forEach((a, i) => {
    const q = questions[a.questionIndex];
    console.log(\`Soal \${i+1}: \${a.isCorrect ? "✅" : "❌"}\`);
    console.log("  Q:", q.question);
    console.log("  Jawabanmu:", q.options[a.selected]);
    console.log("  Benar:", q.options[q.correct]);
    console.log("  \${q.explanation}\\n");
  });
}`,
      penjelasan: 'Logic lengkap: selectAnswer, nextQuestion, showResult, showReview.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Lengkapi selectAnswer() dengan feedback benar/salah
2. Disable buttons setelah jawaban dipilih
3. Next button: "Next →" atau "Lihat Hasil"
4. nextQuestion() untuk navigasi
5. showResult() dengan skor, grade, dan pesan
6. (Bonus) showReview() untuk review semua jawaban

**Target:** quiz app yang bisa selesai dan menampilkan hasil dengan benar.`,
  tantangan: 'Buat quiz dengan "review mode" — setelah selesai, user bisa lihat semua jawaban dengan penjelasan.',
  subTugas: [
    'Implementasi selectAnswer() lengkap',
    'Implementasi nextQuestion()',
    'Implementasi showResult() dengan grade',
    'Tampilkan feedback benar/salah',
    'Test: jawab semua soal sampai hasil',
  ],
  referensi: [
    { judul: 'MDN — Array.prototype.forEach', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Quiz App</title></head>
<body>
  <div class="quiz">
    <div class="progress" id="progress">Soal 1 dari 3</div>
    <h2 id="question"></h2>
    <div class="options" id="options"></div>
    <div id="feedback"></div>
    <button id="next" class="next-btn" style="display:none">Next →</button>
    <div id="result" style="display:none"></div>
  </div>
</body>
</html>`,
    starterCSS: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.quiz {
  background: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 6px 6px 0 rgba(62,8,10,.85);
  width: 500px;
  max-width: 90%;
}
.progress { color: #6B7280; font-size: .85rem; margin-bottom: 16px; }
h2 { color: #6E0B10; margin-bottom: 24px; }
.options { display: flex; flex-direction: column; gap: 12px; }
.option-btn {
  padding: 14px 18px;
  border: 2px solid #E7E0D2;
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
  text-align: left;
  font-size: 1rem;
  transition: background .15s, border-color .15s;
}
.option-btn:hover:not(:disabled) { background: #FDF3E1; border-color: #C62828; }
.option-btn:disabled { cursor: default; }
.option-btn.correct { background: #E5F9EC; border-color: #2EC866; }
.option-btn.wrong { background: #FFE5E5; border-color: #E63946; }
.next-btn {
  margin-top: 20px;
  background: #C62828;
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
}
#feedback { margin-top: 16px; padding: 12px; border-radius: 8px; display: none; }
#feedback.correct { background: #E5F9EC; color: #2EC866; }
#feedback.wrong { background: #FFE5E5; color: #E63946; }
#result { margin-top: 20px; text-align: center; }
#result h2 { margin-bottom: 16px; }
`,
    starterJS: `// === Quiz App - Logic Lengkap ===
const questions = [
  {
    question: "Apa kepanjangan HTML?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language"],
    correct: 0,
    explanation: "HTML = HyperText Markup Language"
  },
  {
    question: "Tag untuk paragraf adalah...",
    options: ["<paragraph>", "<p>", "<text>", "<body>"],
    correct: 1,
    explanation: "<p> adalah tag paragraf"
  },
  {
    question: "CSS berfungsi untuk...",
    options: ["Struktur", "Styling", "Database", "Server"],
    correct: 1,
    explanation: "CSS untuk styling/penampilan"
  },
];

let currentQuestion = 0;
let score = 0;
let answers = [];
let quizFinished = false;

const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next");
const resultEl = document.getElementById("result");

function renderQuestion() {
  const q = questions[currentQuestion];
  progressEl.textContent = \`Soal \${currentQuestion + 1} dari \${questions.length}\`;
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  feedbackEl.style.display = "none";
  nextBtn.style.display = "none";
  
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => selectAnswer(index));
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(index) {
  const q = questions[currentQuestion];
  const isCorrect = index === q.correct;
  
  answers.push({
    questionIndex: currentQuestion,
    selected: index,
    correct: q.correct,
    isCorrect
  });
  
  if (isCorrect) score++;
  
  optionsEl.querySelectorAll(".option-btn").forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
    else if (i === index && !isCorrect) btn.classList.add("wrong");
  });
  
  feedbackEl.textContent = isCorrect 
    ? "✅ Benar! " + q.explanation 
    : "❌ Salah. " + q.explanation;
  feedbackEl.className = isCorrect ? "correct" : "wrong";
  feedbackEl.style.display = "block";
  
  nextBtn.style.display = "block";
  nextBtn.textContent = currentQuestion < questions.length - 1 ? "Next →" : "Lihat Hasil";
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizFinished = true;
  const percentage = Math.round((score / questions.length) * 100);
  const grade = percentage >= 90 ? "A" : percentage >= 80 ? "B" : percentage >= 70 ? "C" : "D";
  
  questionEl.style.display = "none";
  optionsEl.style.display = "none";
  progressEl.style.display = "none";
  nextBtn.style.display = "none";
  feedbackEl.style.display = "none";
  
  resultEl.innerHTML = \`
    <h2>Quiz Selesai!</h2>
    <div style="font-size:3rem;font-weight:bold;color:#6E0B10;margin:16px 0">
      \${score}/\${questions.length}
    </div>
    <div style="font-size:1.5rem;font-weight:700">Grade: \${grade}</div>
    <p style="color:#6B7280">\${percentage}% benar</p>
    <p style="margin-top:16px">\${percentage >= 70 ? "🎉 Kerja bagus!" : "📚 Perlu review materi lagi"}</p>
  \`;
  resultEl.style.display = "block";
}

function showReview() {
  console.log("=== Review Jawaban ===");
  answers.forEach((a, i) => {
    const q = questions[a.questionIndex];
    console.log(\`Soal \${i+1}: \${a.isCorrect ? "✅" : "❌"}\`);
    console.log("  Q:", q.question);
    console.log("  Jawabanmu:", q.options[a.selected]);
    console.log("  Benar:", q.options[q.correct]);
    console.log("  \${q.explanation}\\n");
  });
}

nextBtn.addEventListener("click", nextQuestion);

// Init
renderQuestion();
`,
  },
}),

/* ---------- HARI 62 ---------- */
CQ_DAY({
  hari: 62,
  judul: 'Mini App: Quiz — Polish',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Timer per soal, review jawaban, dan animasi feedback.',
  teori: `
## Polish = detail yang membuat app terasa profesional

Hari ini kita tambahkan fitur polish: timer, review mode, dan animasi.

### Timer per soal

\`\`\`js
let timeLeft = 30;
let timerInterval;

function startTimer() {
  timeLeft = 30;
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      // Auto-jawab atau skip
      selectAnswer(-1);  // -1 = tidak menjawab
    }
  }, 1000);
}

function updateTimer() {
  timerEl.textContent = timeLeft + "s";
  timerEl.className = timeLeft <= 10 ? "timer danger" : "timer";
}
\`\`\`

### Animasi feedback

\`\`\`css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}
.option-btn.wrong { animation: shake .3s; }

@keyframes pop {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}
.option-btn.correct { animation: pop .3s; }
\`\`\`

### Review mode

Setelah quiz selesai, tampilkan semua jawaban:

\`\`\`js
function showReview() {
  // Tampilkan list soal dengan jawaban benar/salah
  // Setiap item: pertanyaan, jawabanmu, jawaban benar, penjelasan
}
\`\`\`

### Progress bar

\`\`\`js
function updateProgress() {
  const percent = ((currentQuestion + 1) / questions.length) * 100;
  progressBar.style.width = percent + "%";
}
\`\`\`

> **Polish membuat perbedaan** antara "demo" dan "produk". Timer, animasi, review — ini yang membuat user betah.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Quiz Polish ===
let timeLeft = 30;
let timerInterval = null;

function startTimer() {
  stopTimer();
  timeLeft = 30;
  updateTimer();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      stopTimer();
      selectAnswer(-1); // timeout = tidak jawab
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
}

function updateTimer() {
  timerEl.textContent = timeLeft + "s";
  timerEl.className = "timer" + (timeLeft <= 10 ? " danger" : "");
}

// Animasi classes
function animateCorrect(btn) {
  btn.classList.add("correct");
  setTimeout(() => btn.classList.remove("correct"), 500);
}

function animateWrong(btn) {
  btn.classList.add("wrong");
  setTimeout(() => btn.classList.remove("wrong"), 500);
}

// Update progress bar
function updateProgress() {
  const percent = ((currentQuestion + 1) / questions.length) * 100;
  progressBar.style.width = percent + "%";
}

// Call startTimer di renderQuestion
function renderQuestion() {
  // ... existing code ...
  updateProgress();
  startTimer();
}`,
      penjelasan: 'Timer, animasi, progress bar — polish features untuk quiz.'
    },
    {
      bahasa: 'css',
      kode: `/* Timer styles */
.timer {
  font-family: monospace;
  font-size: 1.2rem;
  font-weight: bold;
  color: #2EC866;
}
.timer.danger { color: #E63946; animation: pulse 1s infinite; }

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: .5; }
}

/* Animations */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}
.option-btn.wrong { animation: shake .3s; }

@keyframes pop {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}
.option-btn.correct { animation: pop .3s; }

/* Progress bar */
.progress-bar {
  height: 8px;
  background: #E7E0D2;
  border-radius: 99px;
  overflow: hidden;
  margin-bottom: 20px;
}
.progress-fill {
  height: 100%;
  background: #C62828;
  transition: width .3s ease;
}`,
      penjelasan: 'CSS untuk timer, animasi feedback, dan progress bar.'
    }
  ],
  latihan: `**Latihan (~25 menit):**

1. Timer per soal: 30 detik, countdown, auto-skip jika habis
2. Timer display dengan warna berubah saat ≤10 detik
3. Animasi: shake untuk salah, pop untuk benar
4. Progress bar di atas quiz
5. (Bonus) Review mode setelah selesai

**Target:** quiz app yang polished dengan timer dan animasi.`,
  tantangan: 'Buat "combo system" — jawaban benar berturut-turut dapat bonus poin!',
  subTugas: [
    'Implementasi timer dengan setInterval',
    'Timer display + warning state',
    'Animasi feedback benar/salah',
    'Progress bar update',
    'Tulis catatan: polish apa yang paling impactful?',
  ],
  referensi: [
    { judul: 'MDN — setInterval', url: 'https://developer.mozilla.org/id/docs/Web/API/setInterval' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Quiz Polish</title></head>
<body>
  <div class="quiz">
    <div class="timer" id="timer">30s</div>
    <div class="progress-bar"><div class="progress-fill" id="progressFill"></div></div>
    <div class="progress" id="progress">Soal 1 dari 3</div>
    <h2 id="question"></h2>
    <div class="options" id="options"></div>
    <div id="feedback"></div>
    <button id="next" class="next-btn" style="display:none">Next →</button>
    <div id="result" style="display:none"></div>
  </div>
</body>
</html>`,
    starterCSS: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.quiz {
  background: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 6px 6px 0 rgba(62,8,10,.85);
  width: 500px;
  max-width: 90%;
}
.timer {
  font-family: monospace;
  font-size: 1.2rem;
  font-weight: bold;
  color: #2EC866;
  text-align: right;
  margin-bottom: 8px;
}
.timer.danger { color: #E63946; animation: pulse 1s infinite; }
@keyframes pulse { 0%,100% {opacity:1} 50% {opacity:.5} }
.progress-bar { height: 8px; background: #E7E0D2; border-radius: 99px; overflow: hidden; margin-bottom: 20px; }
.progress-fill { height: 100%; background: #C62828; transition: width .3s; width: 0%; }
.progress { color: #6B7280; font-size: .85rem; margin-bottom: 16px; }
h2 { color: #6E0B10; margin-bottom: 24px; }
.options { display: flex; flex-direction: column; gap: 12px; }
.option-btn {
  padding: 14px 18px;
  border: 2px solid #E7E0D2;
  border-radius: 10px;
  background: #fff;
  cursor: pointer;
  text-align: left;
  font-size: 1rem;
  transition: background .15s, border-color .15s;
}
.option-btn:hover:not(:disabled) { background: #FDF3E1; border-color: #C62828; }
.option-btn:disabled { cursor: default; }
.option-btn.correct { background: #E5F9EC; border-color: #2EC866; animation: pop .3s; }
.option-btn.wrong { background: #FFE5E5; border-color: #E63946; animation: shake .3s; }
@keyframes shake { 0%,100% {transform:translateX(0)} 25% {transform:translateX(-5px)} 75% {transform:translateX(5px)} }
@keyframes pop { 0% {transform:scale(1)} 50% {transform:scale(1.05)} 100% {transform:scale(1)} }
.next-btn { margin-top: 20px; background: #C62828; color: #fff; border: none; padding: 12px 24px; border-radius: 10px; font-weight: 700; cursor: pointer; }
#feedback { margin-top: 16px; padding: 12px; border-radius: 8px; display: none; }
#feedback.correct { background: #E5F9EC; color: #2EC866; }
#feedback.wrong { background: #FFE5E5; color: #E63946; }
#result { margin-top: 20px; text-align: center; }
`,
    starterJS: `// === Quiz App dengan Timer ===
const questions = [
  { question: "Apa kepanjangan HTML?", options: ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language"], correct: 0, explanation: "HTML = HyperText Markup Language" },
  { question: "Tag untuk paragraf?", options: ["<paragraph>", "<p>", "<text>", "<body>"], correct: 1, explanation: "<p> adalah tag paragraf" },
  { question: "CSS berfungsi untuk?", options: ["Struktur", "Styling", "Database", "Server"], correct: 1, explanation: "CSS untuk styling" },
];

let currentQuestion = 0;
let score = 0;
let answers = [];
let timeLeft = 30;
let timerInterval = null;

const timerEl = document.getElementById("timer");
const progressFill = document.getElementById("progressFill");
const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next");
const resultEl = document.getElementById("result");

function startTimer() {
  stopTimer();
  timeLeft = 30;
  updateTimer();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      stopTimer();
      selectAnswer(-1);
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
}

function updateTimer() {
  timerEl.textContent = timeLeft + "s";
  timerEl.className = "timer" + (timeLeft <= 10 ? " danger" : "");
}

function updateProgress() {
  const percent = ((currentQuestion + 1) / questions.length) * 100;
  progressFill.style.width = percent + "%";
}

function renderQuestion() {
  const q = questions[currentQuestion];
  progressEl.textContent = \`Soal \${currentQuestion + 1} dari \${questions.length}\`;
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  feedbackEl.style.display = "none";
  nextBtn.style.display = "none";
  updateProgress();
  startTimer();
  
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => selectAnswer(index));
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(index) {
  stopTimer();
  const q = questions[currentQuestion];
  const isCorrect = index === q.correct && index !== -1;
  
  answers.push({ questionIndex: currentQuestion, selected: index, correct: q.correct, isCorrect });
  if (isCorrect) score++;
  
  optionsEl.querySelectorAll(".option-btn").forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
    else if (i === index && !isCorrect && index !== -1) btn.classList.add("wrong");
  });
  
  feedbackEl.textContent = index === -1 
    ? "⏰ Waktu habis! Jawaban: " + q.options[q.correct]
    : isCorrect 
      ? "✅ Benar! " + q.explanation 
      : "❌ Salah. " + q.explanation;
  feedbackEl.className = isCorrect ? "correct" : "wrong";
  feedbackEl.style.display = "block";
  
  nextBtn.style.display = "block";
  nextBtn.textContent = currentQuestion < questions.length - 1 ? "Next →" : "Lihat Hasil";
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const percentage = Math.round((score / questions.length) * 100);
  const grade = percentage >= 90 ? "A" : percentage >= 80 ? "B" : percentage >= 70 ? "C" : "D";
  
  questionEl.style.display = "none";
  optionsEl.style.display = "none";
  progressEl.style.display = "none";
  nextBtn.style.display = "none";
  feedbackEl.style.display = "none";
  timerEl.style.display = "none";
  progressFill.style.display = "none";
  
  resultEl.innerHTML = \`
    <h2>Quiz Selesai!</h2>
    <div style="font-size:3rem;font-weight:bold;color:#6E0B10;margin:16px 0">\${score}/\${questions.length}</div>
    <div style="font-size:1.5rem;font-weight:700">Grade: \${grade}</div>
    <p style="color:#6B7280">\${percentage}% benar</p>
    <p style="margin-top:16px">\${percentage >= 70 ? "🎉 Kerja bagus!" : "📚 Perlu review materi lagi"}</p>
  \`;
  resultEl.style.display = "block";
}

nextBtn.addEventListener("click", nextQuestion);

// Init
renderQuestion();
`,
  },
}),

/* ---------- HARI 63 ---------- */
CQ_DAY({
  hari: 63,
  judul: 'Mini App: Digital Clock — Setup',
  jenis: 'latihan',
  durasiMenit: 35,
  tujuan: 'Struktur jam digital & update tiap detik.',
  teori: `
## Digital Clock: Date object

Jam digital menampilkan waktu real-time — sempurna untuk belajar Date object dan interval.

### Date object basics

\`\`\`js
const now = new Date();
now.getHours();    // 0-23
now.getMinutes();  // 0-59
now.getSeconds();  // 0-59
now.getDate();     // tanggal
now.getMonth();    // 0-11 (Januari = 0!)
now.getFullYear(); // tahun
\`\`\`

### Format waktu

\`\`\`js
function formatTime(date) {
  const h = String(date.getHours()).padStart(2, "0");
  const m = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");
  return \`\${h}:\${m}:\${s}\`;
}
\`\`\`

### Update tiap detik

\`\`\`js
function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = formatTime(now);
}

// Update setiap detik
setInterval(updateClock, 1000);
updateClock(); // langsung tampil tanpa tunggu 1 detik
\`\`\`

### HTML structure

\`\`\`html
<div class="clock">
  <div class="time" id="clock">00:00:00</div>
  <div class="date" id="date"></div>
</div>
\`\`\`

> **setInterval** berjalan terus sampai di-clear. Untuk jam, ini sempurna — update tiap detik.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Digital Clock ===
function formatTime(date) {
  const h = String(date.getHours()).padStart(2, "0");
  const m = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");
  return \`\${h}:\${m}:\${s}\`;
}

function formatDate(date) {
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", 
                  "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  return \`\${days[date.getDay()]}, \${date.getDate()} \${months[date.getMonth()]} \${date.getFullYear()}\`;
}

function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = formatTime(now);
  document.getElementById("date").textContent = formatDate(now);
}

// Update setiap detik
setInterval(updateClock, 1000);
updateClock(); // langsung update`,
      penjelasan: 'Jam digital dengan format 24 jam + tanggal Indonesia.'
    },
    {
      bahasa: 'css',
      kode: `.clock {
  text-align: center;
  font-family: 'Press Start 2P', monospace;
}
.time {
  font-size: 4rem;
  color: #6E0B10;
  text-shadow: 4px 4px 0 rgba(198,40,40,.2);
}
.date {
  font-family: 'Montserrat', sans-serif;
  font-size: 1rem;
  color: #6B7280;
  margin-top: 8px;
}`,
      penjelasan: 'Styling jam digital dengan font monospace besar.'
    }
  ],
  latihan: `**Latihan (~20 menit):**

1. Date object: getHours, getMinutes, getSeconds
2. formatTime() dengan padStart untuk leading zero
3. formatDate() dengan nama hari & bulan Indonesia
4. setInterval(updateClock, 1000) untuk update tiap detik
5. Styling: font monospace besar, warna marun

**Target:** jam digital yang update real-time dengan tanggal.`,
  tantangan: 'Buat jam dengan "detik berkedip" — titik dua berkedip setiap detik.',
  subTugas: [
    'Pahami Date object methods',
    'formatTime() dengan padStart',
    'formatDate() Indonesia',
    'setInterval untuk update',
    'Styling jam digital',
  ],
  referensi: [
    { judul: 'MDN — Date', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Global_Objects/Date' },
    { judul: 'MDN — setInterval', url: 'https://developer.mozilla.org/id/docs/Web/API/setInterval' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Digital Clock</title></head>
<body>
  <div class="clock">
    <div class="time" id="clock">00:00:00</div>
    <div class="date" id="date"></div>
  </div>
</body>
</html>`,
    starterCSS: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.clock { text-align: center; }
.time {
  font-family: monospace;
  font-size: 5rem;
  font-weight: bold;
  color: #6E0B10;
  text-shadow: 4px 4px 0 rgba(198,40,40,.15);
}
.date {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.1rem;
  color: #6B7280;
  margin-top: 12px;
}`,
    starterJS: `// === Digital Clock ===
function formatTime(date) {
  const h = String(date.getHours()).padStart(2, "0");
  const m = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");
  return \`\${h}:\${m}:\${s}\`;
}

function formatDate(date) {
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", 
                  "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  return \`\${days[date.getDay()]}, \${date.getDate()} \${months[date.getMonth()]} \${date.getFullYear()}\`;
}

function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = formatTime(now);
  document.getElementById("date").textContent = formatDate(now);
}

// Update setiap detik
setInterval(updateClock, 1000);
updateClock();
`,
  },
}),

/* ---------- HARI 64 ---------- */
CQ_DAY({
  hari: 64,
  judul: 'Mini App: Digital Clock — Fitur',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Fitur tambahan: tanggal, mode 12/24 jam, stopwatch mini.',
  teori: `
## Clock Features: dari jam ke stopwatch

Sekarang kita tambahkan fitur: mode 12/24 jam, dan stopwatch mini.

### Mode 12/24 jam

\`\`\`js
let is24Hour = true;

function formatTime(date, is24 = true) {
  let h = date.getHours();
  const m = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");
  
  if (!is24) {
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return \`\${h}:\${m}:\${s} \${ampm}\`;
  }
  
  return \`\${String(h).padStart(2, "0")}:\${m}:\${s}\`;
}
\`\`\`

### Stopwatch

\`\`\`js
let startTime = null;
let elapsedTime = 0;
let timerInterval = null;

function startStopwatch() {
  if (timerInterval) {
    // Pause
    clearInterval(timerInterval);
    elapsedTime = Date.now() - startTime;
    timerInterval = null;
  } else {
    // Start/Resume
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateStopwatch, 10); // update 10x/sec untuk ms
  }
}

function updateStopwatch() {
  const elapsed = Date.now() - startTime;
  const ms = elapsed % 1000;
  const s = Math.floor(elapsed / 1000) % 60;
  const m = Math.floor(elapsed / 60000) % 60;
  const h = Math.floor(elapsed / 3600000);
  
  document.getElementById("stopwatch").textContent = 
    \`\${String(h).padStart(2,"0")}:\${String(m).padStart(2,"0")}:\${String(s).padStart(2,"0")}.\${String(Math.floor(ms/10)).padStart(2,"0")}\`;
}

function resetStopwatch() {
  clearInterval(timerInterval);
  timerInterval = null;
  startTime = null;
  elapsedTime = 0;
  document.getElementById("stopwatch").textContent = "00:00:00.00";
}
\`\`\`

### Toggle mode

\`\`\`js
document.getElementById("toggle24").addEventListener("click", () => {
  is24Hour = !is24Hour;
  document.getElementById("toggle24").textContent = is24Hour ? "24h" : "12h";
  updateClock();
});
\`\`\`

> **Stopwatch** adalah latihan bagus untuk Date.now() dan interval — timing yang presisi.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Clock Features ===
let is24Hour = true;
let startTime = null;
let elapsedTime = 0;
let stopwatchInterval = null;

// Clock dengan mode toggle
function formatTime(date, is24 = true) {
  let h = date.getHours();
  const m = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");
  
  if (!is24) {
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return \`\${h}:\${m}:\${s} \${ampm}\`;
  }
  
  return \`\${String(h).padStart(2, "0")}:\${m}:\${s}\`;
}

function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = formatTime(now, is24Hour);
  document.getElementById("date").textContent = formatDate(now);
}

// Toggle 12/24
function toggleFormat() {
  is24Hour = !is24Hour;
  document.getElementById("formatBtn").textContent = is24Hour ? "12h" : "24h";
  updateClock();
}

// Stopwatch
function updateStopwatch() {
  const elapsed = Date.now() - startTime;
  const ms = Math.floor((elapsed % 1000) / 10);
  const s = Math.floor(elapsed / 1000) % 60;
  const m = Math.floor(elapsed / 60000) % 60;
  const h = Math.floor(elapsed / 3600000);
  
  document.getElementById("stopwatch").textContent = 
    \`\${String(h).padStart(2,"0")}:\${String(m).padStart(2,"0")}:\${String(s).padStart(2,"0")}.\${String(ms).padStart(2,"0")}\`;
}

function startStopwatch() {
  if (stopwatchInterval) {
    clearInterval(stopwatchInterval);
    elapsedTime = Date.now() - startTime;
    stopwatchInterval = null;
  } else {
    startTime = Date.now() - elapsedTime;
    stopwatchInterval = setInterval(updateStopwatch, 10);
  }
}

function resetStopwatch() {
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
  startTime = null;
  elapsedTime = 0;
  document.getElementById("stopwatch").textContent = "00:00:00.00";
}

// Event listeners
document.getElementById("formatBtn").addEventListener("click", toggleFormat);
document.getElementById("startBtn").addEventListener("click", startStopwatch);
document.getElementById("resetBtn").addEventListener("click", resetStopwatch);

// Init
setInterval(updateClock, 1000);
updateClock();`,
      penjelasan: 'Clock dengan mode toggle + stopwatch dengan millisecond precision.'
    }
  ],
  latihan: `**Latihan (~30 menit):**

1. Mode toggle: tombol untuk switch 12h/24h
2. formatTime() dengan parameter is24
3. Stopwatch: start/pause/reset dengan Date.now()
4. Update stopwatch 10x per detik untuk millisecond
5. Styling: clock besar + stopwatch kecil di bawahnya

**Target:** clock app dengan mode toggle dan stopwatch fungsional.`,
  tantangan: 'Buat "alarm" — input waktu target, bunyi alert saat tercapai (tapi jangan keras!).',
  subTugas: [
    'Implementasi mode 12/24 jam',
    'Implementasi stopwatch',
    'Date.now() untuk timing',
    'Styling clock + stopwatch',
    'Tulis catatan: Date vs timestamp',
  ],
  referensi: [
    { judul: 'MDN — Date.now()', url: 'https://developer.mozilla.org/id/docs/Web/JavaScript/Reference/Global_Objects/Date/now' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Clock Features</title></head>
<body>
  <div class="clock-app">
    <div class="clock">
      <div class="time" id="clock">00:00:00</div>
      <div class="date" id="date"></div>
      <button id="formatBtn" class="btn">12h</button>
    </div>
    <div class="stopwatch">
      <h3>⏱️ Stopwatch</h3>
      <div class="sw-time" id="stopwatch">00:00:00.00</div>
      <div class="sw-controls">
        <button id="startBtn" class="btn">Start</button>
        <button id="resetBtn" class="btn secondary">Reset</button>
      </div>
    </div>
  </div>
</body>
</html>`,
    starterCSS: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.clock-app {
  background: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 6px 6px 0 rgba(62,8,10,.85);
  text-align: center;
}
.time {
  font-family: monospace;
  font-size: 4rem;
  font-weight: bold;
  color: #6E0B10;
  margin-bottom: 8px;
}
.date { color: #6B7280; margin-bottom: 16px; }
.btn {
  background: #C62828;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  margin: 4px;
}
.btn.secondary { background: #6B7280; }
.stopwatch { margin-top: 32px; padding-top: 24px; border-top: 2px solid #E7E0D2; }
.stopwatch h3 { color: #6E0B10; margin-bottom: 12px; }
.sw-time {
  font-family: monospace;
  font-size: 2rem;
  color: #2EC866;
  margin-bottom: 16px;
}
.sw-controls { display: flex; gap: 8px; justify-content: center; }
`,
    starterJS: `// === Clock + Stopwatch ===
let is24Hour = true;
let startTime = null;
let elapsedTime = 0;
let stopwatchInterval = null;

function formatTime(date, is24 = true) {
  let h = date.getHours();
  const m = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");
  if (!is24) {
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return \`\${h}:\${m}:\${s} \${ampm}\`;
  }
  return \`\${String(h).padStart(2, "0")}:\${m}:\${s}\`;
}

function formatDate(date) {
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  return \`\${days[date.getDay()]}, \${date.getDate()} \${months[date.getMonth()]} \${date.getFullYear()}\`;
}

function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = formatTime(now, is24Hour);
  document.getElementById("date").textContent = formatDate(now);
}

function toggleFormat() {
  is24Hour = !is24Hour;
  document.getElementById("formatBtn").textContent = is24Hour ? "12h" : "24h";
  updateClock();
}

function updateStopwatch() {
  const elapsed = Date.now() - startTime;
  const ms = Math.floor((elapsed % 1000) / 10);
  const s = Math.floor(elapsed / 1000) % 60;
  const m = Math.floor(elapsed / 60000) % 60;
  const h = Math.floor(elapsed / 3600000);
  document.getElementById("stopwatch").textContent = 
    \`\${String(h).padStart(2,"0")}:\${String(m).padStart(2,"0")}:\${String(s).padStart(2,"0")}.\${String(ms).padStart(2,"0")}\`;
}

function startStopwatch() {
  if (stopwatchInterval) {
    clearInterval(stopwatchInterval);
    elapsedTime = Date.now() - startTime;
    stopwatchInterval = null;
  } else {
    startTime = Date.now() - elapsedTime;
    stopwatchInterval = setInterval(updateStopwatch, 10);
  }
}

function resetStopwatch() {
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
  startTime = null;
  elapsedTime = 0;
  document.getElementById("stopwatch").textContent = "00:00:00.00";
}

document.getElementById("formatBtn").addEventListener("click", toggleFormat);
document.getElementById("startBtn").addEventListener("click", startStopwatch);
document.getElementById("resetBtn").addEventListener("click", resetStopwatch);

setInterval(updateClock, 1000);
updateClock();
`,
  },
}),

/* ---------- HARI 65 — PROYEK ---------- */
CQ_DAY({
  hari: 65,
  judul: 'PROYEK: Weather App (API)',
  jenis: 'proyek',
  durasiMenit: 60,
  tujuan: 'Proyek Fase 6: aplikasi cuaca yang mengambil data dari API publik (Open-Meteo, tanpa API key).',
  teori: `
## 🏆 BOSS BATTLE: Weather App

Proyek kelima — saatnya menggunakan data nyata dari internet!

### API yang dipakai: Open-Meteo

Open-Meteo adalah API cuaca gratis **tanpa API key** — sempurna untuk latihan.

**Endpoint:**
\`\`\`
https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m
\`\`\`

**Response:**
\`\`\`json
{
  "current": {
    "temperature_2m": 28.5,
    "relative_humidity_2m": 75,
    "apparent_temperature": 32.1,
    "weather_code": 2,
    "wind_speed_10m": 10.5
  }
}
\`\`\`

### Geocoding (kota → koordinat)

\`\`\`
https://geocoding-api.open-meteo.com/v1/search?name=Jakarta&count=1&language=id&format=json
\`\`\`

### Fitur yang dibangun

1. **Fetch cuaca** untuk koordinat default (Jakarta)
2. **Tampilkan**: suhu, kondisi, kelembaban, angin
3. **Loading state** saat fetch
4. **Error handling** jika API gagal
5. **Pencarian kota** (geocoding → cuaca)
6. **Simpan kota terakhir** di localStorage

### Kode cuaca → deskripsi

\`\`\`js
const weatherCodes = {
  0: "Cerah",
  1: "Cerah berawan",
  2: "Berawan",
  3: "Mendung",
  45: "Kabut",
  48: "Kabut beku",
  51: "Gerimis ringan",
  53: "Gerimis",
  55: "Gerimis deras",
  61: "Hujan ringan",
  63: "Hujan",
  65: "Hujan deras",
  71: "Salju ringan",
  73: "Salju",
  75: "Salju deras",
  80: "Hujan ringan",
  81: "Hujan deras",
  82: "Hujan sangat deras",
  95: "Badai petir",
  96: "Badai petir + hujan es",
  99: "Badai petir + hujan es deras",
};
\`\`\`

> **Butuh internet!** API fetch butuh koneksi — coba di browser dengan internet aktif.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Weather App Logic ===
const weatherCodes = {
  0: "Cerah", 1: "Cerah berawan", 2: "Berawan", 3: "Mendung",
  45: "Kabut", 48: "Kabut beku",
  51: "Gerimis ringan", 53: "Gerimis", 55: "Gerimis deras",
  61: "Hujan ringan", 63: "Hujan", 65: "Hujan deras",
  71: "Salju ringan", 73: "Salju", 75: "Salju deras",
  80: "Hujan ringan", 81: "Hujan deras", 82: "Hujan sangat deras",
  95: "Badai petir", 96: "Badai petir + hujan es", 99: "Badai petir + hujan es deras",
};

// Default: Jakarta
let currentLocation = { name: "Jakarta", lat: -6.2, lon: 106.8 };

async function getWeather(lat, lon) {
  const url = \`https://api.open-meteo.com/v1/forecast?latitude=\${lat}&longitude=\${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto\`;
  
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    return data.current;
  } catch (err) {
    console.error("Weather fetch error:", err);
    throw err;
  }
}

async function searchCity(name) {
  const url = \`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(name)}&count=1&language=id&format=json\`;
  
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      return data.results[0];
    }
    return null;
  } catch (err) {
    console.error("Geocoding error:", err);
    return null;
  }
}

async function loadWeather() {
  showLoading();
  try {
    const weather = await getWeather(currentLocation.lat, currentLocation.lon);
    displayWeather(weather);
    saveLocation();
  } catch (err) {
    showError("Gagal memuat cuaca. Cek koneksi internet.");
  }
}

function displayWeather(data) {
  document.getElementById("temp").textContent = Math.round(data.temperature_2m) + "°C";
  document.getElementById("condition").textContent = weatherCodes[data.weather_code] || "Tidak diketahui";
  document.getElementById("feels").textContent = "Terasa seperti " + Math.round(data.apparent_temperature) + "°C";
  document.getElementById("humidity").textContent = data.relative_humidity_2m + "%";
  document.getElementById("wind").textContent = Math.round(data.wind_speed_10m) + " km/h";
  document.getElementById("location").textContent = currentLocation.name;
}

function showLoading() {
  document.getElementById("temp").textContent = "...";
  document.getElementById("condition").textContent = "Memuat...";
}

function showError(msg) {
  document.getElementById("condition").textContent = "❌ " + msg;
}

function saveLocation() {
  try {
    localStorage.setItem("weatherLocation", JSON.stringify(currentLocation));
  } catch {}
}

function loadSavedLocation() {
  try {
    const saved = localStorage.getItem("weatherLocation");
    if (saved) {
      currentLocation = JSON.parse(saved);
      document.getElementById("search").value = currentLocation.name;
    }
  } catch {}
}

// Search handler
document.getElementById("searchForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("search").value.trim();
  if (!name) return;
  
  showLoading();
  const result = await searchCity(name);
  if (result) {
    currentLocation = {
      name: result.name,
      lat: result.latitude,
      lon: result.longitude,
    };
    await loadWeather();
  } else {
    showError("Kota tidak ditemukan");
  }
});

// Init
loadSavedLocation();
loadWeather();`,
      penjelasan: 'Logic lengkap weather app: geocoding, fetch cuaca, display, localStorage.'
    },
    {
      bahasa: 'html',
      kode: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Weather App</title></head>
<body>
  <div class="weather-app">
    <h1>🌤️ Weather App</h1>
    <form id="searchForm">
      <input id="search" placeholder="Cari kota..." autocomplete="off">
      <button type="submit">Cari</button>
    </form>
    <div class="location" id="location">Jakarta</div>
    <div class="temp" id="temp">--°C</div>
    <div class="condition" id="condition">Memuat...</div>
    <div class="details">
      <div class="detail"><span class="label">Terasa</span><span id="feels">--</span></div>
      <div class="detail"><span class="label">Kelembaban</span><span id="humidity">--</span></div>
      <div class="detail"><span class="label">Angin</span><span id="wind">--</span></div>
    </div>
  </div>
</body>
</html>`,
      penjelasan: 'Struktur HTML weather app.'
    }
  ],
  latihan: `**MISI PROYEK (~60 menit, bisa 2 hari):**

1. Setup HTML: search form, display cuaca, detail cards
2. CSS: styling card, icon cuaca, layout responsif
3. JavaScript: weatherCodes mapping
4. getWeather() dengan fetch ke Open-Meteo
5. searchCity() dengan geocoding API
6. displayWeather() untuk render data
7. Loading & error states
8. localStorage untuk simpan kota terakhir
9. Search form handler
10. Test: cari Jakarta, Bandung, Tokyo

**Checklist boss:**
- [ ] Fetch cuaca berhasil
- [ ] Tampilkan suhu, kondisi, detail
- [ ] Loading state saat fetch
- [ ] Error handling jika API gagal
- [ ] Search kota berfungsi
- [ ] Kota terakhir tersimpan
- [ ] UI responsif & rapi`,
  tantangan: 'Bonus XP: tambah forecast 7 hari (butuh parameter &daily= di API)',
  subTugas: [
    'Setup HTML + CSS weather app',
    'Weather codes mapping',
    'getWeather() dengan fetch',
    'searchCity() dengan geocoding',
    'displayWeather() + loading/error states',
    'localStorage untuk persistensi',
    'Self-test: cari beberapa kota',
  ],
  referensi: [
    { judul: 'Open-Meteo API', url: 'https://open-meteo.com/' },
    { judul: 'MDN — Fetch API', url: 'https://developer.mozilla.org/id/docs/Web/API/Fetch_API' },
  ],
  playground: {
    mode: 'html',
    starterHTML: `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Weather App</title></head>
<body>
  <div class="weather-app">
    <h1>🌤️ Weather App</h1>
    <form id="searchForm">
      <input id="search" placeholder="Cari kota..." autocomplete="off">
      <button type="submit">Cari</button>
    </form>
    <div class="location" id="location">Jakarta</div>
    <div class="temp" id="temp">--°C</div>
    <div class="condition" id="condition">Memuat...</div>
    <div class="details">
      <div class="detail"><span class="label">Terasa</span><span id="feels">--</span></div>
      <div class="detail"><span class="label">Kelembaban</span><span id="humidity">--</span></div>
      <div class="detail"><span class="label">Angin</span><span id="wind">--</span></div>
    </div>
  </div>
</body>
</html>`,
    starterCSS: `body {
  font-family: 'Montserrat', sans-serif;
  background: #FDF3E1;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.weather-app {
  background: #fff;
  border: 3px solid #3B0A0D;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 6px 6px 0 rgba(62,8,10,.85);
  width: 400px;
  max-width: 90%;
  text-align: center;
}
h1 { color: #6E0B10; margin-bottom: 20px; }
form { display: flex; gap: 8px; margin-bottom: 24px; }
input { flex: 1; padding: 12px; border: 2px solid #E7E0D2; border-radius: 10px; font-size: 1rem; }
button { background: #C62828; color: #fff; border: none; padding: 12px 20px; border-radius: 10px; font-weight: 700; cursor: pointer; }
.location { color: #6B7280; font-size: 1rem; margin-bottom: 8px; }
.temp { font-size: 4rem; font-weight: bold; color: #6E0B10; font-family: monospace; }
.condition { font-size: 1.2rem; color: #6B7280; margin-bottom: 24px; }
.details { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.detail { background: #FDF3E1; border-radius: 10px; padding: 12px; }
.detail .label { display: block; font-size: .75rem; color: #6B7280; margin-bottom: 4px; }
.detail span:last-child { font-weight: 700; color: #1F2937; }
`,
    starterJS: `// === Weather App ===
const weatherCodes = {
  0: "Cerah", 1: "Cerah berawan", 2: "Berawan", 3: "Mendung",
  45: "Kabut", 48: "Kabut beku",
  51: "Gerimis ringan", 53: "Gerimis", 55: "Gerimis deras",
  61: "Hujan ringan", 63: "Hujan", 65: "Hujan deras",
  71: "Salju ringan", 73: "Salju", 75: "Salju deras",
  80: "Hujan ringan", 81: "Hujan deras", 82: "Hujan sangat deras",
  95: "Badai petir", 96: "Badai petir + hujan es", 99: "Badai petir + hujan es deras",
};

let currentLocation = { name: "Jakarta", lat: -6.2, lon: 106.8 };

async function getWeather(lat, lon) {
  const url = \`https://api.open-meteo.com/v1/forecast?latitude=\${lat}&longitude=\${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto\`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  return data.current;
}

async function searchCity(name) {
  const url = \`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(name)}&count=1&language=id&format=json\`;
  const res = await fetch(url);
  const data = await res.json();
  return data.results && data.results.length > 0 ? data.results[0] : null;
}

async function loadWeather() {
  document.getElementById("temp").textContent = "...";
  document.getElementById("condition").textContent = "Memuat...";
  try {
    const weather = await getWeather(currentLocation.lat, currentLocation.lon);
    document.getElementById("temp").textContent = Math.round(weather.temperature_2m) + "°C";
    document.getElementById("condition").textContent = weatherCodes[weather.weather_code] || "Tidak diketahui";
    document.getElementById("feels").textContent = Math.round(weather.apparent_temperature) + "°C";
    document.getElementById("humidity").textContent = weather.relative_humidity_2m + "%";
    document.getElementById("wind").textContent = Math.round(weather.wind_speed_10m) + " km/h";
    document.getElementById("location").textContent = currentLocation.name;
    try { localStorage.setItem("weatherLocation", JSON.stringify(currentLocation)); } catch {}
  } catch (err) {
    document.getElementById("condition").textContent = "❌ Gagal memuat cuaca";
  }
}

document.getElementById("searchForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("search").value.trim();
  if (!name) return;
  try {
    const result = await searchCity(name);
    if (result) {
      currentLocation = { name: result.name, lat: result.latitude, lon: result.longitude };
      await loadWeather();
    } else {
      document.getElementById("condition").textContent = "❌ Kota tidak ditemukan";
    }
  } catch (err) {
    document.getElementById("condition").textContent = "❌ Error: " + err.message;
  }
});

// Load saved location
try {
  const saved = localStorage.getItem("weatherLocation");
  if (saved) {
    currentLocation = JSON.parse(saved);
    document.getElementById("search").value = currentLocation.name;
  }
} catch {}

loadWeather();
`,
  },
}),

]);
