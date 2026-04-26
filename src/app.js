const express = require("express");
const todo = require("./todo");

const app = express();
app.use(express.json());

// GET /todos — list all
app.get("/todos", (req, res) => {
  res.json(todo.getAll());
});

// GET /todos/:id — get one
app.get("/todos/:id", (req, res) => {
  const item = todo.getById(Number(req.params.id));
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

// POST /todos — create
app.post("/todos", (req, res) => {
  try {
    const item = todo.create(req.body.title);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH /todos/:id — update title and/or completed
app.patch("/todos/:id", (req, res) => {
  try {
    const item = todo.update(Number(req.params.id), req.body);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /todos/:id — remove
app.delete("/todos/:id", (req, res) => {
  const deleted = todo.remove(Number(req.params.id));
  if (!deleted) return res.status(404).json({ error: "Not found" });
  res.status(204).send();
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Todo API running on http://localhost:${PORT}`));
}

module.exports = app;
