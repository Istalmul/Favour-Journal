import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createApp } from '../lib/app.mjs';
import { fileStore, Journal } from '../lib/store.mjs';
const O = 'https://journal.test';
const make = (env = {}) => { const journal = new Journal(fileStore(mkdtempSync(tmpdir() + '/tfj-'))); return { journal, app: createApp({ journal, env: { ADMIN_PASSWORD: 'pw', ...env } }) }; };
const get = (app, p, cookie) => app(new Request(O + p, { headers: cookie ? { cookie } : {} }));
const post = (app, p, f, cookie, h = {}) => app(new Request(O + p, { method: 'POST', headers: { origin: O, ...(cookie && { cookie }), ...h }, body: new URLSearchParams(f) }));
const signIn = async app => (await post(app, '/desk/login', { password: 'pw' })).headers.get('set-cookie').split(';')[0];

test('drafts are private, publishing makes them public, unpublishing hides them again', async () => {
  const { app } = make(), u = '/journal/i-am-more-than-the-things-i-do';
  assert.equal((await get(app, u)).status, 404);
  assert.ok(!(await (await get(app, '/journal?q=landlord')).text()).includes('I Am More Than'));
  const c = await signIn(app);
  assert.equal((await get(app, u, c)).status, 200);
  const f = { slug: 'i-am-more-than-the-things-i-do', title: 'I Am More', body: '<p>Hello</p><aside>note</aside>', category: 'life-and-becoming' };
  assert.equal((await post(app, '/desk/save', { ...f, do: 'publish' }, c)).status, 303);
  assert.equal((await get(app, u)).status, 200);
  assert.match(await (await get(app, '/feed.xml')).text(), /I Am More/);
  await post(app, '/desk/save', { ...f, do: 'draft' }, c);
  assert.equal((await get(app, u)).status, 404);
});
test('the desk refuses strangers, wrong passwords, forged cookies and other sites', async () => {
  const { app, journal } = make();
  assert.equal((await post(app, '/desk/login', { password: 'no' })).status, 401);
  for (const p of ['/desk', '/desk/backup.json', '/desk/subscribers.csv', '/desk/messages']) assert.match(await (await get(app, p, 'tfj_desk=9999999999999.x')).text(), /Password/);
  await post(app, '/desk/save', { title: 'Intruder', body: 'x', do: 'publish' });
  assert.equal(await journal.post('intruder'), null);
  const c = await signIn(app);
  assert.equal((await post(app, '/desk/save', { title: 'x' }, c, { origin: 'https://evil.test' })).status, 403);
  assert.equal((await post(app, '/desk/save', { title: 'x' }, c, { origin: 'null' })).status, 403);
  const { app: none } = make({ ADMIN_PASSWORD: '' });
  assert.equal((await post(none, '/desk/login', { password: '' })).status, 401);
});
test('scripts are stripped from writing', async () => {
  const { app } = make(), c = await signIn(app);
  await post(app, '/desk/save', { title: '<script>a</script>', body: '<p onclick="x">ok</p><script>bad()</script><a href="javascript:x">l</a>', do: 'publish' }, c);
  const t = await (await get(app, '/journal/script-a-script')).text();
  assert.ok(!/bad\(\)|onclick="x"|javascript:x|<script>a/.test(t));
});
test('subscribing, confirming and unsubscribing', async t => {
  const mails = []; t.mock.method(globalThis, 'fetch', async (_, o) => { mails.push(...JSON.parse(o.body)); return new Response('{}'); });
  const { app, journal } = make({ RESEND_API_KEY: 'k', MAIL_FROM: 'f@x.test' });
  assert.equal((await post(app, '/subscribe', { email: 'nope' })).status, 400);
  await post(app, '/subscribe', { email: 'Ada@x.test' });
  const link = p => mails.map(m => m.html.match(new RegExp(`/letters/${p}\\?[^"]+`))?.[0]).filter(Boolean).pop().replace(/&amp;/g, '&');
  await get(app, link('confirm')); assert.equal((await journal.all('subs/'))[0].status, 'waiting');
  assert.equal((await post(app, '/letters/confirm?e=ada%40x.test&t=forged', {})).status, 400);
  await post(app, link('confirm'), {}); assert.equal((await journal.all('subs/'))[0].status, 'confirmed');
  const c = await signIn(app); await post(app, '/desk/save', { title: 'Letter', body: 'hi', do: 'publish' }, c);
  mails.length = 0;
  await post(app, '/desk/letters/send', { slug: 'letter' }, c); await post(app, '/desk/letters/send', { slug: 'letter' }, c);
  assert.equal(mails.length, 1);
  await post(app, link('unsubscribe'), {}); assert.equal((await journal.all('subs/')).length, 0);
});
test('contact messages arrive and spam traps are ignored', async () => {
  const { app, journal } = make();
  await post(app, '/contact', { name: 'A', email: 'a@x.test', message: 'Hello' });
  await post(app, '/contact', { name: 'B', email: 'b@x.test', message: 'Spam', website: 'x' });
  assert.equal((await journal.all('messages/')).length, 1);
});
test('the Categories menu lists every subject and the page loads its motion files', async () => {
  const { app } = make(), t = await (await get(app, '/')).text(), menu = t.match(/id="subjects-menu">([\s\S]*?)<\/div>/)[1];
  assert.equal(menu.match(/href="\/categories\//g).length, 6);
  for (const f of ['/site.js', '/vendor/lenis.js', '/motion.js']) assert.ok(t.includes(`<script src="${f}" defer>`));
});
test('social accounts show by name, and can be changed or removed at the desk', async () => {
  const { app } = make(), c = await signIn(app), read = async () => (await get(app, '/contact')).text();
  let t = await read();
  for (const [u, h] of [['https://www.instagram.com/the_graced_queen_/', 'the_graced_queen_'], ['https://www.instagram.com/facodes_/', 'facodes_'], ['https://www.tiktok.com/@facodes', 'facodes']]) assert.equal(t.split(`href="${u}"`).length - 1, 2, u), assert.ok(t.includes(`>@${h}</span>`));
  assert.equal(t.split('class="app"').length - 1, 6);
  await post(app, '/desk/settings', { instagram: 'https://www.instagram.com/new_name?igsh=abc', instagram2: '', tiktok: '' }, c);
  t = await read();
  assert.ok(t.includes('href="https://www.instagram.com/new_name"') && !/facodes|igsh/.test(t));
});
