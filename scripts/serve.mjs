// Kleine server om dist/ te bekijken zoals op Netlify. FORMS=ok neemt aanmeldingen aan (alleen in het geheugen), anders krijgt het formulier een 404.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { pathToFileURL } from 'node:url';
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const toml = await readFile(new URL('../netlify.toml', import.meta.url), 'utf8');
const csp = toml.match(/Content-Security-Policy = "(.+)"/)[1];
export function serve({ port = 4173, forms = false } = {}) {
  const state = { forms, received: [] };
  const server = createServer(async (req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (req.method === 'POST') {
      let body = ''; for await (const c of req) body += c;
      if (!state.forms) { res.writeHead(404); return res.end(); }
      state.received.push(Object.fromEntries(new URLSearchParams(body)));
    }
    const file = join('dist', normalize(p), p.endsWith('/') ? 'index.html' : '');
    const send = (code, buf, type) => { res.writeHead(code, { 'Content-Type': type, 'Content-Security-Policy': csp }); res.end(buf); };
    try { send(200, await readFile(file), types[extname(file)] ?? 'application/octet-stream'); }
    catch { send(404, await readFile('dist/404.html'), types['.html']); }
  });
  return new Promise((r) => server.listen(port, () => r({ state, url: `http://localhost:${server.address().port}`, close: () => server.close() })));
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log((await serve({ forms: process.env.FORMS === 'ok' })).url);
