const { pool } = require('../db');

exports.list = async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, course, deadline FROM projects ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    console.error('Database error:', error.message || error.code);
    res.status(500).json({ error: 'Database error' });
  }
};
