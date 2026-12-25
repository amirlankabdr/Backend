const { version, author } = require('../package.json');

module.exports = (req, res) => {
  res.json({ name: 'TeamUp', team: author.split(', '), version });
};
