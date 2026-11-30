// Servidor local do projeto DIEL (espelho estático de berzerk.com.br).
// Sem dependências: `npm start` -> http://localhost:3000 e http://<IP-da-rede>:3000
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const ROOT = path.join(__dirname, 'site', 'berzerk.com.br');

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.txt': 'text/plain; charset=utf-8',
};
const TEXT = new Set(['.html', '.css', '.js', '.json']);

// Aponta referências absolutas ao domínio original para o servidor local.
const localize = (s) => s
  .replace(/https?:\/\/(www\.)?berzerk\.com\.br\//g, '/')
  .replace(/\/\/(www\.)?berzerk\.com\.br\//g, '/');

function resolveFile(urlPath) {
  let rel = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  const base = path.normalize(path.join(ROOT, rel));
  if (!base.startsWith(ROOT)) return null;
  const candidates = [base, path.join(base, 'index.html'), base + '.html'];
  for (const c of candidates) {
    try { if (fs.statSync(c).isFile()) return c; } catch {}
  }
  return null;
}

const PRODUTO_PAGE = path.join(ROOT, 'produto.html');

http.createServer((req, res) => {
  const urlPath = req.url.split('?')[0].split('#')[0];
  // Catálogo DIEL: /produto/<slug> mostra a página de produto;
  // links antigos /products/<slug> (do site original) vão para ela.
  const antigo = urlPath.match(/^\/products\/([^/]+)\/?$/);
  if (antigo) {
    res.writeHead(302, { Location: `/produto/${antigo[1]}` });
    return res.end();
  }
  if (/^\/produto\/[^/]+\/?$/.test(urlPath)) {
    return fs.readFile(PRODUTO_PAGE, 'utf8', (err, data) => {
      if (err) { res.writeHead(500); return res.end('Erro'); }
      res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-cache' });
      res.end(data);
    });
  }
  const file = resolveFile(req.url);
  // Páginas não espelhadas (produtos, coleções...) caem na home.
  const target = file || (path.extname(req.url.split('?')[0]) ? null : path.join(ROOT, 'index.html'));
  if (!target) { res.writeHead(404); return res.end('Not found'); }
  const ext = path.extname(target).toLowerCase();
  const type = TYPES[ext] || 'application/octet-stream';
  if (TEXT.has(ext)) {
    fs.readFile(target, 'utf8', (err, data) => {
      if (err) { res.writeHead(500); return res.end('Erro'); }
      res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' });
      res.end(localize(data));
    });
  } else {
    res.writeHead(200, { 'Content-Type': type });
    fs.createReadStream(target).pipe(res);
  }
}).listen(PORT, HOST, () => {
  console.log(`DIEL rodando:`);
  console.log(`  Windows (este PC): http://localhost:${PORT}`);
  for (const list of Object.values(os.networkInterfaces())) {
    for (const i of list || []) {
      if (i.family === 'IPv4' && !i.internal) console.log(`  MacBook / rede:    http://${i.address}:${PORT}`);
    }
  }
});
