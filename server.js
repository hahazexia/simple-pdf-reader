const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const ROOT_DIR = __dirname;

const server = http.createServer((req, res) => {
  const filePath = req.url === '/' ? '/index.html' : req.url;
  const fullPath = path.join(ROOT_DIR, filePath);

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('File not found');
      return;
    }

    const ext = path.extname(fullPath);
    let contentType = 'text/html';
    switch (ext) {
      case '.js':
        contentType = 'application/javascript';
        break;
      case '.mjs':
        contentType = 'application/javascript';
        break;
      case '.css':
        contentType = 'text/css';
        break;
      case '.pdf':
        contentType = 'application/pdf';
        break;
      case '.png':
        contentType = 'image/png';
        break;
      case '.jpg':
        contentType = 'image/jpeg';
        break;
    }

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(
    `Server started successfully, access address: http://localhost:${PORT}`,
  );
  console.log(
    `Please ensure your HTML file is named index.html, or access directly via http://localhost:${PORT}/index.html`,
  );
});
