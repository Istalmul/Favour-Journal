// Where everything is kept. On Cloudflare, writing is in a D1 database and pictures are in KV; on a laptop it is a folder of files.
import { mkdir, readFile, writeFile, readdir, rm } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import * as seed from './seed.mjs';

export function fileStore(dir) {
  const f = k => `${dir}/${encodeURIComponent(k)}`;
  return {
    async get(k) { try { return JSON.parse(await readFile(f(k), 'utf8')); } catch { return null; } },
    async set(k, v) { await mkdir(dir, { recursive: true }); await writeFile(f(k), JSON.stringify(v)); },
    async add(k, v) { if (await this.get(k)) return false; await this.set(k, v); return true; },
    async del(k) { await rm(f(k), { force: true }); },
    async entries(p) {
      let keys = []; try { keys = (await readdir(dir)).map(decodeURIComponent).filter(k => k.startsWith(p)); } catch {}
      return (await Promise.all(keys.map(async k => [k, await this.get(k)]))).filter(([, v]) => v);
    },
    async getFile(k) { const r = await this.get(k); return r && { type: r.type, data: Buffer.from(r.data, 'base64') }; },
    async setFile(k, data, type) { await this.set(k, { type, data: Buffer.from(data).toString('base64') }); },
  };
}
const parse = r => r && JSON.parse(r.v);
export function cloudStore(db, pictures) {
  const q = (sql, ...a) => db.prepare(sql).bind(...a);
  let table;
  const ready = () => table ??= db.prepare('CREATE TABLE IF NOT EXISTS docs (k TEXT PRIMARY KEY, v TEXT NOT NULL) WITHOUT ROWID').run().catch(e => { table = null; throw e; });
  // Everything whose key starts with p. "0" is the character after "/", so this is one quick look along the index.
  const under = (what, p) => { if (!p.endsWith('/')) throw new Error(`Not a folder: ${p}`); return q(`SELECT ${what} FROM docs WHERE k >= ? AND k < ? ORDER BY k`, p, p.slice(0, -1) + '0').all(); };
  return {
    async get(k) { await ready(); return parse(await q('SELECT v FROM docs WHERE k = ?', k).first()); },
    async set(k, v) { await ready(); await q('INSERT INTO docs (k, v) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v', k, JSON.stringify(v)).run(); },
    async add(k, v) { await ready(); return (await q('INSERT OR IGNORE INTO docs (k, v) VALUES (?, ?)', k, JSON.stringify(v)).run()).meta.changes > 0; },
    async del(k) { await ready(); await q('DELETE FROM docs WHERE k = ?', k).run(); },
    async entries(p) { await ready(); return (await under('k, v', p)).results.map(r => [r.k, parse(r)]); },
    async getFile(k) { const r = await pictures.getWithMetadata(k, { type: 'stream', cacheTtl: 86400 }); return r.value && { type: r.metadata.type, data: r.value }; },
    setFile: (k, data, type) => pictures.put(k, data, { metadata: { type } }),
  };
}

const DEFAULTS = { live: false, email: '', instagram: 'https://www.instagram.com/the_graced_queen_/', instagram2: 'https://www.instagram.com/facodes_/', tiktok: 'https://www.tiktok.com/@facodes', linkedin: '', whatsapp: '', goatcounter: '', portrait: '' };
export class Journal {
  constructor(store) { this.s = store; }
  async ready() {
    if (this.seeded) return;
    if (await this.s.get('meta/seeded')) { this.seeded = true; return; }
    const now = new Date().toISOString();
    await Promise.all([
      ...seed.posts.map((p, i) => this.s.add(`posts/${p.slug}`, { ...p, created: now, updated: now, order: i })),
      ...seed.pages.map(p => this.s.add(`pages/${p.slug}`, p)),
    ]);
    await this.s.set('meta/seeded', { at: now });
    this.seeded = true;
  }
  async secret() {
    const have = await this.s.get('meta/secret');
    if (have) return have.v;
    await this.s.add('meta/secret', { v: randomBytes(32).toString('hex') });
    return (await this.s.get('meta/secret')).v;
  }
  async all(prefix) { return (await this.s.entries(prefix)).map(([, v]) => v); }
  async posts() {
    const when = p => p.published || p.updated || '';
    return (await this.all('posts/')).sort((a, b) => (a.status === b.status ? 0 : a.status === 'draft' ? -1 : 1)
      || when(b).localeCompare(when(a)) || (a.order ?? 0) - (b.order ?? 0));
  }
  post(slug) { return this.s.get(`posts/${slug}`); }
  savePost(p) { return this.s.set(`posts/${p.slug}`, p); }
  dropPost(slug) { return this.s.del(`posts/${slug}`); }
  page(slug) { return this.s.get(`pages/${slug}`); }
  savePage(p) { return this.s.set(`pages/${p.slug}`, p); }
  async settings() { return { ...DEFAULTS, ...(await this.s.get('meta/settings')) }; }
  saveSettings(v) { return this.s.set('meta/settings', v); }
}
