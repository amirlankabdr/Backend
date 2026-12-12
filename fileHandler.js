const fs = require('fs');
const path = require('path');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || 'application/octet-stream';
}

function sendServerError(res, filePath, err) {
  console.error(`[500] Could not read file: ${filePath} (${err.code})`);
  res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('500 Internal Server Error');
}

function sendFile(res, filePath, statusCode = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      sendServerError(res, filePath, err);
      return;
    }
    res.writeHead(statusCode, { 'Content-Type': getContentType(filePath) });
    res.end(data);
  });
}

module.exports = { sendFile, getContentType };
