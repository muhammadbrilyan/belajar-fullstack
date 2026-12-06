/* ============================================================
   FASE 12 — MongoDB (Hari 131-136) — konten lengkap
   Database NoSQL: MongoDB, Mongoose, schema design.
   ============================================================ */
CQ_DAYS(12, [

/* ---------- HARI 131 ---------- */
CQ_DAY({
  hari: 131,
  judul: 'MongoDB Intro & Setup',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Database NoSQL: konsep document, install MongoDB Compass, koneksi pertama.',
  teori: `
## MongoDB = Database NoSQL berbasis Document

Selama ini kamu pakai array JavaScript sebagai "database". Sekarang saatnya pakai **database sungguhan** — MongoDB.

### SQL vs NoSQL

| SQL (MySQL, PostgreSQL) | NoSQL (MongoDB) |
|------------------------|-----------------|
| Tables & rows | Collections & documents |
| Fixed schema | Flexible schema |
| Relations (JOIN) | Embedding & referencing |
| ACID transactions | Eventually consistent |
| Vertical scaling | Horizontal scaling |

### Konsep MongoDB

- **Database** — container untuk collections
- **Collection** — seperti "table" (tapi tanpa fixed schema)
- **Document** — seperti "row" (JSON-like object)
- **Field** — seperti "column"

### Document example

\`\`\`javascript
// users collection
{
  _id: ObjectId("507f1f77bcf86cd799439011"),
  nama: "Raka",
  email: "raka@example.com",
  umur: 20,
  skills: ["HTML", "CSS", "JS"],           // array
  alamat: {                                 // embedded document
    kota: "Jakarta",
    kodePos: "12345"
  },
  createdAt: ISODate("2026-10-18T10:00:00Z")
}
\`\`\`

### Install MongoDB

**Opsi 1: MongoDB Atlas (cloud — gratis)**
1. Buka [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Buat akun gratis
3. Create cluster (free tier)
4. Get connection string

**Opsi 2: MongoDB Compass (GUI)**
1. Download dari [mongodb.com/try/download/compass](https://www.mongodb.com/try/download/compass)
2. Install & buka
3. Connect ke Atlas atau localhost

### Connection string

\`\`\`
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/mydb?retryWrites=true&w=majority
\`\`\`

### Test koneksi

\`\`\`javascript
const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/mydb";
const client = new MongoClient(uri);

async function test() {
  await client.connect();
  console.log("Terhubung ke MongoDB!");
  const db = client.db("mydb");
  const users = db.collection("users");
  const count = await users.countDocuments();
  console.log("Users:", count);
  await client.close();
}

test();
\`\`\`

> **MongoDB** adalah database NoSQL paling populer — flexible, scalable, dan mudah dipelajari.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === MongoDB connection test ===
const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI || "mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/mydb";
const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    console.log("✅ Terhubung ke MongoDB!");
    
    const db = client.db("codequest");
    const users = db.collection("users");
    
    // Count documents
    const count = await users.countDocuments();
    console.log("Total users:", count);
    
    // List collections
    const collections = await db.listCollections().toArray();
    console.log("Collections:", collections.map(c => c.name));
    
  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await client.close();
  }
}

main();`,
      penjelasan: 'MongoDB connection test dengan MongoClient.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat akun MongoDB Atlas gratis
2. Create cluster (free tier)
3. Get connection string
4. Install MongoDB Compass
5. Connect Compass ke cluster
6. Buat database "codequest"
7. Buat collection "users"
8. Insert document pertama
9. Test koneksi dari Node.js

**Target:** MongoDB Atlas cluster yang bisa diakses dari Compass dan Node.js.`,
  tantangan: 'Buat "local MongoDB" dengan Docker — mongodb:latest container.',
  subTugas: [
    'Setup MongoDB Atlas cluster',
    'Install MongoDB Compass',
    'Connect Compass ke cluster',
    'Buat database dan collection',
    'Test koneksi dari Node.js',
  ],
  referensi: [
    { judul: 'MongoDB University (gratis)', url: 'https://learn.mongodb.com/' },
    { judul: 'MongoDB Atlas Docs', url: 'https://www.mongodb.com/docs/atlas/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# Setup MongoDB project
mkdir mongo-app && cd mongo-app
npm init -y
npm install mongodb dotenv

# Buat .env
echo "MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/mydb" > .env

# Buat connection test
cat > db.js << 'EOF'
const { MongoClient } = require("mongodb");
require("dotenv").config();

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    console.log("✅ Terhubung ke MongoDB!");
    const db = client.db("codequest");
    const users = db.collection("users");
    const count = await users.countDocuments();
    console.log("Users:", count);
  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await client.close();
  }
}
main();
EOF

node db.js`,
    title: 'MongoDB Intro & Setup',
    note: 'Setup MongoDB Atlas cluster dan test koneksi dari Node.js.',
    steps: [
      'Buat akun MongoDB Atlas gratis.',
      'Create cluster dan dapatkan connection string.',
      'Install MongoDB Compass dan connect.',
      'Buat project Node.js dengan mongodb driver.',
      'Test koneksi dari Node.js.',
    ],
    checklist: [
      'MongoDB Atlas cluster terbuat',
      'Connection string didapat',
      'Compass bisa connect',
      'Database dan collection terbuat',
      'Node.js bisa connect ke MongoDB',
    ],
  },
}),

/* ---------- HARI 132 ---------- */
CQ_DAY({
  hari: 132,
  judul: 'CRUD Operations',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'insertOne, find, updateOne, deleteOne di shell/Compass.',
  teori: `
## CRUD Operations di MongoDB

Empat operasi dasar: **Create, Read, Update, Delete**.

### Create — insertOne

\`\`\`javascript
const result = await users.insertOne({
  nama: "Raka",
  email: "raka@example.com",
  umur: 20,
  skills: ["HTML", "CSS", "JS"]
});

console.log("Inserted ID:", result.insertedId);
\`\`\`

### Read — find & findOne

\`\`\`javascript
// Semua documents
const allUsers = await users.find({}).toArray();

// Filter
const adults = await users.find({ umur: { $gte: 18 } }).toArray();

// Satu document
const user = await users.findOne({ email: "raka@example.com" });

// Sort & limit
const sorted = await users.find({})
  .sort({ umur: -1 })  // -1 = desc, 1 = asc
  .limit(10)
  .toArray();
\`\`\`

### Update — updateOne & updateMany

\`\`\`javascript
// Update satu
await users.updateOne(
  { email: "raka@example.com" },
  { $set: { umur: 21, "alamat.kota": "Bandung" } }
);

// Update banyak
await users.updateMany(
  { skills: "JavaScript" },
  { $push: { badges: "JS Master" } }
);

// Operators
// $set — set field
// $unset — hapus field
// $push — tambah ke array
// $pull — hapus dari array
// $inc — increment number
\`\`\`

### Delete — deleteOne & deleteMany

\`\`\`javascript
await users.deleteOne({ email: "test@example.com" });
await users.deleteMany({ umur: { $lt: 13 } });
\`\`\`

### Query operators

\`\`\`javascript
{ umur: { $gte: 18 } }           // >= 18
{ umur: { $gt: 18, $lt: 65 } }   // 18 < umur < 65
{ nama: { $regex: "Ra" } }       // nama mengandung "Ra"
{ skills: "JavaScript" }         // skills mengandung "JavaScript"
{ email: { $exists: true } }     // field email ada
\`\`\`

> **CRUD** adalah fondasi database — kuasai ini baik-baik!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === CRUD operations ===
const { MongoClient } = require("mongodb");
const client = new MongoClient(process.env.MONGODB_URI);

async function main() {
  await client.connect();
  const db = client.db("codequest");
  const users = db.collection("users");

  // CREATE
  const newUser = await users.insertOne({
    nama: "Raka",
    email: "raka@example.com",
    umur: 20,
    skills: ["HTML", "CSS", "JavaScript"],
    alamat: { kota: "Jakarta", kodePos: "12345" }
  });
  console.log("Created:", newUser.insertedId);

  // READ — find all
  const all = await users.find({}).toArray();
  console.log("All users:", all.length);

  // READ — find with filter
  const adults = await users.find({ umur: { $gte: 18 } }).toArray();
  console.log("Adults:", adults.length);

  // READ — findOne
  const user = await users.findOne({ email: "raka@example.com" });
  console.log("Found:", user?.nama);

  // UPDATE
  await users.updateOne(
    { email: "raka@example.com" },
    { $set: { umur: 21 }, $push: { badges: "Early Adopter" } }
  );
  console.log("Updated!");

  // DELETE
  await users.deleteOne({ email: "test@example.com" });
  console.log("Deleted!");

  await client.close();
}
main();`,
      penjelasan: 'CRUD operations lengkap: insertOne, find, updateOne, deleteOne.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Connect ke MongoDB Atlas
2. Buat collection "users"
3. Insert 3 documents dengan data berbeda
4. Find semua users
5. Find users dengan filter (umur > 18)
6. Find satu user by email
7. Update satu user (ubah umur)
8. Update banyak users (tambah badge)
9. Delete satu user
10. Verify changes

**Target:** paham CRUD operations di MongoDB.`,
  tantangan: 'Buat "aggregation pipeline" — hitung total umur semua users.',
  subTugas: [
    'Insert documents dengan insertOne',
    'Find dengan filter dan operators',
    'Update dengan $set dan $push',
    'Delete dengan deleteOne/deleteMany',
    'Tulis catatan: query operators',
  ],
  referensi: [
    { judul: 'MongoDB CRUD Docs', url: 'https://www.mongodb.com/docs/manual/crud/' },
    { judul: 'MongoDB Query Operators', url: 'https://www.mongodb.com/docs/manual/reference/operator/query/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd mongo-app

# Buat crud.js
cat > crud.js << 'EOF'
const { MongoClient } = require("mongodb");
require("dotenv").config();

const client = new MongoClient(process.env.MONGODB_URI);

async function main() {
  await client.connect();
  const db = client.db("codequest");
  const users = db.collection("users");

  // CREATE
  const result = await users.insertOne({
    nama: "Raka",
    email: "raka@example.com",
    umur: 20,
    skills: ["HTML", "CSS", "JavaScript"]
  });
  console.log("Created:", result.insertedId);

  // READ
  const all = await users.find({}).toArray();
  console.log("All users:", all.length);

  const adults = await users.find({ umur: { $gte: 18 } }).toArray();
  console.log("Adults:", adults.length);

  // UPDATE
  await users.updateOne(
    { email: "raka@example.com" },
    { $set: { umur: 21 } }
  );

  // DELETE
  await users.deleteOne({ email: "test@example.com" });

  await client.close();
}
main();
EOF

node crud.js`,
    title: 'CRUD Operations',
    note: 'Latihan CRUD operations di MongoDB dengan Node.js driver.',
    steps: [
      'Connect ke MongoDB.',
      'Insert documents dengan insertOne.',
      'Find dengan filter dan operators.',
      'Update dengan $set dan $push.',
      'Delete dengan deleteOne.',
    ],
    checklist: [
      'insertOne berhasil',
      'find mengembalikan data',
      'find dengan filter berfungsi',
      'updateOne mengubah data',
      'deleteOne menghapus data',
    ],
  },
}),

