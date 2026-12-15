const express = require('express');
const path = require('node:path');
const logger = require('./middleware/logger');
const routes = require('./routes');
const { notFound } = require('./controllers/pages');

const app = express();
app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(routes);
app.use(notFound);

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`TeamUp running at http://localhost:${port}`));
}

module.exports = app;
