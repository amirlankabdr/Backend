const { pool } = require('../db');

const STATUSES = ['todo', 'in_progress', 'done'];
const MAX_ID = 2147483647; // largest value of a PostgreSQL INTEGER

const SELECT_TASKS = `
  SELECT tasks.id, tasks.title, tasks.assignee, tasks.status, tasks.due_date,
         tasks.project_id, projects.name AS project_name
  FROM tasks
  JOIN projects ON projects.id = tasks.project_id`;

const isValidId = id => Number.isInteger(id) && id > 0 && id <= MAX_ID;

// Route parameters are text, so accept digits only and convert them to a number.
function parseId(text) {
  const id = /^\d+$/.test(text) ? Number(text) : NaN;
  return isValidId(id) ? id : null;
}

function isValidDate(text) {
  if (typeof text !== 'string' || !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(text);
  // The second check rejects dates such as 2027-02-31.
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text);
}

// Returns { error } for a bad body or { values } in the order used by the SQL queries.
function validateTask(body) {
  const { title, assignee, status, project_id: projectId, due_date: dueDate = null } = body || {};

  if ([title, assignee, status].some(value => typeof value !== 'string' || !value.trim()) || projectId == null) {
    return { error: 'Fields title, assignee, status and project_id are required' };
  }
  if (title.trim().length > 150 || assignee.trim().length > 100) {
    return { error: 'Maximum length is 150 characters for title and 100 for assignee' };
  }
  if (!STATUSES.includes(status)) {
    return { error: `Status must be one of: ${STATUSES.join(', ')}` };
  }
  if (!isValidId(projectId)) {
    return { error: 'Invalid project_id' };
  }
  if (dueDate !== null && !isValidDate(dueDate)) {
    return { error: 'due_date must be a valid date in YYYY-MM-DD format' };
  }
  return { values: [title.trim(), assignee.trim(), status, dueDate, projectId] };
}

function sendDatabaseError(res, error) {
  // 23503 is the PostgreSQL code for a foreign key that points to a missing row.
  if (error.code === '23503') {
    return res.status(400).json({ error: 'Project with this project_id does not exist' });
  }
  console.error('Database error:', error.message || error.code);
  res.status(500).json({ error: 'Database error' });
}

async function findTask(id) {
  const result = await pool.query(`${SELECT_TASKS} WHERE tasks.id = $1`, [id]);
  return result.rows[0];
}

exports.list = async (req, res) => {
  try {
    const result = await pool.query(`${SELECT_TASKS} ORDER BY tasks.id`);
    res.json(result.rows);
  } catch (error) {
    sendDatabaseError(res, error);
  }
};

exports.getOne = async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid id' });

  try {
    const task = await findTask(id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (error) {
    sendDatabaseError(res, error);
  }
};

exports.create = async (req, res) => {
  const { error: message, values } = validateTask(req.body);
  if (message) return res.status(400).json({ error: message });

  try {
    const result = await pool.query(
      `INSERT INTO tasks (title, assignee, status, due_date, project_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      values
    );
    res.status(201).json(await findTask(result.rows[0].id));
  } catch (error) {
    sendDatabaseError(res, error);
  }
};

exports.update = async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid id' });

  const { error: message, values } = validateTask(req.body);
  if (message) return res.status(400).json({ error: message });

  try {
    const result = await pool.query(
      `UPDATE tasks
       SET title = $1, assignee = $2, status = $3, due_date = $4, project_id = $5
       WHERE id = $6`,
      [...values, id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: 'Task not found' });
    res.json(await findTask(id));
  } catch (error) {
    sendDatabaseError(res, error);
  }
};

exports.remove = async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid id' });

  try {
    const result = await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted', id });
  } catch (error) {
    sendDatabaseError(res, error);
  }
};
