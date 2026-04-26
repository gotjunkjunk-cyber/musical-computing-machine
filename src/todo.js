let nextId = 1;
const todos = [];

function getAll() {
  return [...todos];
}

function getById(id) {
  return todos.find((t) => t.id === id) || null;
}

function create(title) {
  if (!title || typeof title !== "string" || title.trim() === "") {
    throw new Error("Title is required");
  }
  const todo = { id: nextId++, title: title.trim(), completed: false };
  todos.push(todo);
  return todo;
}

function update(id, changes) {
  const todo = getById(id);
  if (!todo) return null;
  if (changes.title !== undefined) {
    if (typeof changes.title !== "string" || changes.title.trim() === "") {
      throw new Error("Title must be a non-empty string");
    }
    todo.title = changes.title.trim();
  }
  if (changes.completed !== undefined) {
    todo.completed = Boolean(changes.completed);
  }
  return todo;
}

function remove(id) {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return false;
  todos.splice(index, 1);
  return true;
}

function reset() {
  todos.length = 0;
  nextId = 1;
}

module.exports = { getAll, getById, create, update, remove, reset };
