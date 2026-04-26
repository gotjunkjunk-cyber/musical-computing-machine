# Node Todo App

A simple REST API for managing todos, built with Node.js and Express.

## Endpoints

| Method | Path         | Description          |
|--------|--------------|----------------------|
| GET    | /todos       | List all todos       |
| GET    | /todos/:id   | Get a single todo    |
| POST   | /todos       | Create a todo        |
| PATCH  | /todos/:id   | Update title/status  |
| DELETE | /todos/:id   | Delete a todo        |

### Todo shape

```json
{ "id": 1, "title": "Buy milk", "completed": false }
```

## Running locally

```bash
npm install
npm start        # http://localhost:3000
```

## Tests

```bash
npm test
```

Tests use [Jest](https://jestjs.io/) and [supertest](https://github.com/ladjs/supertest) to cover all CRUD routes and edge cases.
