exports.apiNotFound = (req, res) => {
  res.status(404).json({ error: 'API route not found' });
};

// Four parameters tell Express that this is an error handler.
exports.apiError = (error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ error: error.message });
  }
  console.error('Server error:', error);
  res.status(500).json({ error: 'Server error' });
};