/* ---------- HARI 133 ---------- */
CQ_DAY({
  hari: 133,
  judul: 'Collections & Documents',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Struktur data MongoDB: BSON, embedded vs referenced.',
  teori: `
## Collections & Documents — Struktur Data

MongoDB menyimpan data sebagai **documents** (JSON-like) dalam **collections**.

### BSON (Binary JSON)

MongoDB pakai **BSON** — binary format yang mirip JSON tapi lebih efisien:
- Support lebih banyak tipe data (Date, ObjectId, Binary)
- Lebih cepat untuk query
- Support indexing

### Document structure

\`\`\`javascript
{
  _id: ObjectId("..."),        // auto-generated unique ID
  field1: "value",            // string
  field2: 123,                // number
  field3: true,               // boolean
  field4: ["a", "b"],         // array
  field5: {                   // embedded document
    nested: "value"
  },
  field6: new Date(),         // date
  field7: null                // null
}
\`\`\`

### Embedded vs Referenced

**Embedded** — data terkait disimpan dalam satu document:

\`\`\`javascript
// User dengan embedded posts
{
  _id: 1,
  nama: "Raka",
  posts: [
    { judul: "Post 1", isi: "..." },
    { judul: "Post 2", isi: "..." }
  ]
}
\`\`\`

**Kelebihan:** satu query dapat semua data
**Kekurangan:** document bisa besar, sulit di-query terpisah

**Referenced** — data terkait disimpan terpisah dengan ObjectId:

\`\`\`javascript
// users collection
{ _id: 1, nama: "Raka" }

// posts collection
{ _id: 1, judul: "Post 1", authorId: 1 }  // reference ke user
{ _id: 2, judul: "Post 2", authorId: 1 }
\`\`\`

**Kelebihan:** data terpisah, mudah di-query
**Kekurangan:** perlu JOIN (populate)

### Kapan pakai mana?

| Situasi | Embedded | Referenced |
|---------|----------|------------|
| Data read bersama | ✅ | ❌ |
| Data update terpisah | ❌ | ✅ |
| Data besar | ❌ | ✅ |
| One-to-few | ✅ | ❌ |
| One-to-many | ❌ | ✅ |

> **Schema design penting** — pilih embedded vs referenced dengan bijak!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Embedded vs Referenced ===

// EMBEDDED — user dengan posts di dalamnya
const userEmbedded = {
  _id: 1,
  nama: "Raka",
  email: "raka@example.com",
  posts: [
    { judul: "Belajar React", isi: "...", tags: ["react"] },
    { judul: "Node.js Basics", isi: "...", tags: ["nodejs"] }
  ]
};

// REFERENCED — user dan posts terpisah
const user = { _id: 1, nama: "Raka", email: "raka@example.com" };
const post1 = { _id: 1, judul: "Belajar React", authorId: 1, isi: "..." };
const post2 = { _id: 2, judul: "Node.js Basics", authorId: 1, isi: "..." };

// Query embedded — satu query dapat semua
const userWithPosts = await users.findOne({ _id: 1 });
// userWithPosts.posts sudah ada!

// Query referenced — perlu populate
const posts = await posts.find({ authorId: 1 }).toArray();
const author = await users.findOne({ _id: posts[0].authorId });

// Atau dengan populate (Mongoose)
const postsWithAuthor = await Post.find({ authorId: 1 }).populate("authorId");`,
      penjelasan: 'Embedded vs referenced documents — kapan pakai mana.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Buat collection "users" dengan embedded posts
2. Buat collection "posts" dengan referenced authorId
3. Insert data ke kedua collections
4. Query embedded — satu query dapat semua
5. Query referenced — perlu 2 queries atau populate
6. Bandingkan performa dan flexibility

**Target:** paham embedded vs referenced dan bisa pilih yang tepat.`,
  tantangan: 'Buat "hybrid" — embed tags tapi reference author.',
  subTugas: [
    'Pahami BSON format',
    'Pahami embedded documents',
    'Pahami referenced documents',
    'Pilih embedded vs referenced',
    'Tulis catatan: schema design principles',
  ],
  referensi: [
    { judul: 'MongoDB — Documents', url: 'https://www.mongodb.com/docs/manual/core/document/' },
    { judul: 'MongoDB — Schema Design', url: 'https://www.mongodb.com/docs/manual/data-modeling/' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd mongo-app

# Buat schema-demo.js
cat > schema-demo.js << 'EOF'
const { MongoClient } = require("mongodb");
require("dotenv").config();
const client = new MongoClient(process.env.MONGODB_URI);

async function main() {
  await client.connect();
  const db = client.db("codequest");

  // EMBEDDED — user dengan posts
  const users = db.collection("users_embedded");
  await users.insertOne({
    nama: "Raka",
    email: "raka@example.com",
    posts: [
      { judul: "Post 1", isi: "..." },
      { judul: "Post 2", isi: "..." }
    ]
  });

  // REFERENCED — user dan posts terpisah
  const usersRef = db.collection("users");
  const posts = db.collection("posts");
  
  const userResult = await usersRef.insertOne({ nama: "Sari", email: "sari@example.com" });
  await posts.insertOne({ judul: "Post A", authorId: userResult.insertedId });
  await posts.insertOne({ judul: "Post B", authorId: userResult.insertedId });

  // Query embedded
  const userEmbedded = await users.findOne({ nama: "Raka" });
  console.log("Embedded posts:", userEmbedded.posts.length);

  // Query referenced
  const userPosts = await posts.find({ authorId: userResult.insertedId }).toArray();
  console.log("Referenced posts:", userPosts.length);

  await client.close();
}
main();
EOF

node schema-demo.js`,
    title: 'Collections & Documents',
    note: 'Bandingkan embedded vs referenced documents di MongoDB.',
    steps: [
      'Buat collection dengan embedded documents.',
      'Buat collection dengan referenced documents.',
      'Insert data ke kedua collections.',
      'Query embedded — satu query dapat semua.',
      'Query referenced — perlu relasi.',
    ],
    checklist: [
      'Embedded documents tersimpan',
      'Referenced documents tersimpan',
      'Query embedded lebih cepat',
      'Query referenced lebih fleksibel',
      'Paham kapan pakai mana',
    ],
  },
}),

