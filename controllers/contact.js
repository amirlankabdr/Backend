const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '..', 'data', 'messages.json');

module.exports = function submitContact(req, res) {
  const { name, email, message } = req.body || {};
  if ([name, email, message].some(value => typeof value !== 'string' || !value.trim())) {
    return res.status(400).send('Name, email and message are required.');
  }

  try {
    // Keep the small file update synchronous so requests cannot overwrite one another.
    const messages = JSON.parse(fs.readFileSync(file, 'utf8'));
    messages.push({ name: name.trim(), email: email.trim(), message: message.trim() });
    fs.writeFileSync(file + '.tmp', JSON.stringify(messages, null, 2) + '\n');
    fs.renameSync(file + '.tmp', file);
    res.redirect(303, '/contact#sent');
  } catch (error) {
    console.error('Contact storage error:', error.code || error.name);
    res.status(500).send('Could not save your message. Please try again later.');
  }
};
