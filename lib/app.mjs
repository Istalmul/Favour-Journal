// Every address on the site is answered here.
import sanitize from 'sanitize-html';
import { randomUUID } from 'node:crypto';
import { SITE, cat, ser, KINDS } from './content.mjs';
import * as R from './render.mjs';
import * as D from './desk.mjs';
import * as M from './mail.mjs';
import { session, valid, cookie, same, sign, id } from './auth.mjs';

const CSP = "default-src 'self'; script-src 'self' https://gc.zgo.at; connect-src 'self' https://*.goatcounter.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob: https://*.goatcounter.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'";
const SAFE = { 'content-security-policy': CSP, 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', 'strict-transport-security': 'max-age=31536000' };
const cleanBody = h => sanitize(String(h || '').replace(/&nbsp;|\u00a0/g, ' '), {
  allowedTags: ['p', 'h2', 'h3', 'strong', 'em', 'u', 'a', 'blockquote', 'ul', 'ol', 'li', 'br', 'img', 'aside', 'hr'],
  allowedAttributes: { a: ['href'], img: ['src', 'alt'] }, allowedSchemes: ['https', 'http', 'mailto'],
  transformTags: { b: 'strong', i: 'em', h1: 'h2' },
}).replace(/<(p|h2|h3|aside|blockquote)>(\s|<br \/>)*<\/\1>/g, '').trim();
const slugify = t => t.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f’'“”"]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'untitled';
const isMail = e => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e) && e.length < 200;
const web = u => /^https:\/\/[^\s"<>]+$/.test(u) ? u : '';
const pic = u => /^\/media\/[\w-]+\.(jpg|png|webp)$/.test(u) ? u : '';

export function createApp({ journal: J, env, purge = async () => {} }) {
  const html = (body, status = 200, extra = {}) => new Response(body, { status, headers: { 'content-type': 'text/html; charset=utf-8', ...SAFE, ...extra } });
  const go = (to, extra = {}) => new Response(null, { status: 303, headers: { location: to, ...extra } });

  async function handle(req) {
    await J.ready();
    const u = new URL(req.url), origin = env.SITE_URL || u.origin, path = u.pathname.replace(/\/+$/, '') || '/';
    const secret = await J.secret(), jar = /(?:^|;\s*)tfj_desk=([^;]+)/.exec(req.headers.get('cookie') || '')?.[1];
    const signedIn = valid(jar, secret, env.ADMIN_PASSWORD);
    if (req.method === 'POST') {
      const from = req.headers.get('origin'), oneClick = path === '/letters/unsubscribe';
      if (!oneClick && from && (!URL.canParse(from) || new URL(from).host !== u.host)) return new Response('This request came from another site.', { status: 403 });
      if (path === '/subscribe' || path === '/contact') return publicForm(req, path, origin, secret);
      if (path.startsWith('/letters/')) return answer(u, path, secret);
      if (path === '/desk/login') return login(req, secret, u);
      if (!signedIn) return go('/desk');
      return deskPost(req, path, origin, secret, u);
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405 });
    if (path === '/desk' || path.startsWith('/desk/')) return signedIn ? deskGet(u, path) : html(D.login(!!env.ADMIN_PASSWORD), 200, { 'cache-control': 'no-store' });
    return publicGet(u, path, origin, signedIn);
  }

  async function publicGet(u, path, origin, signedIn) {
    const cache = signedIn ? { 'cache-control': 'private, no-store' } : { 'cache-control': 'public, max-age=0, must-revalidate', 'netlify-cdn-cache-control': 'public, durable, s-maxage=600, stale-while-revalidate=86400', 'netlify-vary': 'query=q|e|t,cookie=tfj_desk', 'netlify-cache-tag': 'journal' };
    if (path.startsWith('/media/')) {
      const f = pic(path) && await J.s.getFile(path.slice(1));
      return f ? new Response(f.data, { headers: { 'content-type': f.type, 'cache-control': 'public, max-age=31536000, immutable', ...SAFE } }) : new Response('Not found', { status: 404 });
    }
    const settings = await J.settings(), all = await J.posts();
    const shown = all.filter(p => p.status === 'published' || (signedIn && p.body));
    const page = (main, o = {}, status = 200) => html(R.layout({ main, path, settings, origin, signedIn, ...o }), status, cache);
    const [, a, b, c] = path.split('/');
    if (path === '/') return page(R.home({ posts: shown, welcome: await J.page('welcome') }));
    if (path === '/journal') {
      const q = (u.searchParams.get('q') || '').trim().slice(0, 80), words = q.toLowerCase().split(/\s+/).filter(Boolean);
      const text = p => [p.title, p.dek, cat(p.category)?.name, ser(p.series)?.name, ...p.tags, R.plain(p.body)].join(' ').toLowerCase();
      const posts = q ? shown.filter(p => words.every(w => text(p).includes(w))) : shown.filter(p => p.type === 'essay');
      return page(R.journal({ posts, q, coming: all.filter(p => p.status === 'draft' && p.coming && !(signedIn && p.body)) }), { title: q ? `Search: ${q}` : 'The journal' });
    }
    if (path === '/categories') return page(R.categories(), { title: 'Categories' });
    const group = !c && (a === 'categories' ? cat(b) : a === 'series' ? ser(b) : null);
    if (group) return page(R.collection({ ...group, posts: shown.filter(p => p[a === 'series' ? 'series' : 'category'] === b) }), { title: group.name, desc: group.about });
    if (path === '/notes') return page(R.notesPage({ posts: shown.filter(p => p.type === 'note') }), { title: 'Marginal notes' });
    if ((a === 'journal' || a === 'notes') && b && !c) {
      const p = shown.find(x => x.slug === b && (x.type === 'note') === (a === 'notes'));
      if (p) {
        const near = shown.filter(x => x.slug !== b && x.type === 'essay').sort((x, y) => (y.category === p.category) - (x.category === p.category)).slice(0, 3);
        const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.dek, datePublished: p.published || undefined, dateModified: p.updated, author: { '@type': 'Person', name: p.author }, publisher: { '@type': 'Organization', name: SITE.name }, mainEntityOfPage: origin + path }).replace(/</g, '\\u003c');
        return page(R.article({ p, more: near, origin }), { title: p.title, desc: p.dek || R.plain(p.body).slice(0, 155), image: p.cover, head: `<script type="application/ld+json">${ld}</script>` });
      }
    }
    if (path === '/about') return page(R.about({ page: await J.page('about'), settings }), { title: 'About Favour' });
    if (path === '/privacy') return page(R.text({ page: await J.page('privacy') }), { title: 'Privacy' });
    if (path === '/contact') return page(R.contact({ settings }), { title: 'Contact' });
    if (path === '/subscribe') return page(R.subscribe(), { title: 'Letters from Favour' });
    if (path === '/letters/confirm' || path === '/letters/unsubscribe') {
      const leave = path.endsWith('unsubscribe');
      return page(R.message(leave ? 'Leaving the letters?' : 'One last step', leave ? 'Press the button and your address will be removed from the list.' : 'Press the button to confirm that you would like Letters from Favour.', `<form method="post" action="${path}?e=${encodeURIComponent(u.searchParams.get('e') || '')}&amp;t=${encodeURIComponent(u.searchParams.get('t') || '')}"><button class="btn">${leave ? 'Unsubscribe' : 'Confirm my subscription'}</button></form>`), { title: 'Letters from Favour' });
    }
    const pub = all.filter(p => p.status === 'published'), link = p => `${origin}/${p.type === 'note' ? 'notes' : 'journal'}/${p.slug}`;
    if (path === '/feed.xml') return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${SITE.name}</title><link>${R.esc(origin)}</link><description>${R.esc(SITE.description)}</description><language>en-gb</language>${pub.slice(0, 30).map(p => `<item><title>${R.esc(p.title)}</title><link>${R.esc(link(p))}</link><guid>${R.esc(link(p))}</guid><pubDate>${new Date(p.published).toUTCString()}</pubDate><description>${R.esc(p.dek || R.plain(p.body).slice(0, 300))}</description></item>`).join('')}</channel></rss>`, { headers: { 'content-type': 'application/rss+xml; charset=utf-8', ...cache } });
    if (path === '/sitemap.xml') return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', '/journal', '/categories', '/notes', '/about', '/contact', '/subscribe'].map(p => origin + p).concat(pub.map(link)).map(l => `<url><loc>${R.esc(l)}</loc></url>`).join('')}</urlset>`, { headers: { 'content-type': 'application/xml; charset=utf-8', ...cache } });
    if (path === '/robots.txt') return new Response(settings.live ? `User-agent: *\nDisallow: /desk\nSitemap: ${origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n', { headers: { 'content-type': 'text/plain', ...cache } });
    return page(R.message('This page has wandered off', 'It may have moved, or it may never have been written. <a href="/journal">The journal</a> is a good place to look.'), { title: 'Not found' }, 404);
  }

  async function publicForm(req, path, origin, secret) {
    const f = Object.fromEntries(new URLSearchParams(await req.text())), json = (req.headers.get('accept') || '').includes('json');
    const say = (ok, message) => json ? Response.json({ message }, { status: ok ? 200 : 400, headers: SAFE }) : html(R.layout({ path, origin, title: ok ? 'Thank you' : 'Please check', main: R.message(ok ? 'Thank you' : 'Please check', R.esc(message)) }), ok ? 200 : 400);
    const email = String(f.email || '').trim().toLowerCase();
    if (f.website) return say(true, 'Thank you.');
    if (!isMail(email)) return say(false, 'That email address does not look right. Please check it and try again.');
    if (path === '/contact') {
      const m = { name: String(f.name || '').trim().slice(0, 120), email, topic: String(f.topic || '').slice(0, 80), message: String(f.message || '').trim().slice(0, 6000), at: new Date().toISOString() };
      if (!m.name || !m.message) return say(false, 'Please add your name and a message.');
      await J.s.set(`messages/${m.at}-${randomUUID().slice(0, 8)}`, m);
      const to = (await J.settings()).email;
      if (to && M.canSend(env)) await M.send(env, [{ to: [to], reply_to: email, subject: `${m.topic}: ${m.name}`, text: `${m.message}\n\n${m.name}, ${email}` }]).catch(e => console.error(e));
      return say(true, 'Thank you. Your message has reached Favour.');
    }
    const key = `subs/${id(email)}`, was = await J.s.get(key), ready = M.canSend(env);
    if (!was) await J.s.set(key, { email, status: 'waiting', at: new Date().toISOString() });
    // The reply is the same whether or not the address was already here, so nobody can test who subscribes.
    if (ready && was?.status !== 'confirmed') {
      try { await M.send(env, [M.confirmMail(email, M.links(secret, email, origin))]); } catch (e) { console.error(e); return say(false, 'Your address is saved, but the confirmation email could not be sent. Please try again later.'); }
    }
    return say(true, ready ? 'Thank you. Please open the email we have sent you and confirm your subscription.' : 'Thank you. Your address is saved, and you will be asked to confirm it by email before the first letter.');
  }

  async function answer(u, path, secret) {
    const what = path.split('/')[2], email = u.searchParams.get('e') || '', out = (h, p, s) => html(R.layout({ path, title: h, origin: u.origin, main: R.message(h, p) }), s);
    if (!['confirm', 'unsubscribe'].includes(what) || !same(u.searchParams.get('t') || '', sign(secret, what + email))) return out('That link is not complete', 'Please open it again from the email.', 400);
    const key = `subs/${id(email)}`;
    if (what === 'unsubscribe') { await J.s.del(key); return out('You have been unsubscribed', 'Your address has been removed. Thank you for reading, and you are always welcome back.'); }
    const s = await J.s.get(key) || { email, at: new Date().toISOString() };
    await J.s.set(key, { ...s, status: 'confirmed', confirmed: new Date().toISOString() });
    return out('Welcome to the letters', 'Your subscription is confirmed. While you wait, <a href="/journal">there is plenty to read</a>.');
  }

  async function login(req, secret, u) {
    const pw = new URLSearchParams(await req.text()).get('password') || '';
    if (!env.ADMIN_PASSWORD || !same(pw, env.ADMIN_PASSWORD)) return html(D.login(!!env.ADMIN_PASSWORD, 'That password is not right. Please try again.'), 401, { 'cache-control': 'no-store' });
    return go('/desk', { 'set-cookie': cookie(session(secret, env.ADMIN_PASSWORD), u.protocol === 'https:') });
  }

  const SAID = { published: 'Published. It is on the site now.', saved: 'Saved.', deleted: 'Deleted.', sent: 'The letter is on its way.', reminded: 'Confirmation emails sent.' };
  async function deskGet(u, path) {
    const said = SAID[u.searchParams.get('said')] || '', priv = { 'cache-control': 'private, no-store' };
    const out = b => html(b, 200, priv), file = (body, type, name) => new Response(body, { headers: { 'content-type': type, 'content-disposition': `attachment; filename="${name}"`, ...priv } });
    if (path === '/desk') return out(D.home(await J.posts(), said));
    if (path === '/desk/write/new') { const note = u.searchParams.get('type') === 'note'; return out(D.write({ type: note ? 'note' : 'essay', title: '', dek: '', body: '', category: 'life-and-becoming', series: note ? 'in-the-margins' : '', kind: 'personal', tags: [], author: SITE.founder, status: 'draft', cover: '', coverAlt: '' })); }
    if (path.startsWith('/desk/write/')) { const p = await J.post(path.slice(12)); if (p) return out(D.write(p, said)); }
    if (path === '/desk/pages') return out(D.pages(await Promise.all(['welcome', 'about', 'privacy'].map(s => J.page(s))), said));
    if (path === '/desk/settings') return out(D.settings(await J.settings(), said));
    if (path === '/desk/messages') return out(D.messages((await Promise.all((await J.s.keys('messages/')).map(async key => ({ key, ...(await J.s.get(key)) })))).sort((a, b) => b.at.localeCompare(a.at)), said));
    if (path === '/desk/letters') { const [subs, posts, sent] = [await J.all('subs/'), (await J.posts()).filter(p => p.status === 'published'), await J.all('sent/')]; return out(D.letters({ subs, posts, sent: Object.fromEntries(sent.map(s => [s.slug, s])), ready: M.canSend(env) }, said)); }
    if (path === '/desk/subscribers.csv') return file('email,status,joined\n' + (await J.all('subs/')).map(s => `"${/^[=+\-@]/.test(s.email) ? "'" : ''}${s.email}",${s.status},${s.at}`).join('\n'), 'text/csv', 'letters-from-favour.csv');
    if (path === '/desk/backup.json') return file(JSON.stringify({ made: new Date().toISOString(), posts: await J.posts(), pages: await J.all('pages/'), settings: await J.settings(), messages: await J.all('messages/'), subscribers: await J.all('subs/'), deleted: await J.all('trash/') }, null, 2), 'application/json', `favour-journal-${new Date().toISOString().slice(0, 10)}.json`);
    return go('/desk');
  }

  async function deskPost(req, path, origin, secret, u) {
    if (path === '/desk/upload') {
      const type = req.headers.get('content-type'), ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[type], data = await req.arrayBuffer();
      if (!ext || data.byteLength > 4e6) return Response.json({ message: 'Please choose a JPG, PNG or WebP picture under 4 MB.' }, { status: 400 });
      const key = `media/${randomUUID()}.${ext}`; await J.s.setFile(key, data, type);
      return Response.json({ url: '/' + key });
    }
    const f = Object.fromEntries(new URLSearchParams(await req.text())), now = new Date().toISOString();
    if (path === '/desk/logout') return go('/', { 'set-cookie': cookie('', u.protocol === 'https:') });
    if (path === '/desk/save') {
      const was = f.slug ? await J.post(f.slug) : null, title = String(f.title || '').trim() || 'Untitled';
      let slug = was?.slug;
      if (!slug) { const b = slugify(title); slug = b; for (let i = 2; await J.post(slug); i++) slug = `${b}-${i}`; }
      const live = f.do === 'publish', body = cleanBody(f.body);
      const p = { ...was, slug, type: (was?.type || f.type) === 'note' ? 'note' : 'essay', title, dek: String(f.dek || '').trim(), body, category: cat(f.category) ? f.category : 'life-and-becoming', series: ser(f.series) ? f.series : '', kind: KINDS[f.kind] ? f.kind : 'personal',
        tags: String(f.tags || '').split(',').map(t => t.trim().toLowerCase()).filter(Boolean).slice(0, 12), author: String(f.author || '').trim() || SITE.founder, cover: pic(f.cover || ''), coverAlt: String(f.coverAlt || '').trim(), featured: !!f.featured, coming: !!f.coming, status: live ? 'published' : 'draft', created: was?.created || now, updated: now };
      const date = /^\d{4}-\d\d-\d\d$/.test(f.published || '') ? f.published : '';
      p.published = date ? (was?.published?.slice(0, 10) === date ? was.published : date === now.slice(0, 10) ? now : `${date}T08:00:00.000Z`) : live ? now : '';
      if (p.featured) for (const o of await J.posts()) if (o.featured && o.slug !== slug) await J.savePost({ ...o, featured: false });
      await J.savePost(p); await purge();
      return go(`/desk/write/${slug}?said=${live ? 'published' : 'saved'}`);
    }
    if (path === '/desk/delete') { const p = await J.post(f.slug); if (p) { await J.s.set(`trash/${p.slug}`, p); await J.dropPost(p.slug); await purge(); } return go('/desk?said=deleted'); }
    if (path === '/desk/page' && ['welcome', 'about', 'privacy'].includes(f.slug)) { await J.savePage({ slug: f.slug, title: String(f.title).trim(), body: cleanBody(f.body) }); await purge(); return go('/desk/pages?said=saved'); }
    if (path === '/desk/settings') { await J.saveSettings({ live: !!f.live, email: isMail(f.email || '') ? f.email : '', instagram: web(f.instagram || ''), linkedin: web(f.linkedin || ''), whatsapp: web(f.whatsapp || ''), goatcounter: /^[a-z0-9-]+$/.test(f.goatcounter || '') ? f.goatcounter : '', portrait: pic(f.portrait || '') }); await purge(); return go('/desk/settings?said=saved'); }
    if (path === '/desk/message-delete' && String(f.key).startsWith('messages/')) { await J.s.del(f.key); return go('/desk/messages?said=deleted'); }
    if (path.startsWith('/desk/letters/') && M.canSend(env)) {
      const subs = await J.all('subs/');
      if (path.endsWith('/remind')) { await M.send(env, subs.filter(s => s.status !== 'confirmed').map(s => M.confirmMail(s.email, M.links(secret, s.email, origin)))); return go('/desk/letters?said=reminded'); }
      const p = await J.post(f.slug), to = subs.filter(s => s.status === 'confirmed');
      // Claim the send first, so that pressing the button twice cannot send a letter twice.
      if (p?.status === 'published' && to.length && await J.s.add(`sent/${p.slug}`, { slug: p.slug, at: now, count: to.length })) {
        try { await M.send(env, to.map(s => M.letterMail(s.email, p, `${origin}/${p.type === 'note' ? 'notes' : 'journal'}/${p.slug}`, M.links(secret, s.email, origin)))); } catch (e) { if (to.length <= 100) await J.s.del(`sent/${p.slug}`); throw e; }
        return go('/desk/letters?said=sent');
      }
    }
    return go('/desk');
  }
  return async req => { try { return await handle(req); } catch (e) { console.error(e); return html(R.layout({ main: R.message('Something went wrong', 'Nothing you wrote has been published by mistake. Please go back and try again in a moment.'), title: 'Something went wrong' }), 500, { 'cache-control': 'no-store' }); } };
}