/* ---------- HARI 134 ---------- */
CQ_DAY({
  hari: 134,
  judul: 'Mongoose Basics',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'ODM Mongoose: connect, model, schema, create/read/update/delete dari Node.',
  teori: `
## Mongoose = ODM untuk MongoDB

Mongoose adalah **Object Document Mapper** — seperti ORM tapi untuk MongoDB. Membuat MongoDB terasa seperti ORM familiar.

### Kenapa Mongoose?

- **Schema validation** — definisikan struktur data
- **Middleware** — hooks sebelum/sesudah operations
- **Populate** — JOIN-like untuk references
- **TypeScript support** — type safety

### Setup

\`\`\`bash
npm install mongoose
\`\`\`

### Connect

\`\`\`javascript
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ Connection error:", err));
\`\`\`

### Schema & Model

\`\`\`javascript
const userSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  umur: { type: Number, min: 0, max: 120 },
  skills: [String],
  aktif: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", userSchema);
\`\`\`

### CRUD dengan Mongoose

\`\`\`javascript
// CREATE
const user = new User({ nama: "Raka", email: "raka@example.com" });
await user.save();
// atau
const user2 = await User.create({ nama: "Sari", email: "sari@example.com" });

// READ
const allUsers = await User.find();
const user = await User.findById(id);
const user = await User.findOne({ email: "raka@example.com" });

// UPDATE
await User.findByIdAndUpdate(id, { umur: 21 });
await User.updateOne({ email: "raka@example.com" }, { $set: { aktif: false } });

// DELETE
await User.findByIdAndDelete(id);
await User.deleteOne({ email: "test@example.com" });
\`\`\`

### Query dengan Mongoose

\`\`\`javascript
// Filter
const adults = await User.find({ umur: { $gte: 18 } });

// Select fields
const users = await User.find().select("nama email");

// Sort & limit
const sorted = await User.find().sort({ umur: -1 }).limit(10);

// Chain
const result = await User.find({ aktif: true })
  .sort({ createdAt: -1 })
  .limit(5)
  .select("nama email");
\`\`\`

> **Mongoose** membuat MongoDB development lebih terstruktur — schema, validation, middleware.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Mongoose setup ===
const mongoose = require("mongoose");

// Connect
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ Error:", err));

// Schema
const userSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  umur: { type: Number, min: 0, max: 120 },
  skills: [String],
  aktif: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", userSchema);

// CRUD
async function main() {
  // Create
  const user = await User.create({
    nama: "Raka",
    email: "raka@example.com",
    umur: 20,
    skills: ["HTML", "CSS", "JS"]
  });
  console.log("Created:", user.nama);

  // Read
  const all = await User.find();
  console.log("All users:", all.length);

  const found = await User.findOne({ email: "raka@example.com" });
  console.log("Found:", found?.nama);

  // Update
  await User.findByIdAndUpdate(user._id, { umur: 21 });
  console.log("Updated!");

  // Delete
  await User.findByIdAndDelete(user._id);
  console.log("Deleted!");

  await mongoose.disconnect();
}
main();`,
      penjelasan: 'Mongoose setup: connect, schema, model, CRUD operations.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Install mongoose: \`npm install mongoose\`
2. Connect ke MongoDB Atlas
3. Buat schema untuk User
4. Buat model User
5. Test CRUD:
   - Create user
   - Find all users
   - Find one user
   - Update user
   - Delete user
6. Bandingkan dengan raw MongoDB driver

**Target:** paham Mongoose dan bisa CRUD dengan schema validation.`,
  tantangan: 'Buat "middleware" — auto-update updatedAt sebelum save.',
  subTugas: [
    'Install mongoose',
    'Connect ke MongoDB',
    'Buat schema dengan validation',
    'Buat model',
    'CRUD dengan Mongoose',
  ],
  referensi: [
    { judul: 'Mongoose Docs', url: 'https://mongoosejs.com/docs/' },
    { judul: 'Mongoose — Schemas', url: 'https://mongoosejs.com/docs/guide.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd mongo-app
npm install mongoose

# Buat mongoose-demo.js
cat > mongoose-demo.js << 'EOF'
const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Connected"))
  .catch(err => console.error("❌ Error:", err));

const userSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  umur: { type: Number, min: 0, max: 120 },
  skills: [String],
  aktif: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", userSchema);

async function main() {
  // Create
  const user = await User.create({
    nama: "Raka",
    email: "raka@example.com",
    umur: 20,
    skills: ["HTML", "CSS", "JS"]
  });
  console.log("Created:", user.nama);

  // Read
  const all = await User.find();
  console.log("All users:", all.length);

  const found = await User.findOne({ email: "raka@example.com" });
  console.log("Found:", found?.nama);

  // Update
  await User.findByIdAndUpdate(user._id, { umur: 21 });
  console.log("Updated!");

  // Delete
  await User.findByIdAndDelete(user._id);
  console.log("Deleted!");

  await mongoose.disconnect();
}
main();
EOF

node mongoose-demo.js`,
    title: 'Mongoose Basics',
    note: 'Setup Mongoose dengan schema, model, dan CRUD operations.',
    steps: [
      'Install mongoose.',
      'Connect ke MongoDB Atlas.',
      'Buat schema dengan validation.',
      'Buat model.',
      'Test CRUD operations.',
    ],
    checklist: [
      'mongoose terinstall',
      'Koneksi ke MongoDB berhasil',
      'Schema dengan validation berfungsi',
      'Create user berhasil',
      'Find/Update/Delete berfungsi',
    ],
  },
}),

