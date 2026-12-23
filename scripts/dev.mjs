// Runs the whole journal on this computer. Writing is kept in .data. Password: "desk" unless ADMIN_PASSWORD is set.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createApp } from '../lib/app.mjs';
import { fileStore, Journal } from '../lib/store.mjs';
const port = process.env.PORT || 8888;
const app = createApp({ journal: new Journal(fileStore(process.env.DATA || '.data')), env: { ADMIN_PASSWORD: 'desk', ...process.env } });
const types = { css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', mp4: 'video/mp4', webm: 'video/webm' };
createServer(async (q, s) => {
  const path = new URL(q.url, 'http://x').pathname;
  if (/^\/[\w/.-]+\.\w+$/.test(path) && !path.includes('..')) try { const f = await readFile('public' + path); s.setHeader('content-type', types[path.split('.').pop()] || 'text/plain'); return s.end(f); } catch {}
  const body = []; for await (const c of q) body.push(c);
  const r = await app(new Request(`http://${q.headers.host}${q.url}`, { method: q.method, headers: q.headers, body: body.length ? Buffer.concat(body) : undefined }));
  s.writeHead(r.status, Object.fromEntries(r.headers)); s.end(Buffer.from(await r.arrayBuffer()));
}).listen(port, () => console.log(`http://localhost:${port}`));
