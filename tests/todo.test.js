const request = require("supertest");
const app = require("../src/app");
const todo = require("../src/todo");

beforeEach(() => {
  todo.reset();
});

describe("GET /todos", () => {
  it("returns an empty array when there are no todos", async () => {
    const res = await request(app).get("/todos");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("returns all created todos", async () => {
    todo.create("Buy milk");
    todo.create("Walk the dog");
    const res = await request(app).get("/todos");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });
});

describe("GET /todos/:id", () => {
  it("returns the todo when it exists", async () => {
    const item = todo.create("Read a book");
    const res = await request(app).get(`/todos/${item.id}`);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ id: item.id, title: "Read a book", completed: false });
  });

  it("returns 404 for a non-existent id", async () => {
    const res = await request(app).get("/todos/999");
    expect(res.status).toBe(404);
  });
});

describe("POST /todos", () => {
  it("creates a new todo and returns 201", async () => {
    const res = await request(app).post("/todos").send({ title: "Write tests" });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ title: "Write tests", completed: false });
    expect(typeof res.body.id).toBe("number");
  });

  it("returns 400 when title is missing", async () => {
    const res = await request(app).post("/todos").send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Title is required");
  });

  it("returns 400 when title is an empty string", async () => {
    const res = await request(app).post("/todos").send({ title: "   " });
    expect(res.status).toBe(400);
  });
});

describe("PATCH /todos/:id", () => {
  it("marks a todo as completed", async () => {
    const item = todo.create("Ship it");
    const res = await request(app).patch(`/todos/${item.id}`).send({ completed: true });
    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
  });

  it("updates the title", async () => {
    const item = todo.create("Old title");
    const res = await request(app).patch(`/todos/${item.id}`).send({ title: "New title" });
    expect(res.status).toBe(200);
    expect(res.body.title).toBe("New title");
  });

  it("returns 404 for a non-existent id", async () => {
    const res = await request(app).patch("/todos/999").send({ completed: true });
    expect(res.status).toBe(404);
  });

  it("returns 400 when title is set to empty", async () => {
    const item = todo.create("Keep me");
    const res = await request(app).patch(`/todos/${item.id}`).send({ title: "" });
    expect(res.status).toBe(400);
  });
});

describe("DELETE /todos/:id", () => {
  it("deletes an existing todo and returns 204", async () => {
    const item = todo.create("Delete me");
    const res = await request(app).delete(`/todos/${item.id}`);
    expect(res.status).toBe(204);
    expect(todo.getById(item.id)).toBeNull();
  });

  it("returns 404 when deleting a non-existent todo", async () => {
    const res = await request(app).delete("/todos/999");
    expect(res.status).toBe(404);
  });
});

describe("todo module unit tests", () => {
  it("assigns incrementing ids", () => {
    const a = todo.create("First");
    const b = todo.create("Second");
    expect(b.id).toBe(a.id + 1);
  });

  it("remove returns false for unknown id", () => {
    expect(todo.remove(42)).toBe(false);
  });

  it("update returns null for unknown id", () => {
    expect(todo.update(42, { title: "Ghost" })).toBeNull();
  });
});