/* ---------- HARI 135 ---------- */
CQ_DAY({
  hari: 135,
  judul: 'Schema Design',
  jenis: 'materi',
  durasiMenit: 40,
  tujuan: 'Merancang schema yang baik: tipe data, required, default, index.',
  teori: `
## Schema Design — Merancang Struktur Data

Schema yang baik = data yang terstruktur dan query yang efisien.

### Schema best practices

\`\`\`javascript
const taskSchema = new mongoose.Schema({
  // Required fields
  judul: { type: String, required: true, trim: true },
  
  // Optional dengan default
  status: { 
    type: String, 
    enum: ["pending", "in_progress", "done"], 
    default: "pending" 
  },
  
  // Number dengan validation
  prioritas: { 
    type: Number, 
    min: 1, 
    max: 5, 
    default: 3 
  },
  
  // Array of strings
  tags: [{ type: String, trim: true }],
  
  // Nested object
  metadata: {
    views: { type: Number, default: 0 },
    shares: { type: Number, default: 0 }
  },
  
  // Date
  dueDate: { type: Date },
  completedAt: { type: Date },
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true  // auto createdAt & updatedAt
});
\`\`\`

### Indexes

\`\`\`javascript
// Single field index
taskSchema.index({ status: 1 });
taskSchema.index({ dueDate: 1 });

// Compound index (multiple fields)
taskSchema.index({ status: 1, dueDate: -1 });

// Unique index
taskSchema.index({ email: 1 }, { unique: true });

// Text index (full-text search)
taskSchema.index({ judul: "text", deskripsi: "text" });
\`\`\`

### Validation types

\`\`\`javascript
const userSchema = new mongoose.Schema({
  nama: { 
    type: String, 
    required: [true, "Nama wajib diisi"],
    minlength: [3, "Nama minimal 3 karakter"],
    maxlength: [50, "Nama maksimal 50 karakter"]
  },
  email: { 
    type: String, 
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Email tidak valid"]
  },
  password: { 
    type: String, 
    required: true,
    minlength: 6,
    select: false  // tidak include dalam query default
  },
  umur: { 
    type: Number, 
    min: [0, "Umur tidak boleh negatif"],
    max: [120, "Umur tidak masuk akal"]
  }
});
\`\`\`

### Virtual fields

\`\`\`javascript
userSchema.virtual("namaLengkap").get(function() {
  return this.nama + " " + (this.namaBelakang || "");
});

// Pakai: user.namaLengkap
\`\`\`

### Middleware (hooks)

\`\`\`javascript
// Sebelum save
userSchema.pre("save", async function(next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

// Sesudah save
userSchema.post("save", function(doc) {
  console.log("User created:", doc.nama);
});
\`\`\`

> **Schema design** adalah skill penting — data yang terstruktur = query yang efisien.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Schema design example ===
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  judul: { 
    type: String, 
    required: [true, "Judul wajib diisi"],
    trim: true,
    maxlength: [100, "Judul maksimal 100 karakter"]
  },
  deskripsi: { type: String, trim: true },
  status: { 
    type: String, 
    enum: ["pending", "in_progress", "done", "cancelled"], 
    default: "pending" 
  },
  prioritas: { 
    type: Number, 
    min: 1, 
    max: 5, 
    default: 3 
  },
  kategori: { 
    type: String, 
    enum: ["belajar", "kerja", "pribadi"],
    default: "pribadi"
  },
  dueDate: { type: Date },
  completedAt: { type: Date },
  tags: [{ type: String, trim: true }],
  subtasks: [{
    judul: String,
    selesai: { type: Boolean, default: false }
  }],
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  metadata: {
    views: { type: Number, default: 0 },
    shares: { type: Number, default: 0 }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
taskSchema.index({ status: 1, dueDate: -1 });
taskSchema.index({ authorId: 1 });
taskSchema.index({ judul: "text", deskripsi: "text" });

// Virtual
taskSchema.virtual("isOverdue").get(function() {
  return this.dueDate && this.dueDate < new Date() && this.status !== "done";
});

// Middleware — auto-set completedAt
taskSchema.pre("save", function(next) {
  if (this.isModified("status") && this.status === "done" && !this.completedAt) {
    this.completedAt = new Date();
  }
  next();
});

const Task = mongoose.model("Task", taskSchema);`,
      penjelasan: 'Schema design lengkap: validation, indexes, virtuals, middleware.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Desain schema untuk Task (judul, status, prioritas, dueDate, tags)
2. Tambah validation: required, enum, min/max
3. Tambah indexes untuk field yang sering di-query
4. Tambah virtual field (isOverdue)
5. Tambah middleware (auto-set completedAt)
6. Test schema dengan create/update/delete

**Target:** schema yang well-designed dengan validation dan indexes.`,
  tantangan: 'Buat "discriminated union" — schema berbeda untuk tipe task berbeda.',
  subTugas: [
    'Desain schema dengan tipe data yang tepat',
    'Tambah validation rules',
    'Tambah indexes',
    'Tambah virtual fields',
    'Tambah middleware hooks',
  ],
  referensi: [
    { judul: 'Mongoose — Schemas', url: 'https://mongoosejs.com/docs/guide.html' },
    { judul: 'Mongoose — Validation', url: 'https://mongoosejs.com/docs/validation.html' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd mongo-app

# Buat schema-design.js
cat > schema-design.js << 'EOF'
const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect(process.env.MONGODB_URI);

const taskSchema = new mongoose.Schema({
  judul: { 
    type: String, 
    required: [true, "Judul wajib"],
    trim: true,
    maxlength: [100, "Maksimal 100 karakter"]
  },
  status: { 
    type: String, 
    enum: ["pending", "in_progress", "done"], 
    default: "pending" 
  },
  prioritas: { type: Number, min: 1, max: 5, default: 3 },
  dueDate: { type: Date },
  tags: [{ type: String, trim: true }],
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

// Index
taskSchema.index({ status: 1, dueDate: -1 });
taskSchema.index({ authorId: 1 });

// Virtual
taskSchema.virtual("isOverdue").get(function() {
  return this.dueDate && this.dueDate < new Date() && this.status !== "done";
});

// Middleware
taskSchema.pre("save", function(next) {
  if (this.isModified("status") && this.status === "done") {
    this.completedAt = new Date();
  }
  next();
});

const Task = mongoose.model("Task", taskSchema);

async function main() {
  // Test create
  const task = await Task.create({
    judul: "Belajar MongoDB",
    status: "in_progress",
    prioritas: 4,
    dueDate: new Date("2026-10-25"),
    tags: ["database", "belajar"]
  });
  console.log("Created:", task.judul, "| Overdue?", task.isOverdue);
  
  // Test validation error
  try {
    await Task.create({ judul: "" });
  } catch (err) {
    console.log("Validation error:", err.message);
  }
  
  await mongoose.disconnect();
}
main();
EOF

node schema-design.js`,
    title: 'Schema Design',
    note: 'Desain schema dengan validation, indexes, virtuals, dan middleware.',
    steps: [
      'Desain schema dengan tipe data yang tepat.',
      'Tambah validation rules.',
      'Tambah indexes.',
      'Tambah virtual fields.',
      'Tambah middleware hooks.',
    ],
    checklist: [
      'Schema dengan validation berfungsi',
      'Indexes terdefinisi',
      'Virtual fields berfungsi',
      'Middleware hooks berjalan',
      'Validation errors ter-handle',
    ],
  },
}),

