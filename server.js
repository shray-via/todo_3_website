import express from 'express';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = process.env.PORT || 3001;
const isDev = process.env.NODE_ENV !== 'production';

// In-memory todo store
let todos = [];
let nextId = 1;

app.use(express.json());

// API routes
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  const todo = {
    id: nextId++,
    text,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(todo);
  res.status(201).json(todo);
});

app.patch('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { completed } = req.body;

  const todo = todos.find(t => t.id === id);
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  todo.completed = completed !== undefined ? completed : !todo.completed;
  res.json(todo);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

if (isDev) {
  // Dev: Proxy Vite dev server
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });

  app.use(vite.middlewares);
} else {
  // Production: serve static files
  app.use(express.static('dist'));

  // SPA fallback
  app.use((req, res) => {
    res.sendFile('dist/index.html', { root: process.cwd() });
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});