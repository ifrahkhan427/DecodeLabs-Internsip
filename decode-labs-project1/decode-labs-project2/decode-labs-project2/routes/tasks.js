const express = require('express');
const router = express.Router();

// =========================================================
// IN-MEMORY DATA STORE
// (No database needed for this project — data resets when
// the server restarts. Swap this for MongoDB/PostgreSQL later.)
// =========================================================
let tasks = [
  { id: 1, title: 'Set up project repo', done: true, priority: 'medium' },
  { id: 2, title: 'Build the responsive frontend', done: true, priority: 'high' },
  { id: 3, title: 'Build the backend API', done: false, priority: 'high' },
];
let nextId = 4;

// =========================================================
// VALIDATION MIDDLEWARE
// =========================================================
const VALID_PRIORITIES = ['low', 'medium', 'high'];

function validateTaskInput(req, res, next) {
  const { title, priority } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string' || !title.trim()) {
    errors.push('title is required and must be a non-empty string.');
  } else if (title.trim().length > 120) {
    errors.push('title must be 120 characters or fewer.');
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    errors.push(`priority must be one of: ${VALID_PRIORITIES.join(', ')}.`);
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  next();
}

function findTaskOr404(req, res, next) {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: `Task with id ${req.params.id} not found.` });
  }

  req.task = task;
  next();
}

// =========================================================
// GET /api/tasks — list all tasks (supports ?done=true/false)
// =========================================================
router.get('/', (req, res) => {
  const { done } = req.query;
  let result = tasks;

  if (done === 'true') result = tasks.filter((t) => t.done);
  if (done === 'false') result = tasks.filter((t) => !t.done);

  res.json({ count: result.length, tasks: result });
});

// =========================================================
// GET /api/tasks/:id — get a single task
// =========================================================
router.get('/:id', findTaskOr404, (req, res) => {
  res.json(req.task);
});

// =========================================================
// POST /api/tasks — create a new task
// =========================================================
router.post('/', validateTaskInput, (req, res) => {
  const newTask = {
    id: nextId++,
    title: req.body.title.trim(),
    done: false,
    priority: req.body.priority || 'medium',
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// =========================================================
// PUT /api/tasks/:id — update an existing task
// =========================================================
router.put('/:id', findTaskOr404, (req, res) => {
  const { title, done, priority } = req.body;

  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'title must be a non-empty string.' });
    }
    req.task.title = title.trim();
  }

  if (done !== undefined) {
    if (typeof done !== 'boolean') {
      return res.status(400).json({ error: 'done must be true or false.' });
    }
    req.task.done = done;
  }

  if (priority !== undefined) {
    if (!VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: `priority must be one of: ${VALID_PRIORITIES.join(', ')}.` });
    }
    req.task.priority = priority;
  }

  res.json(req.task);
});

// =========================================================
// DELETE /api/tasks/:id — remove a task
// =========================================================
router.delete('/:id', findTaskOr404, (req, res) => {
  tasks = tasks.filter((t) => t.id !== req.task.id);
  res.status(204).send();
});

module.exports = router;