/* ---------- HARI 136 ---------- */
CQ_DAY({
  hari: 136,
  judul: 'Relationships & Referencing',
  jenis: 'materi',
  durasiMenit: 45,
  tujuan: 'Relasi antar koleksi: ObjectId references & populate.',
  teori: `
## Relationships — Relasi Antar Koleksi

MongoDB tidak punya JOIN seperti SQL — pakai **referencing** dengan ObjectId.

### Referencing pattern

\`\`\`javascript
// users collection
{ _id: ObjectId("..."), nama: "Raka", email: "raka@example.com" }

// posts collection
{ 
  _id: ObjectId("..."), 
  judul: "Belajar React", 
  authorId: ObjectId("..."),  // reference ke user
  tags: ["react"] 
}
\`\`\`

### Populate — "JOIN" di MongoDB

\`\`\`javascript
// Tanpa populate — hanya dapat authorId
const post = await Post.findById(id);
// post.authorId = ObjectId("...")

// Dengan populate — dapat full user object
const post = await Post.findById(id).populate("authorId");
// post.authorId = { _id: ..., nama: "Raka", email: "..." }
\`\`\`

### Schema dengan reference

\`\`\`javascript
const postSchema = new mongoose.Schema({
  judul: { type: String, required: true },
  isi: String,
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tags: [String]
});

// Populate options
const post = await Post.findById(id)
  .populate("authorId", "nama email")  // hanya field tertentu
  .populate({
    path: "comments",
    select: "isi createdAt",
    options: { sort: { createdAt: -1 } }
  });
\`\`\`

### One-to-Many vs Many-to-Many

**One-to-Many** — satu user punya banyak posts:

\`\`\`javascript
// User → Posts
const user = await User.findById(id).populate("posts");
// atau
const posts = await Post.find({ authorId: userId });
\`\`\`

**Many-to-Many** — users dan tags:

\`\`\`javascript
// posts collection
{ tags: [ObjectId("tag1"), ObjectId("tag2")] }

// tags collection
{ _id: ObjectId("tag1"), nama: "react" }
{ _id: ObjectId("tag2"), nama: "javascript" }

// Populate
const post = await Post.findById(id).populate("tags");
\`\`\`

### Virtual populate

\`\`\`javascript
// Di user schema
userSchema.virtual("posts", {
  ref: "Post",
  localField: "_id",
  foreignField: "authorId"
});

// Pakai
const user = await User.findById(id).populate("posts");
\`\`\`

> **Referencing** adalah cara MongoDB handle relasi — populate untuk "JOIN".
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Relationships dengan Mongoose ===
const mongoose = require("mongoose");

// User schema
const userSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  email: { type: String, required: true, unique: true }
});

// Post schema dengan reference ke User
const postSchema = new mongoose.Schema({
  judul: { type: String, required: true },
  isi: String,
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tags: [String]
});

// Virtual — posts milik user
userSchema.virtual("posts", {
  ref: "Post",
  localField: "_id",
  foreignField: "authorId"
});

const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema);

// === Usage ===
async function main() {
  // Create user
  const user = await User.create({ nama: "Raka", email: "raka@example.com" });
  
  // Create posts
  await Post.create({ judul: "Post 1", authorId: user._id });
  await Post.create({ judul: "Post 2", authorId: user._id });
  
  // Populate — dapat posts dengan author
  const posts = await Post.find({ authorId: user._id }).populate("authorId", "nama email");
  console.log("Posts:", posts.map(p => ({ judul: p.judul, author: p.authorId.nama })));
  
  // Populate dari sisi user
  const userWithPosts = await User.findById(user._id).populate("posts");
  console.log("User posts:", userWithPosts.posts.length);
  
  await mongoose.disconnect();
}
main();`,
      penjelasan: 'Relationships dengan Mongoose: referencing, populate, virtual populate.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat User dan Post schemas dengan reference
2. Tambah virtual populate di User schema
3. Create user dan posts
4. Query posts dengan populate authorId
5. Query user dengan populate posts
6. Test nested populate (posts → comments)
7. Bandingkan dengan embedded approach

**Target:** paham referencing dan populate di Mongoose.`,
  tantangan: 'Buat "many-to-many" — posts dan tags dengan ObjectId array.',
  subTugas: [
    'Buat schema dengan ObjectId reference',
    'Pakai populate untuk "JOIN"',
    'Virtual populate untuk reverse relation',
    'Nested populate',
    'Tulis catatan: embedded vs referenced',
  ],
  referensi: [
    { judul: 'Mongoose — Populate', url: 'https://mongoosejs.com/docs/populate.html' },
    { judul: 'Mongoose — Virtuals', url: 'https://mongoosejs.com/docs/guide.html#virtuals' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `cd mongo-app

# Buat relationships.js
cat > relationships.js << 'EOF'
const mongoose = require("mongoose");
require("dotenv").config();
mongoose.connect(process.env.MONGODB_URI);

const userSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  email: { type: String, required: true }
});

