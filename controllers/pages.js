const path = require('node:path');
const views = path.join(__dirname, '..', 'views');

exports.home = (req, res) => res.sendFile(path.join(views, 'index.html'));
exports.about = (req, res) => res.sendFile(path.join(views, 'about.html'));
exports.contact = (req, res) => res.sendFile(path.join(views, 'contact.html'));
exports.notFound = (req, res) => res.status(404).sendFile(path.join(views, '404.html'));

exports.search = (req, res) => {
  const { q } = req.query;
  if (typeof q !== 'string' || !q.trim()) {
    return res.status(400).send('Please provide a search term using ?q=...');
  }
  res.type('text').send(`Search query: ${q.trim()}`);
};

exports.item = (req, res) => {
  res.type('text').send(`Item ID: ${req.params.id}`);
};
