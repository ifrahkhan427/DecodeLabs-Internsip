// =========================================================
// PROJECT 2 — Backend API Development
// Decode Labs Internship
//
// A simple Task Manager REST API.
// Demonstrates: GET/POST endpoints, request validation,
// and consistent JSON responses.
// =========================================================

const express = require('express');
const tasksRouter = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// Simple request logger — helpful while testing endpoints
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} — ${req.method} ${req.originalUrl}`);
  next();
});

// Health check — confirms the server is running
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Task Manager API is running.' });
});

// Task routes
app.use('/api/tasks', tasksRouter);

// Root route with a short welcome message
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Task Manager API.',
    endpoints: {
      health: 'GET /api/health',
      listTasks: 'GET /api/tasks',
      getTask: 'GET /api/tasks/:id',
      createTask: 'POST /api/tasks',
      updateTask: 'PUT /api/tasks/:id',
      deleteTask: 'DELETE /api/tasks/:id',
    },
  });
});

// 404 handler — anything that doesn't match a route above
app.use((req, res) => {
  res.status(404).json({ error: 'Not found', path: req.originalUrl });
});

// Central error handler — catches anything thrown in routes
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

app.listen(PORT, () => {
  console.log(`Task Manager API running at http://localhost:${PORT}`);
});
