const http = require('http');
const path = require('path');
const { sendFile } = require('./fileHandler');

const PORT = process.env.PORT || 3000;

const VIEWS_DIR = path.join(__dirname, 'views');
const PUBLIC_DIR = path.join(__dirname, 'public');

const routes = {
  '/': path.join(VIEWS_DIR, 'index.html'),
  '/about': path.join(VIEWS_DIR, 'about.html'),
  '/contact': path.join(VIEWS_DIR, 'contact.html'),
  '/style.css': path.join(PUBLIC_DIR, 'style.css')
};

const NOT_FOUND_PAGE = path.join(VIEWS_DIR, '404.html');

const server = http.createServer((req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

  const pathname = req.url.split('?')[0];
  const filePath = routes[pathname];

  if (!filePath) {
    sendFile(res, NOT_FOUND_PAGE, 404);
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, {
      'Content-Type': 'text/plain; charset=utf-8',
      Allow: 'GET, HEAD'
    });
    res.end('405 Method Not Allowed');
    return;
  }

  sendFile(res, filePath, 200);
});

server.listen(PORT, () => {
  console.log(`TeamUp server is running at http://localhost:${PORT}`);
});
