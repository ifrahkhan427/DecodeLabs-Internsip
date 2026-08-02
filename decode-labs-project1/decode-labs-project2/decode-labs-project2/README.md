# Project 2 — Backend API Development

**Decode Labs Internship**

A simple Task Manager REST API built with Node.js and Express. It demonstrates
GET/POST endpoints, request validation, and consistent JSON responses — the
core requirements of this project.

## Setup

1. Make sure [Node.js](https://nodejs.org) is installed (`node -v` to check).
2. Open this folder in VS Code, then open a terminal (**Terminal → New Terminal**).
3. Install dependencies:
   ```
   npm install
   ```
4. Start the server:
   ```
   npm start
   ```
5. You should see:
   ```
   Task Manager API running at http://localhost:3000
   ```

## Endpoints

| Method | Endpoint          | Description                          |
|--------|-------------------|---------------------------------------|
| GET    | `/api/health`     | Check the API is running              |
| GET    | `/api/tasks`      | List all tasks (`?done=true/false`)   |
| GET    | `/api/tasks/:id`  | Get a single task by id               |
| POST   | `/api/tasks`      | Create a new task                     |
| PUT    | `/api/tasks/:id`  | Update an existing task               |
| DELETE | `/api/tasks/:id`  | Delete a task                         |

## Testing the endpoints

You can test with your browser (for GET requests), or with a tool like
**Postman**, **Thunder Client** (VS Code extension), or `curl` in the terminal.

**Get all tasks**
```
curl http://localhost:3000/api/tasks
```

**Create a task**
```
curl -X POST http://localhost:3000/api/tasks ^
  -H "Content-Type: application/json" ^
  -d "{\"title\": \"Write unit tests\", \"priority\": \"high\"}"
```
*(On Mac/Linux terminal, replace `^` line breaks with `\` and use single quotes
around the JSON instead of escaped double quotes.)*

**Update a task**
```
curl -X PUT http://localhost:3000/api/tasks/1 ^
  -H "Content-Type: application/json" ^
  -d "{\"done\": true}"
```

**Delete a task**
```
curl -X DELETE http://localhost:3000/api/tasks/1
```

## Validation rules

- `title` is required, must be a non-empty string, max 120 characters.
- `priority` is optional but if provided must be `low`, `medium`, or `high`.
- Invalid requests return a `400` status with an `error` and `details` explaining what's wrong.
- Requesting a task that doesn't exist returns a `404`.

## Notes

- Data is stored in memory (`routes/tasks.js`), so it resets whenever the
  server restarts. This is intentional for this project — no database setup
  required. A database (e.g. MongoDB or PostgreSQL) could be swapped in later
  without changing the route logic much.
