const fs = require('node:fs');
const path = require('node:path');
const { Pool, types } = require('pg');

// Return DATE columns as 'YYYY-MM-DD' text. The default Date object can shift by a day in JSON.
types.setTypeParser(types.builtins.DATE, value => value);

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Without this handler a lost database connection would stop the whole server.
pool.on('error', error => console.error('Database connection lost:', error.message));

async function createTables() {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await pool.query(schema);
}

module.exports = { pool, createTables };
