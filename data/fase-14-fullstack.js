/* ============================================================
   FASE 14 — Full Stack Integration (Hari 151-155)
   Frontend React bertemu backend Express + MongoDB.
   ============================================================ */
CQ_DAYS(14, [

/* ---------- HARI 151 ---------- */
CQ_DAY({
  hari: 151,
  judul: 'Connect Frontend + Backend',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Fetch dari React ke Express API — atasi CORS.',
  teori: `
## Connect Frontend + Backend — MERN Integration

Inilah momen penuh: React frontend bertemu Express backend + MongoDB.

### CORS — Cross-Origin Resource Sharing

Browser memblokir request frontend (localhost:5173) ke backend (localhost:3000) karena **beda origin**. Solusi: CORS middleware.

\`\`\`javascript
// Backend: index.js
const cors = require("cors");
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],  // domain frontend
  credentials: true,  // izinkan cookies
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
\`\`\`

### Frontend: API service

\`\`\`javascript
// src/services/api.js — satu tempat untuk semua request
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function api(endpoint, options = {}) {
  const response = await fetch(\`\${API_URL}\${endpoint}\`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options
  });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || \`HTTP \${response.status}\`);
  }
  
  return response.json();
}

export default api;
\`\`\`

\`\`\`javascript
// src/services/taskService.js
import api from "./api";

export const taskService = {
  getAll: () => api("/tasks"),
  getById: (id) => api(\`/tasks/\${id}\`),
  create: (data) => api("/tasks", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => api(\`/tasks/\${id}\`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => api(\`/tasks/\${id}\`, { method: "DELETE" })
};
\`\`\`

### React component yang fetch

\`\`\`javascript
import { useEffect, useState } from "react";
import taskService from "./services/taskService";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    taskService.getAll()
      .then(res => setTasks(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  
  return (
    <ul>
      {tasks.map(task => <li key={task._id}>{task.judul}</li>)}
    </ul>
  );
}
\`\`\`

### Development vs Production URL

\`\`\`javascript
// .env (frontend)
VITE_API_URL=http://localhost:3000/api      // development
VITE_API_URL=https://api-kamu.onrender.com/api  // production
\`\`\`

> **CORS** adalah "gerbang" keamanan — konfigurasi yang benar = frontend bisa akses backend!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Backend: CORS setup ===
// index.js
const cors = require("cors");
app.use(cors({
  origin: ["http://localhost:5173"],  // Vite dev server
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// === Frontend: API service ===
// src/services/api.js
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function api(endpoint, options = {}) {
  const response = await fetch(\`\${API_URL}\${endpoint}\`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || \`HTTP \${response.status}\`);
  }
  return response.json();
}
export default api;

// src/services/taskService.js
import api from "./api";
export const taskService = {
  getAll: () => api("/tasks"),
  getById: (id) => api(\`/tasks/\${id}\`),
  create: (data) => api("/tasks", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => api(\`/tasks/\${id}\`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => api(\`/tasks/\${id}\`, { method: "DELETE" })
};

// src/components/TaskList.jsx
import { useEffect, useState } from "react";
import taskService from "../services/taskService";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    taskService.getAll()
      .then(res => setTasks(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);
  
  if (loading) return <p>⏳ Loading...</p>;
  if (error) return <p>❌ Error: {error}</p>;
  
  return (
    <div>
      <h2>Tasks ({tasks.length})</h2>
      <ul>
        {tasks.map(task => (
          <li key={task._id}>{task.judul} — {task.status}</li>
        ))}
      </ul>
    </div>
  );
}`,
      penjelasan: 'Complete CORS setup dan frontend API integration pattern.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Setup backend dengan CORS untuk localhost:5173
2. Buat frontend API service (api.js)
3. Buat service untuk resource utama (taskService.js)
4. Buat React component yang fetch data
5. Test: frontend fetch dari backend
6. Test: error handling (backend down, 404)

**Target:** React frontend berhasil fetch data dari Express backend.`,
  tantangan: 'Buat "request interceptor" — auto-attach token ke semua requests.',
  subTugas: [
    'Setup CORS di backend',
    'Buat API service di frontend',
    'Buat resource services',
    'Fetch data di React component',
    'Test koneksi frontend-backend',
  ],
  referensi: [
    { judul: 'MDN — CORS', url: 'https://developer.mozilla.org/id/docs/Web/HTTP/CORS' },
    { judul: 'MDN — Fetch API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Backend ===
cd api

# Update CORS untuk Vite dev server
# index.js
cat > index.js << 'EOF'
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;
connectDB();

// CORS untuk frontend
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use("/api/tasks", require("./routes/tasks"));
app.use("/api/users", require("./routes/users"));

app.listen(PORT, () => console.log("API di :" + PORT));
EOF

node index.js &

# === Frontend ===
cd ../frontend
npm run dev &
# Buka http://localhost:5173
# Frontend sekarang bisa fetch dari http://localhost:3000/api`,
    title: 'Connect Frontend + Backend',
    note: 'Hubungkan React frontend ke Express backend dengan CORS.',
    steps: [
      'Setup CORS di backend untuk Vite dev server.',
      'Buat API service di frontend.',
      'Buat resource services (taskService).',
      'Fetch data di React component.',
      'Test koneksi frontend-backend.',
    ],
    checklist: [
      'CORS dikonfigurasi dengan benar',
      'API service berfungsi',
      'Frontend bisa fetch dari backend',
      'Error handling untuk network errors',
      'Loading states ditampilkan',
    ],
  },
}),

/* ---------- HARI 152 ---------- */
CQ_DAY({
  hari: 152,
  judul: 'API Integration',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Integrasi API penuh: loading states, error handling, retry.',
  teori: `
## API Integration — Robust Data Fetching

Integrasi API yang baik butuh handling untuk semua states: loading, error, success, dan retry.

### Custom hook untuk fetching

\`\`\`javascript
// src/hooks/useFetch.js
import { useState, useEffect, useCallback } from "react";

export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, deps);
  
  useEffect(() => { fetchData(); }, [fetchData]);
  
  return { data, loading, error, refetch: fetchData };
}
\`\`\`

### Pakai di component

\`\`\`javascript
import { useFetch } from "../hooks/useFetch";
import taskService from "../services/taskService";

export default function TaskList() {
  const { data, loading, error, refetch } = useFetch(taskService.getAll);
  
  if (loading) return <Skeleton />;  // loading skeleton
  if (error) return (
    <div>
      <p>Error: {error}</p>
      <button onClick={refetch}>🔄 Coba Lagi</button>
    </div>
  );
  
  const tasks = data?.data || [];
  return <TaskGrid tasks={tasks} />;
}
\`\`\`

### CRUD operations dengan optimistic updates

\`\`\`javascript
// src/hooks/useTasks.js
import { useState, useCallback } from "react";
import taskService from "../services/taskService";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const loadTasks = useCallback(async () => {
    try {
      const res = await taskService.getAll();
      setTasks(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  
  const addTask = async (taskData) => {
    try {
      const res = await taskService.create(taskData);
      setTasks(prev => [...prev, res.data]);  // optimistic update
      return res.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };
  
  const deleteTask = async (id) => {
    try {
      await taskService.delete(id);
      setTasks(prev => prev.filter(t => t._id !== id));  // optimistic
    } catch (err) {
      setError(err.message);
      loadTasks();  // rollback: refetch
    }
  };
  
  return { tasks, loading, error, loadTasks, addTask, deleteTask };
}
\`\`\`

### Retry logic dengan exponential backoff

\`\`\`javascript
async function fetchWithRetry(url, options = {}, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
      return response.json();
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise(r => setTimeout(r, 1000 * Math.pow(2, i)));  // 1s, 2s, 4s
    }
  }
}
\`\`\`

> **API integration yang robust** = UX yang baik — loading, error, retry, optimistic updates.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Custom hooks untuk API ===

// src/hooks/useFetch.js
import { useState, useEffect, useCallback } from "react";

export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, deps);
  
  useEffect(() => { fetchData(); }, [fetchData]);
  return { data, loading, error, refetch: fetchData };
}

// src/hooks/useTasks.js
import { useState, useCallback } from "react";
import taskService from "../services/taskService";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const loadTasks = useCallback(async () => {
    try {
      const res = await taskService.getAll();
      setTasks(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  
  useEffect(() => { loadTasks(); }, [loadTasks]);
  
  const addTask = async (taskData) => {
    try {
      const res = await taskService.create(taskData);
      setTasks(prev => [...prev, res.data]);
      return res.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };
  
  const deleteTask = async (id) => {
    try {
      await taskService.delete(id);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      setError(err.message);
      loadTasks();  // rollback
    }
  };
  
  return { tasks, loading, error, loadTasks, addTask, deleteTask };
}

// src/components/TaskList.jsx
import { useTasks } from "../hooks/useTasks";

export default function TaskList() {
  const { tasks, loading, error, addTask, deleteTask } = useTasks();
  const [newTask, setNewTask] = useState("");
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    await addTask({ judul: newTask });
    setNewTask("");
  };
  
  if (loading) return <p>⏳ Loading...</p>;
  if (error) return <p>❌ Error: {error}</p>;
  
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Task baru..." />
        <button type="submit">Tambah</button>
      </form>
      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            {task.judul}
            <button onClick={() => deleteTask(task._id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
      penjelasan: 'Custom hooks untuk API fetching dengan loading, error, dan optimistic updates.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat useFetch custom hook
2. Buat useTasks custom hook dengan CRUD
3. Implement optimistic updates untuk add/delete
4. Tambah retry logic dengan exponential backoff
5. Test: loading state, error state, success state
6. Test: network error → retry button

**Target:** API integration yang robust dengan semua states ter-handle.`,
  tantangan: 'Buat "request queue" — batch multiple API calls untuk efisiensi.',
  subTugas: [
    'Buat useFetch custom hook',
    'Buat useTasks dengan CRUD operations',
    'Implement optimistic updates',
    'Tambah retry logic',
    'Test semua states (loading/error/success)',
  ],
  referensi: [
    { judul: 'React — Custom Hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Frontend: custom hooks ===
cd frontend/src

# Buat hooks folder
mkdir hooks

# useFetch.js
cat > hooks/useFetch.js << 'EOF'
import { useState, useEffect, useCallback } from "react";

export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, deps);
  
  useEffect(() => { fetchData(); }, [fetchData]);
  return { data, loading, error, refetch: fetchData };
}
EOF

# useTasks.js
cat > hooks/useTasks.js << 'EOF'
import { useState, useCallback, useEffect } from "react";
import taskService from "../services/taskService";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const loadTasks = useCallback(async () => {
    try {
      const res = await taskService.getAll();
      setTasks(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  
  useEffect(() => { loadTasks(); }, [loadTasks]);
  
  const addTask = async (data) => {
    const res = await taskService.create(data);
    setTasks(prev => [...prev, res.data]);
    return res.data;
  };
  
  const deleteTask = async (id) => {
    await taskService.delete(id);
    setTasks(prev => prev.filter(t => t._id !== id));
  };
  
  return { tasks, loading, error, addTask, deleteTask, loadTasks };
}
EOF

# Test di browser
npm run dev`,
    title: 'API Integration',
    note: 'Implement custom hooks untuk API fetching dengan semua states.',
    steps: [
      'Buat useFetch custom hook.',
      'Buat useTasks dengan CRUD operations.',
      'Implement optimistic updates.',
      'Tambah retry logic.',
      'Test loading/error/success states.',
    ],
    checklist: [
      'useFetch hook berfungsi',
      'CRUD operations berfungsi',
      'Optimistic updates bekerja',
      'Retry logic berfungsi',
      'Error handling robust',
    ],
  },
}),

/* ---------- HARI 153 ---------- */
CQ_DAY({
  hari: 153,
  judul: 'Authentication Flow',
  jenis: 'latihan',
  durasiMenit: 45,
  tujuan: 'Login → simpan token → lampirkan di header Authorization.',
  teori: `
## Authentication Flow — Login di Frontend

Flow auth lengkap: user login → dapat token → token disimpan → dikirim di setiap request.

### Auth service di frontend

\`\`\`javascript
// src/services/authService.js
import api from "./api";

export const authService = {
  login: (email, password) => 
    api("/users/login", { 
      method: "POST", 
      body: JSON.stringify({ email, password }) 
    }),
  
  register: (nama, email, password) => 
    api("/users/register", { 
      method: "POST", 
      body: JSON.stringify({ nama, email, password }) 
    }),
  
  getProfile: (token) => 
    api("/users/profile", { 
      headers: { Authorization: \`Bearer \${token}\` } 
    }),
  
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
};
\`\`\`

### Auth context untuk state management

\`\`\`javascript
// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Cek token saat app load
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      authService.getProfile(token)
        .then(res => setUser(res.data))
        .catch(() => authService.logout())
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);
  
  const login = async (email, password) => {
    const res = await authService.login(email, password);
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));
    setUser(res.user);
    return res;
  };
  
  const logout = () => {
    authService.logout();
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
\`\`\`

### Login form component

\`\`\`javascript
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      await login(email, password);
      // Redirect ke dashboard
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Loading..." : "Login"}
      </button>
    </form>
  );
}
\`\`\`

### API interceptor — auto-attach token

\`\`\`javascript
// Update api.js untuk auto-attach token
async function api(endpoint, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: \`Bearer \${token}\` }),
    ...options.headers
  };
  
  const response = await fetch(\`\${API_URL}\${endpoint}\`, { ...options, headers });
  
  // Token expired → logout
  if (response.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || \`HTTP \${response.status}\`);
  }
  
  return response.json();
}
\`\`\`

> **Auth flow** = user login → token → auto-attach ke requests → protected routes.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Complete auth flow ===

// src/services/authService.js
import api from "./api";

export const authService = {
  login: (email, password) => 
    api("/users/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  register: (nama, email, password) => 
    api("/users/register", { method: "POST", body: JSON.stringify({ nama, email, password }) }),
  getProfile: () => api("/users/profile"),  // token auto-attached!
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
};

// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      authService.getProfile()
        .then(res => setUser(res.data))
        .catch(() => authService.logout())
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);
  
  const login = async (email, password) => {
    const res = await authService.login(email, password);
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));
    setUser(res.user);
    return res;
  };
  
  const logout = () => {
    authService.logout();
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

// src/services/api.js — auto-attach token
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function api(endpoint, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: \`Bearer \${token}\` }),
    ...options.headers
  };
  
  const response = await fetch(\`\${API_URL}\${endpoint}\`, { ...options, headers });
  
  if (response.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || \`HTTP \${response.status}\`);
  }
  
  return response.json();
}
export default api;`,
      penjelasan: 'Complete auth flow: service, context, login form, auto-attach token.'
    }
  ],
  latihan: `**Latihan (~40 menit):**

1. Buat authService.js dengan login/register/profile
2. Buat AuthContext dengan provider
3. Update api.js untuk auto-attach token
4. Buat LoginForm component
5. Test flow: register → login → token tersimpan → auto-attach
6. Test: 401 response → auto logout

**Target:** Auth flow lengkap dari login sampai auto-attach token.`,
  tantangan: 'Buat "remember me" — simpan token dengan expiry check.',
  subTugas: [
    'Buat authService dengan endpoints',
    'Buat AuthContext provider',
    'Auto-attach token di API calls',
    'Buat LoginForm component',
    'Test auth flow end-to-end',
  ],
  referensi: [
    { judul: 'React — Context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
    { judul: 'JWT — Introduction', url: 'https://jwt.io/introduction' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Frontend auth setup ===
cd frontend/src

# Buat services folder
mkdir -p services context

# authService.js
cat > services/authService.js << 'EOF'
import api from "./api";

export const authService = {
  login: (email, password) => 
    api("/users/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  register: (nama, email, password) => 
    api("/users/register", { method: "POST", body: JSON.stringify({ nama, email, password }) }),
  getProfile: () => api("/users/profile"),
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
};
EOF

# AuthContext.jsx
cat > context/AuthContext.jsx << 'EOF'
import { createContext, useContext, useState, useEffect } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      authService.getProfile()
        .then(res => setUser(res.data))
        .catch(() => authService.logout())
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);
  
  const login = async (email, password) => {
    const res = await authService.login(email, password);
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));
    setUser(res.user);
    return res;
  };
  
  const logout = () => {
    authService.logout();
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
EOF

# Update api.js untuk auto-attach token
cat > services/api.js << 'EOF'
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function api(endpoint, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: \`Bearer \${token}\` }),
    ...options.headers
  };
  
  const response = await fetch(\`\${API_URL}\${endpoint}\`, { ...options, headers });
  
  if (response.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || \`HTTP \${response.status}\`);
  }
  
  return response.json();
}
export default api;
EOF

# Update main.jsx untuk AuthProvider
# npm run dev`,
    title: 'Authentication Flow',
    note: 'Implement auth flow lengkap: login, token storage, auto-attach.',
    steps: [
      'Buat authService dengan endpoints.',
      'Buat AuthContext provider.',
      'Update api.js untuk auto-attach token.',
      'Buat LoginForm component.',
      'Test auth flow end-to-end.',
    ],
    checklist: [
      'Login menghasilkan token',
      'Token tersimpan di localStorage',
      'Token auto-attached ke requests',
      '401 response → auto logout',
      'Auth state terkelola dengan Context',
    ],
  },
}),

/* ---------- HARI 154 ---------- */
CQ_DAY({
  hari: 154,
  judul: 'Protected Routes',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Halaman/dashboard hanya untuk user login; redirect jika belum.',
  teori: `
## Protected Routes — Halaman Khusus User Login

Beberapa halaman hanya boleh diakses user yang sudah login — protected routes.

### React Router dengan auth guard

\`\`\`javascript
// src/components/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) return <p>⏳ Loading...</p>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  
  return <Outlet />;  // render child routes
}
\`\`\`

### Setup routes

\`\`\`javascript
// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";
import TaskList from "./components/TaskList";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          
          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tasks" element={<TaskList />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          
          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
\`\`\`

### Role-based protection

\`\`\`javascript
// Admin only route
export default function AdminRoute({ children }) {
  const { user } = useAuth();
  if (user?.role !== "admin") return <Navigate to="/dashboard" replace />;
  return children;
}

// Pakai di routes
<Route path="/admin" element={
  <ProtectedRoute>
    <AdminRoute><AdminPanel /></AdminRoute>
  </ProtectedRoute>
} />
\`\`\`

### Redirect setelah login

\`\`\`javascript
// Simpan intended destination
// Saat user coba akses /dashboard tanpa login:
// → redirect ke /login?redirect=/dashboard

// Setelah login berhasil:
const redirect = searchParams.get("redirect") || "/dashboard";
navigate(redirect);
\`\`\`

### Navbar dengan auth state

\`\`\`javascript
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  
  return (
    <nav>
      <Link to="/">Home</Link>
      {isAuthenticated ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/tasks">Tasks</Link>
          <span>Halo, {user.nama}!</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}
\`\`\`

> **Protected routes** memastikan hanya user login yang bisa akses halaman tertentu.
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Protected routes ===

// src/components/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <p>⏳ Loading...</p>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Outlet />;
}

// src/components/AdminRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminRoute({ children }) {
  const { user } = useAuth();
  if (user?.role !== "admin") return <Navigate to="/dashboard" replace />;
  return children;
}

// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import Dashboard from "./components/Dashboard";
import TaskList from "./components/TaskList";
import Profile from "./components/Profile";
import AdminPanel from "./components/AdminPanel";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tasks" element={<TaskList />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />
          </Route>
          
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}`,
      penjelasan: 'Protected routes dengan React Router dan role-based access.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Buat ProtectedRoute component
2. Setup routes dengan protected dan public
3. Test: akses /dashboard tanpa login → redirect ke /login
4. Test: login → akses /dashboard berhasil
5. Buat AdminRoute untuk role-based protection
6. Test: user biasa akses /admin → redirect

**Target:** Protected routes berfungsi dengan redirect yang benar.`,
  tantangan: 'Buat "unauthorized page" — halaman 403 untuk akses ditolak.',
  subTugas: [
    'Buat ProtectedRoute component',
    'Setup routes dengan auth guard',
    'Test redirect untuk unauthenticated',
    'Buat AdminRoute untuk role-based',
    'Test role-based access',
  ],
  referensi: [
    { judul: 'React Router — Protected Routes', url: 'https://reactrouter.com/en/main/start/overview' },
  ],
  playground: {
    mode: 'terminal',
    cmds: `# === Frontend: protected routes ===
cd frontend/src

# Buat components folder
mkdir components

# ProtectedRoute.jsx
cat > components/ProtectedRoute.jsx << 'EOF'
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <p>⏳ Loading...</p>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Outlet />;
}
EOF

# AdminRoute.jsx
cat > components/AdminRoute.jsx << 'EOF'
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminRoute({ children }) {
  const { user } = useAuth();
  if (user?.role !== "admin") return <Navigate to="/dashboard" replace />;
  return children;
}
EOF

# Update App.jsx dengan routes
# npm run dev
# Test: akses /dashboard tanpa login → redirect ke /login
# Test: login → akses /dashboard berhasil`,
    title: 'Protected Routes',
    note: 'Implement protected routes untuk halaman yang butuh login.',
    steps: [
      'Buat ProtectedRoute component.',
      'Setup routes dengan auth guard.',
      'Test redirect untuk unauthenticated.',
      'Buat AdminRoute untuk role-based.',
      'Test role-based access.',
    ],
    checklist: [
      'ProtectedRoute berfungsi',
      'Redirect ke login untuk unauthenticated',
      'Admin route hanya untuk admin',
      'Routes public tetap accessible',
      'Loading state ditampilkan',
    ],
  },
}),

/* ---------- HARI 155 ---------- */
CQ_DAY({
  hari: 155,
  judul: 'State Management',
  jenis: 'latihan',
  durasiMenit: 40,
  tujuan: 'Kelola auth state global: Context API atau Zustand.',
  teori: `
## State Management — Auth State Global

Auth state perlu dikelola secara global — Context API atau Zustand.

### Context API (built-in React)

\`\`\`javascript
// src/context/AuthContext.jsx — sudah dibahas kemarin
// Kelebihan: built-in, tidak perlu library
// Kekurangan: re-render semua consumers saat state berubah
\`\`\`

### Zustand — lightweight alternative

\`\`\`javascript
// npm install zustand
// src/store/authStore.js
import { create } from "zustand";
import authService from "../services/authService";

export const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  loading: true,
  isAuthenticated: false,
  
  // Init — check token saat app load
  init: async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      set({ loading: false });
      return;
    }
    
    try {
      const res = await authService.getProfile();
      set({ user: res.data, token, isAuthenticated: true, loading: false });
    } catch {
      localStorage.removeItem("token");
      set({ loading: false });
    }
  },
  
  login: async (email, password) => {
    const res = await authService.login(email, password);
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));
    set({ user: res.user, token: res.token, isAuthenticated: true });
    return res;
  },
  
  logout: () => {
    authService.logout();
    set({ user: null, token: null, isAuthenticated: false });
  }
}));
\`\`\`

### Pakai Zustand di components

\`\`\`javascript
// Component manapun bisa akses auth state
import { useAuthStore } from "../store/authStore";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  
  return (
    <nav>
      {isAuthenticated ? (
        <button onClick={logout}>Logout ({user.nama})</button>
      ) : (
        <a href="/login">Login</a>
      )}
    </nav>
  );
}
\`\`\`

### Context vs Zustand — kapan pakai mana?

| Context API | Zustand |
|-------------|---------|
| Built-in, no deps | Need install |
| Re-render semua consumers | Selective re-render |
| Baik untuk simple state | Baik untuk complex state |
| Lebih verbose | Lebih concise |
| React 18+ concurrent | Works with any React |

### Update api.js untuk Zustand

\`\`\`javascript
// Import store untuk akses token
import { useAuthStore } from "../store/authStore";

async function api(endpoint, options = {}) {
  const token = useAuthStore.getState().token;  // get current state
  // ... rest sama
}
\`\`\`

> **State management** yang baik = auth state yang konsisten di seluruh app!
`,
  contohKode: [
    {
      bahasa: 'javascript',
      kode: `// === Zustand auth store ===
// npm install zustand

// src/store/authStore.js
import { create } from "zustand";
import authService from "../services/authService";

export const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  loading: true,
  isAuthenticated: false,
  
  init: async () => {
    const token = localStorage.getItem("token");
    if (!token) { set({ loading: false }); return; }
    try {
      const res = await authService.getProfile();
      set({ user: res.data, token, isAuthenticated: true, loading: false });
    } catch {
      localStorage.removeItem("token");
      set({ loading: false });
    }
  },
  
  login: async (email, password) => {
    const res = await authService.login(email, password);
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));
    set({ user: res.user, token: res.token, isAuthenticated: true });
    return res;
  },
  
  logout: () => {
    authService.logout();
    set({ user: null, token: null, isAuthenticated: false });
  }
}));

// src/App.jsx — init auth on mount
import { useEffect } from "react";
import { useAuthStore } from "./store/authStore";

export default function App() {
  const init = useAuthStore(s => s.init);
  useEffect(() => { init(); }, [init]);
  
  return (
    <BrowserRouter>
      {/* routes */}
    </BrowserRouter>
  );
}

// src/components/Navbar.jsx
import { useAuthStore } from "../store/authStore";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  return (
    <nav>
      {isAuthenticated ? (
        <>
          <span>Halo, {user.nama}!</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <a href="/login">Login</a>
      )}
    </nav>
  );
}`,
      penjelasan: 'Zustand auth store — lightweight state management untuk auth.'
    }
  ],
  latihan: `**Latihan (~35 menit):**

1. Install zustand: \`npm install zustand\`
2. Buat authStore.js dengan Zustand
3. Update components untuk pakai Zustand
4. Test: login → state update → semua components re-render
5. Test: logout → state clear → redirect ke login
6. Bandingkan dengan Context API — mana yang lebih mudah?

**Target:** Auth state terkelola dengan Zustand atau Context API.`,
  tantangan: 'Buat "persist middleware" — simpan state ke localStorage otomatis.',
  subTugas: [
    'Install dan setup Zustand',
    'Buat authStore dengan actions',
    'Update components untuk Zustand',
    'Test state management end-to-end',
    'Bandingkan Context vs Zustand',
  ],
  referensi: [
    { judul: 'Zustand Docs', url: 'https://zustand-demo.pmnd.rs/' },
    { judul: 'React — Context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
  ],
  playground: {
    mode: 'react',
    starterJS: `const { useState, useEffect, createContext, useContext } = React;

// Simulasi auth state management dengan Context
const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Simulasi check token
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);
  
  const login = async (email, password) => {
    // Simulasi API call
    await new Promise(r => setTimeout(r, 500));
    const mockUser = { id: "1", nama: email.split("@")[0], email, role: "user" };
    localStorage.setItem("user", JSON.stringify(mockUser));
    localStorage.setItem("token", "mock-token-" + Date.now());
    setUser(mockUser);
    return mockUser;
  };
  
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

const useAuth = () => useContext(AuthContext);

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
  };
  
  return (
    <form onSubmit={handleSubmit} style={{maxWidth:"300px",margin:"0 auto"}}>
      <h3>Login</h3>
      <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required style={{width:"100%",padding:"8px",marginBottom:"8px"}}/>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required style={{width:"100%",padding:"8px",marginBottom:"8px"}}/>
      <button type="submit" disabled={loading} style={{width:"100%",padding:"8px",background:"#DC2626",color:"white",border:"none",cursor:"pointer"}}>
        {loading ? "Loading..." : "Login"}
      </button>
    </form>
  );
}

function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div style={{maxWidth:"400px",margin:"0 auto",padding:"20px",border:"2px solid #DC2626",borderRadius:"8px"}}>
      <h2>🎮 Dashboard</h2>
      <p>Halo, <strong>{user?.nama}</strong>!</p>
      <p>Email: {user?.email}</p>
      <button onClick={logout} style={{padding:"8px 16px",background:"#666",color:"white",border:"none",cursor:"pointer"}}>Logout</button>
    </div>
  );
}

function App() {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) return <p style={{textAlign:"center",marginTop:"50px"}}>⏳ Loading...</p>;
  
  return isAuthenticated ? <Dashboard /> : <LoginForm />;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider><App /></AuthProvider>
);`,
    title: 'State Management',
    note: 'Coba demo auth state management dengan Context API — login dan logout.',
  },
}),

]);
