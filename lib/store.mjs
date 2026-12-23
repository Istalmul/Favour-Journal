// Where everything is kept. On Netlify this is Netlify Blobs; on a laptop it is a folder of files.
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
    async keys(p) { try { return (await readdir(dir)).map(decodeURIComponent).filter(k => k.startsWith(p)); } catch { return []; } },
    async getFile(k) { const r = await this.get(k); return r && { type: r.type, data: Buffer.from(r.data, 'base64') }; },
    async setFile(k, data, type) { await this.set(k, { type, data: Buffer.from(data).toString('base64') }); },
  };
}
export async function blobStore() {
  const { getStore } = await import('@netlify/blobs');
  const s = getStore({ name: 'journal', consistency: 'strong' });
  return {
    get: k => s.get(k, { type: 'json' }),
    set: (k, v) => s.setJSON(k, v),
    add: async (k, v) => (await s.setJSON(k, v, { onlyIfNew: true })).modified,
    del: k => s.delete(k),
    keys: async p => (await s.list({ prefix: p })).blobs.map(b => b.key),
    async getFile(k) { const r = await s.getWithMetadata(k, { type: 'arrayBuffer' }); return r && { type: r.metadata.type, data: r.data }; },
    setFile: (k, data, type) => s.set(k, data, { metadata: { type } }),
  };
}

const DEFAULTS = { live: false, email: '', instagram: '', linkedin: '', whatsapp: '', goatcounter: '', portrait: '' };
export class Journal {
  constructor(store) { this.s = store; }
  async ready() {
    if (await this.s.get('meta/seeded')) return;
    const now = new Date().toISOString();
    await Promise.all([
      ...seed.posts.map((p, i) => this.s.add(`posts/${p.slug}`, { ...p, created: now, updated: now, order: i })),
      ...seed.pages.map(p => this.s.add(`pages/${p.slug}`, p)),
    ]);
    await this.s.set('meta/seeded', { at: now });
  }
  async secret() {
    const have = await this.s.get('meta/secret');
    if (have) return have.v;
    await this.s.add('meta/secret', { v: randomBytes(32).toString('hex') });
    return (await this.s.get('meta/secret')).v;
  }
  async all(prefix) { return (await Promise.all((await this.s.keys(prefix)).map(k => this.s.get(k)))).filter(Boolean); }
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
