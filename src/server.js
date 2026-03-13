const express = require('express');
const todos = require('./todos');

const app = express();
app.use(express.json());

// GET /todos — list all
app.get('/todos', (req, res) => {
  res.json(todos.getAll());
});

// GET /todos/:id — get one
app.get('/todos/:id', (req, res) => {
  const todo = todos.getById(Number(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Not found' });
  res.json(todo);
});

// POST /todos — create
app.post('/todos', (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'title is required' });
  }
  const todo = todos.create(title.trim());
  res.status(201).json(todo);
});

// PATCH /todos/:id — update
app.patch('/todos/:id', (req, res) => {
  const todo = todos.update(Number(req.params.id), req.body);
  if (!todo) return res.status(404).json({ error: 'Not found' });
  res.json(todo);
});

// DELETE /todos/:id — delete
app.delete('/todos/:id', (req, res) => {
  const todo = todos.remove(Number(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Not found' });
  res.json(todo);
});

const PORT = process.env.PORT || 3333;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
