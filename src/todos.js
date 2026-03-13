const db = require('./db');

const getAll = () => db.prepare('SELECT * FROM todos ORDER BY created_at DESC').all();

const getById = (id) => db.prepare('SELECT * FROM todos WHERE id = ?').get(id);

const create = (title) => {
  const { lastInsertRowid } = db.prepare('INSERT INTO todos (title) VALUES (?)').run(title);
  return getById(lastInsertRowid);
};

const update = (id, { title, completed }) => {
  const todo = getById(id);
  if (!todo) return null;

  const newTitle = title !== undefined ? title : todo.title;
  const newCompleted = completed !== undefined ? (completed ? 1 : 0) : todo.completed;

  db.prepare('UPDATE todos SET title = ?, completed = ? WHERE id = ?').run(newTitle, newCompleted, id);
  return getById(id);
};

const remove = (id) => {
  const todo = getById(id);
  if (!todo) return null;
  db.prepare('DELETE FROM todos WHERE id = ?').run(id);
  return todo;
};

module.exports = { getAll, getById, create, update, remove };