const postSchema = new mongoose.Schema({
  judul: { type: String, required: true },
  isi: String,
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tags: [String]
});

// Virtual populate
userSchema.virtual("posts", {
  ref: "Post",
  localField: "_id",
  foreignField: "authorId"
});

const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema);

async function main() {
  // Create
  const user = await User.create({ nama: "Raka", email: "raka@example.com" });
  await Post.create({ judul: "Post 1", authorId: user._id, tags: ["react"] });
  await Post.create({ judul: "Post 2", authorId: user._id, tags: ["nodejs"] });
  
  // Populate posts with author
  const posts = await Post.find({ authorId: user._id }).populate("authorId", "nama");
  console.log("Posts dengan author:");
  posts.forEach(p => console.log("-", p.judul, "oleh", p.authorId.nama));
  
  // Populate user with posts
  const userWithPosts = await User.findById(user._id).populate("posts");
  console.log("User posts:", userWithPosts.posts.length);
  
  await mongoose.disconnect();
}
main();
EOF

node relationships.js`,
    title: 'Relationships & Referencing',
    note: 'Implement relasi antar koleksi dengan ObjectId references dan populate.',
    steps: [
      'Buat User dan Post schemas dengan reference.',
      'Tambah virtual populate di User schema.',
      'Create user dan posts.',
      'Query posts dengan populate authorId.',
      'Query user dengan populate posts.',
    ],
    checklist: [
      'Schema dengan ObjectId reference berfungsi',
      'Populate authorId menampilkan user data',
      'Virtual populate menampilkan posts',
      'Nested populate berfungsi',
      'Paham embedded vs referenced',
    ],
  },
}),

]);
