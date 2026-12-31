// Prévisualisation locale : http://localhost:4321/fr/
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('./dist', import.meta.url));
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
createServer(async (q, r) => {
  const p = decodeURIComponent(q.url.split('?')[0]);
  if (p.startsWith('/wp-content/')) { r.writeHead(302, { location: 'https://golfbusiness-school.com' + p }); return r.end(); }
  const f = normalize(join(root, p.endsWith('/') ? p + 'index.html' : p));
  if (!f.startsWith(root)) { r.writeHead(403); return r.end(); }
  try { const b = await readFile(f); r.writeHead(200, { 'content-type': T[extname(f)] || 'application/octet-stream' }); r.end(b); }
  catch { r.writeHead(404, { 'content-type': T['.html'] }); r.end(await readFile(join(root, '404.html')).catch(() => '404')); }
}).listen(4321, '127.0.0.1', () => console.log('http://localhost:4321/fr/'));
