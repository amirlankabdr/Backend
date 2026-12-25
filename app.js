require('dotenv').config({ quiet: true });

const express = require('express');
const path = require('node:path');
const logger = require('./middleware/logger');
const routes = require('./routes');
const apiRoutes = require('./routes/api');
const { apiError } = require('./middleware/apiErrors');
const { notFound } = require('./controllers/pages');
const { createTables } = require('./db');

const app = express();
app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use('/api', apiRoutes);
app.use('/api', apiError);
app.use(routes);
app.use(notFound);

async function start() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is missing. Copy .env.example to .env and fill it in.');
  }
  await createTables();
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`TeamUp running at http://localhost:${port}`));
}

if (require.main === module) {
  start().catch(error => {
    console.error('Could not start TeamUp:', error.message || error.code);
    process.exit(1);
  });
}

module.exports = app;
