#!/usr/bin/env node
/* Ferret — um servidor local para a página (npm run web). A página também abre direto do index.html; pelo
   servidor, o som é calculado numa thread separada e a página não trava enquanto calcula.
     npm run web                 http://localhost:5318
     npm run web -- --port 8080  outra porta */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const port = Number(args[args.indexOf('--port') + 1]) || Number(process.env.PORT) || 5318;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8', '.ferret': 'text/plain; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.wav': 'audio/wav',
};

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(ROOT, p);
  // só arquivos de dentro do projeto, e nada escondido (.git, .claude)
  if (!file.startsWith(ROOT + path.sep) || /[\\/]\./.test(path.relative(ROOT, file))) { res.writeHead(403); return res.end('não'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return res.end('não achei ' + p); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache' });
    res.end(data);
  });
}).listen(port, '127.0.0.1', () => console.log(`Ferret: http://localhost:${port}`));
