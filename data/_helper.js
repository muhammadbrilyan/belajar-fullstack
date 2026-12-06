/* ============================================================
   _helper.js — helper untuk file data fase
   - window.FASE_DATA[fase] = [ {...hari...} ]
   - window.FASE_INFO[fase] = { nama, ikon, rentang, ringkasan }
   Format hari:
   { hari, fase, judul, jenis:"materi"|"latihan"|"proyek",
     durasiMenit, xp, boss, tujuan, teori(markdown),
     contohKode:[{bahasa,kode,penjelasan}], latihan, tantangan,
     subTugas:[], referensi:[{judul,url}], playground:{...} }
   ============================================================ */
window.FASE_DATA = window.FASE_DATA || {};

window.FASE_INFO = {
  1:  { nama: 'HTML',                 ikon: '🌐', ringkasan: 'Fondasi web: struktur halaman dengan HTML semantik.' },
  2:  { nama: 'CSS',                  ikon: '🎨', ringkasan: 'Merapikan tampilan: layout, warna, responsif.' },
  3:  { nama: 'JavaScript',           ikon: '📜', ringkasan: 'Otak interaktif: variabel, fungsi, DOM, event.' },
  4:  { nama: 'Practice Problems',    ikon: '🧩', ringkasan: 'Asah logika programming tiap hari.' },
  5:  { nama: 'Advanced JavaScript',  ikon: '⚡', ringkasan: 'Konsep lanjut: async, promises, closure.' },
  6:  { nama: 'Mini Apps',            ikon: '🧪', ringkasan: 'Belajar dengan membangun aplikasi kecil.' },
  7:  { nama: 'Tools + Git',          ikon: '🧰', ringkasan: 'Peralatan developer: Git, GitHub, VS Code, NPM.' },
  8:  { nama: 'React JS',             ikon: '⚛️', ringkasan: 'Library UI modern: komponen, props, state.' },
  9:  { nama: 'React Practice',       ikon: '🧱', ringkasan: 'Praktik React: komponen reusable & proyek mini.' },
  10: { nama: 'Backend Node + Express',ikon: '🔌', ringkasan: 'Server-side: Node.js, Express, REST API.' },
  11: { nama: 'Practice APIs',       ikon: '🛠️', ringkasan: 'Bangun API tiap hari: CRUD, auth, testing.' },
  12: { nama: 'Database MongoDB',    ikon: '🗄️', ringkasan: 'Penyimpanan data: MongoDB & Mongoose.' },
  13: { nama: 'DB Integration',      ikon: '🔗', ringkasan: 'Hubungkan backend dengan database.' },
  14: { nama: 'Full Stack Integration',ikon: '🚀', ringkasan: 'Frontend bertemu backend: auth & proteksi.' },
  15: { nama: 'Build Full App',      ikon: '🏗️', ringkasan: 'Proyek MERN penuh: e-commerce, SaaS, atau sosmed.' },
  16: { nama: 'Deployment + Final',  ikon: '🚢', ringkasan: 'Deploy ke produksi & poles portofolio.' },
};

/* Factory hari kerangka — isi detail menyusul per fase */
window.CQ_DAY = function (o) {
  return Object.assign({
    jenis: 'materi',
    durasiMenit: 45,
    tujuan: '',
    teori: '',
    contohKode: [],
    latihan: '',
    tantangan: '',
    subTugas: [],
    referensi: [],
    playground: {},
  }, o);
};

window.CQ_DAYS = function (fase, arr) {
  arr.forEach(d => {
    d.fase = fase;
    d.xp = d.xp || (d.jenis === 'proyek' ? 150 : 50);
    d.boss = !!d.boss || d.jenis === 'proyek';
    if (!d.subTugas || !d.subTugas.length) {
      d.subTugas = [
        'Baca materi hari ini sampai paham',
        'Coba contoh kode di Playground',
        'Kerjakan latihan yang diberikan',
        'Tulis satu catatan tentang yang dipelajari',
      ];
    }
    if (!d.referensi || !d.referensi.length) {
      d.referensi = [{ judul: 'Dokumentasi resmi (tambahkan link di Pengaturan/Catatan)', url: '#' }];
    }
    // Mode playground default per fase bila belum ditentukan
    if (!d.playground || !d.playground.mode) {
      let m = 'html';
      if (fase === 4 || fase === 5) m = 'js';
      else if (fase === 8 || fase === 9) m = 'react';
      else if (fase >= 10) m = 'terminal';
      d.playground = Object.assign({}, d.playground, { mode: m });
    }
  });
  window.FASE_DATA[fase] = arr;
};
